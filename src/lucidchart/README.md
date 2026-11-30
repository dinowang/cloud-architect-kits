# Cloud Architect Kits - Lucidchart Shape Libraries

Lucidchart shape libraries generated from the same normalized SVG collection used by the other Cloud Architect Kits platforms.

## What Users Get

- Source-specific libraries in Lucidchart's native shape toolbox.
- Search and drag-and-drop through the standard Lucidchart shape experience.
- SVG shapes with locked aspect ratios.
- A Lucid extension package ready for the Lucid Developer Portal.

## Included Sources

The Release package mirrors all sources currently available in Cloud Architect Kits:

| Source | Shapes |
| :----- | -----: |
| TheSVG | 6,358 |
| Gilbarbara | 2,032 |
| Lobe Icons | 1,001 |
| Microsoft 365 | 963 |
| Microsoft Azure | 721 |
| AWS | 317 |
| Google Cloud Platform | 45 |
| CNCF Kubernetes | 41 |
| Microsoft Dynamics 365 | 38 |
| Microsoft Fabric | 13 |
| Microsoft Power Platform | 9 |
| Microsoft Entra | 7 |

`extension/source-policy.json` keeps the complete source list explicit. Its `marketplaceReviewRequired` field is a publishing gate: vendor-specific terms and sources without confirmed redistribution clearance must be reviewed before public Marketplace submission.

## Build

The shared prebuild must exist before building Lucidchart:

```bash
cd src/prebuild
npm run build

cd ../lucidchart/extension
npm ci
npm run build
```

The build:

1. Generates one shape library per approved source.
2. Validates every shape, SVG and manifest reference.
3. Bundles the extension in a temporary workspace.
4. Writes `out/cloud-architect-kits-lucidchart-shapes.zip`.

`npm run bundle` runs the official `lucid-package` bundler. Set `LUCID_PACKAGE_ID` to the UUID issued by the Lucid Developer Portal when producing a package for upload:

```bash
LUCID_PACKAGE_ID="<developer-portal-package-uuid>" npm run build
```

Without `LUCID_PACKAGE_ID`, the ZIP is still useful for local development checks, but it is not ready for Developer Portal upload.

## Development

```bash
cd src/lucidchart/extension
npm run generate
npm run validate
npm run build
npm run test:shapes
```

`test:shapes` starts the Lucid shape-library development server. Open Lucidchart in Developer Mode to load the generated libraries and verify search, drag-and-drop, aspect ratio and rendering.

## Project Structure

```text
src/lucidchart/
├── README.md
├── INSTALL.md
└── extension/
    ├── manifest.json
    ├── package.json
    ├── package-lock.json
    ├── generate-libraries.js
    ├── validate-libraries.js
    ├── bundle.js
    ├── source-policy.json
    ├── svg-overrides.json
    ├── shapelibraries/       # generated, ignored
    └── out/                  # generated, ignored
```

## Publishing

Lucid extension packages are uploaded through the Lucid Developer Portal. Public Marketplace publishing requires Lucid review; private publishing is controlled by the Lucid account admin.

See [INSTALL.md](./INSTALL.md) for the upload and test flow.

## Official References

- [Lucid extension packages](https://developer.lucid.co/docs/extension-packages)
- [Lucid shape libraries](https://developer.lucid.co/docs/shape-libraries)
- [Lucid package CLI](https://developer.lucid.co/docs/lucid-package-cli)
- [Lucid publishing](https://developer.lucid.co/docs/publishing)
