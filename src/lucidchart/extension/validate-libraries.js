const fs = require('fs');
const path = require('path');
const {
  extensionDir,
  iconsDir,
  iconsManifestPath,
  librariesDir,
  manifestPath,
  parseViewBox,
  readJson,
  slugify,
} = require('./support');

const sourcePolicy = readJson(path.join(extensionDir, 'source-policy.json'));
const icons = readJson(iconsManifestPath);
const expectedIcons = icons;
const packageManifest = readJson(manifestPath);
const expectedSources = new Map();
const expectedLibraries = new Map();

for (const icon of expectedIcons) {
  const sourceIcons = expectedSources.get(icon.source) || [];
  sourceIcons.push(icon);
  expectedSources.set(icon.source, sourceIcons);
  expectedLibraries.set(
    slugify(`cloud-architect-${icon.source}`),
    sourceIcons,
  );
}

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

assert(fs.existsSync(librariesDir), 'Missing generated shapelibraries directory');
assert(Array.isArray(packageManifest.shapeLibraries), 'manifest.json shapeLibraries must be an array');
assert(packageManifest.shapeLibraries.length === expectedSources.size, 'Package manifest library count does not match source count');

let validatedShapes = 0;
const registeredNames = new Set();
const validatedShapeIds = new Set();

for (const library of packageManifest.shapeLibraries) {
  registeredNames.add(library.name);
  assert(library.product === 'chart', `${library.name}: product must be "chart"`);
  assert(library.lcszPath === `shapelibraries/${library.name}.lcsz`, `${library.name}: invalid lcszPath`);

  const libraryDir = path.join(librariesDir, library.name);
  const manifestFile = path.join(libraryDir, 'library.manifest');
  assert(fs.existsSync(manifestFile), `${library.name}: missing library.manifest`);

  const libraryManifest = readJson(manifestFile);
  assert(Array.isArray(libraryManifest.shapes), `${library.name}: shapes must be an array`);
  const expectedLibraryIcons = expectedLibraries.get(library.name);
  assert(expectedLibraryIcons, `${library.name}: not mapped to a prebuild source`);
  assert(
    libraryManifest.shapes.length === expectedLibraryIcons.length,
    `${library.name}: shape count does not match prebuild source count`,
  );
  const expectedIconsById = new Map(expectedLibraryIcons.map(icon => [String(icon.id), icon]));

  for (const shapeEntry of libraryManifest.shapes) {
    const expectedIcon = expectedIconsById.get(shapeEntry.shape);
    assert(expectedIcon, `${library.name}/${shapeEntry.shape}: unexpected icon id`);
    assert(shapeEntry.name === expectedIcon.name, `${library.name}/${shapeEntry.shape}: icon name mismatch`);
    assert(!validatedShapeIds.has(shapeEntry.shape), `${library.name}/${shapeEntry.shape}: duplicate icon id`);
    validatedShapeIds.add(shapeEntry.shape);

    const shapeFile = path.join(libraryDir, 'shapes', `${shapeEntry.shape}.shape`);
    const shapeData = readJson(shapeFile);
    assert(shapeEntry.key, `${library.name}/${shapeEntry.shape}: key is required`);
    assert(typeof shapeEntry.name === 'string' && shapeEntry.name.length > 0, `${library.name}/${shapeEntry.shape}: name is required`);
    assert(shapeEntry.defaults.width > 0 && shapeEntry.defaults.height > 0, `${library.name}/${shapeEntry.shape}: invalid dimensions`);
    assert(shapeData.locked?.includes('aspectRatio'), `${library.name}/${shapeEntry.shape}: aspectRatio must be locked`);

    const imageReference = shapeData.images?.imageReference;
    assert(imageReference?.type === 'file', `${library.name}/${shapeEntry.shape}: imageReference must be a file`);
    const imageFile = path.join(libraryDir, 'images', imageReference.path);
    assert(fs.existsSync(imageFile), `${library.name}/${shapeEntry.shape}: missing image ${imageReference.path}`);
    parseViewBox(fs.readFileSync(imageFile, 'utf8'));
    validatedShapes++;
  }
}

assert(registeredNames.size === packageManifest.shapeLibraries.length, 'manifest.json contains duplicate library names');
assert(validatedShapes === expectedIcons.length, `Validated ${validatedShapes} shapes; expected ${expectedIcons.length}`);

for (const icon of expectedIcons) {
  const normalizedSvg = path.join(iconsDir, icon.file);
  assert(fs.existsSync(normalizedSvg), `Missing prebuild SVG for icon ${icon.id}`);
}

console.log(`Validated ${validatedShapes} shapes across ${packageManifest.shapeLibraries.length} Lucidchart libraries.`);
console.log(`Included sources: ${sourcePolicy.included.join(', ')}`);
console.log(`Marketplace review required: ${sourcePolicy.marketplaceReviewRequired.join(', ')}`);
