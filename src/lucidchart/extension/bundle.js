const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');
const { extensionDir, outDir } = require('./support');

const outputName = 'cloud-architect-kits-lucidchart-shapes.zip';
const temporaryDir = fs.mkdtempSync(path.join(os.tmpdir(), 'cloud-architect-kits-lucid-'));
const cliPath = path.join(extensionDir, 'node_modules', '.bin', process.platform === 'win32' ? 'lucid-package.cmd' : 'lucid-package');

try {
  for (const entry of ['manifest.json', 'shapelibraries']) {
    fs.cpSync(path.join(extensionDir, entry), path.join(temporaryDir, entry), { recursive: true });
  }

  const packageId = process.env.LUCID_PACKAGE_ID?.trim();
  if (packageId) {
    const temporaryManifestPath = path.join(temporaryDir, 'manifest.json');
    const manifest = JSON.parse(fs.readFileSync(temporaryManifestPath, 'utf8'));
    manifest.id = packageId;
    fs.writeFileSync(temporaryManifestPath, `${JSON.stringify(manifest, null, 2)}\n`);
  } else {
    console.log('LUCID_PACKAGE_ID is not set; package is suitable for local development only.');
  }

  const result = spawnSync(cliPath, ['bundle', '--quiet'], {
    cwd: temporaryDir,
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
  });

  if (result.status !== 0) {
    process.stderr.write(result.stderr);
    process.stderr.write(result.stdout);
    throw new Error(`lucid-package bundle failed with exit code ${result.status}`);
  }

  fs.mkdirSync(outDir, { recursive: true });
  fs.copyFileSync(path.join(temporaryDir, 'package.zip'), path.join(outDir, outputName));
  console.log(`Bundled ${outputName} (${fs.statSync(path.join(outDir, outputName)).size} bytes).`);
} finally {
  fs.rmSync(temporaryDir, { recursive: true, force: true });
}
