const fs = require('fs');
const path = require('path');

const extensionDir = __dirname;
const projectRoot = path.resolve(extensionDir, '../../..');
const prebuildDir = path.join(projectRoot, 'src/prebuild');
const librariesDir = path.join(extensionDir, 'shapelibraries');
const outDir = path.join(extensionDir, 'out');
const manifestPath = path.join(extensionDir, 'manifest.json');
const iconsManifestPath = path.join(prebuildDir, 'icons.json');
const iconsDir = path.join(prebuildDir, 'icons');

function slugify(value) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function parseViewBox(svg) {
  const match = svg.match(/<svg\b[^>]*\bviewBox=["']\s*([+-]?(?:\d+\.?\d*|\.\d+))[\s,]+([+-]?(?:\d+\.?\d*|\.\d+))[\s,]+([+-]?(?:\d+\.?\d*|\.\d+))[\s,]+([+-]?(?:\d+\.?\d*|\.\d+))\s*["']/i);
  if (!match) {
    throw new Error('SVG is missing a valid viewBox');
  }

  const width = Number(match[3]);
  const height = Number(match[4]);
  if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) {
    throw new Error('SVG viewBox width and height must be positive');
  }

  return { width, height, aspectRatio: width / height };
}

function defaultDimensions(viewBox, maxSize = 64) {
  if (viewBox.width >= viewBox.height) {
    return {
      width: maxSize,
      height: Number((maxSize / viewBox.aspectRatio).toFixed(6)),
    };
  }

  return {
    width: Number((maxSize * viewBox.aspectRatio).toFixed(6)),
    height: maxSize,
  };
}

function readJson(filePath) {
  return JSON.parse(fs.readFileSync(filePath, 'utf8'));
}

function writeJson(filePath, value) {
  fs.writeFileSync(filePath, `${JSON.stringify(value, null, 2)}\n`);
}

module.exports = {
  defaultDimensions,
  extensionDir,
  iconsDir,
  iconsManifestPath,
  librariesDir,
  manifestPath,
  outDir,
  parseViewBox,
  prebuildDir,
  projectRoot,
  readJson,
  slugify,
  writeJson,
};
