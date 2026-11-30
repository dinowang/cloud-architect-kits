const fs = require('fs');
const path = require('path');
const {
  defaultDimensions,
  extensionDir,
  iconsDir,
  iconsManifestPath,
  librariesDir,
  parseViewBox,
  readJson,
  slugify,
  writeJson,
} = require('./support');

const sourcePolicy = readJson(path.join(extensionDir, 'source-policy.json'));
const svgOverrides = readJson(path.join(extensionDir, 'svg-overrides.json'));
const icons = readJson(iconsManifestPath);
const includedSources = new Set(sourcePolicy.included);
const prebuildSources = new Set(icons.map(icon => icon.source));
const missingFromPolicy = [...prebuildSources].filter(source => !includedSources.has(source)).sort();
const removedFromPrebuild = [...includedSources].filter(source => !prebuildSources.has(source)).sort();
if (missingFromPolicy.length > 0 || removedFromPrebuild.length > 0) {
  throw new Error(
    `source-policy.json must match prebuild sources exactly. ` +
    `Missing: ${missingFromPolicy.join(', ') || 'none'}; ` +
    `removed: ${removedFromPrebuild.join(', ') || 'none'}`,
  );
}
const selectedIcons = icons;

if (selectedIcons.length === 0) {
  throw new Error('No icons matched the Lucidchart source policy');
}

fs.rmSync(librariesDir, { recursive: true, force: true });
fs.mkdirSync(librariesDir, { recursive: true });

const iconsBySource = new Map();
for (const icon of selectedIcons) {
  const sourceIcons = iconsBySource.get(icon.source) || [];
  sourceIcons.push(icon);
  iconsBySource.set(icon.source, sourceIcons);
}

const shapeLibraries = [];
for (const source of [...iconsBySource.keys()].sort()) {
  const sourceIcons = iconsBySource.get(source).sort((a, b) => a.id - b.id);
  const libraryName = slugify(`cloud-architect-${source}`);
  const libraryDir = path.join(librariesDir, libraryName);
  const imagesOutputDir = path.join(libraryDir, 'images');
  const shapesOutputDir = path.join(libraryDir, 'shapes');
  fs.mkdirSync(imagesOutputDir, { recursive: true });
  fs.mkdirSync(shapesOutputDir, { recursive: true });

  const shapes = sourceIcons.map(icon => {
    const shapeId = String(icon.id);
    const sourceSvgPath = path.join(iconsDir, icon.file);
    if (!fs.existsSync(sourceSvgPath)) {
      throw new Error(`Missing normalized SVG: ${sourceSvgPath}`);
    }

    let svg = fs.readFileSync(sourceSvgPath, 'utf8');
    let viewBox;
    try {
      viewBox = parseViewBox(svg);
    } catch (error) {
      const override = svgOverrides[`${icon.source}::${icon.name}`];
      if (!override) {
        throw new Error(`${icon.source}/${icon.name}: ${error.message}`);
      }
      if (/\bviewBox\s*=/i.test(svg)) {
        svg = svg.replace(/(<svg\b[^>]*\bviewBox=["'])[^"']+(["'])/i, `$1${override.viewBox}$2`);
      } else {
        svg = svg
          .replace(/\s+xviewBox=(["'])[^"']+\1/i, '')
          .replace(/<svg\b/i, `<svg viewBox="${override.viewBox}"`);
      }
      viewBox = parseViewBox(svg);
      console.warn(`Applied SVG override to ${icon.source}/${icon.name}: ${override.reason}`);
    }
    const dimensions = defaultDimensions(viewBox);
    const imageFile = `${shapeId}.svg`;

    fs.writeFileSync(path.join(imagesOutputDir, imageFile), svg);
    writeJson(path.join(shapesOutputDir, `${shapeId}.shape`), {
      locked: ['aspectRatio'],
      images: {
        imageReference: {
          path: imageFile,
          type: 'file',
        },
      },
      geometry: [{ type: 'rect' }],
      style: {
        fill: {
          type: 'image',
          ref: 'imageReference',
          mode: 'stretch',
        },
      },
    });

    return {
      shape: shapeId,
      key: `icon-${shapeId}`,
      name: icon.name,
      defaults: {
        width: dimensions.width,
        height: dimensions.height,
        strokeWidth: 0,
        rounding: 0,
      },
    };
  });

  writeJson(path.join(libraryDir, 'library.manifest'), {
    name: `Cloud Architect - ${source}`,
    shapes,
  });

  shapeLibraries.push({
    name: libraryName,
    product: 'chart',
    lcszPath: `shapelibraries/${libraryName}.lcsz`,
  });
  console.log(`Generated ${source}: ${sourceIcons.length} shapes`);
}

const manifest = {
  version: require('./package.json').version,
  extensions: [],
  shapeLibraries,
  oauthProviders: [],
  dataConnectors: [],
};

writeJson(path.join(extensionDir, 'manifest.json'), manifest);

console.log(`Generated ${selectedIcons.length} Lucidchart shapes in ${shapeLibraries.length} libraries.`);
