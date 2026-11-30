# Lucidchart Shape Libraries - Installation Guide

## Prerequisites

### End users

- A Lucidchart account with access to the published or privately shared extension.
- Permission to enable the Cloud Architect Kits shape libraries in a document.

### Developers and publishers

- Node.js 20 or later.
- npm.
- A Lucid account with Developer Portal access.
- A Lucid extension application/package and its package UUID.
- A Chrome-based browser for Lucid Developer Mode.

## Build the Package

From the repository root:

```bash
cd src/prebuild
npm run build

cd ../lucidchart/extension
npm ci
LUCID_PACKAGE_ID="<developer-portal-package-uuid>" npm run build
```

The upload package is created at:

```text
src/lucidchart/extension/out/cloud-architect-kits-lucidchart-shapes.zip
```

The Release workflow creates the same package when `LUCID_PACKAGE_ID` is configured as a GitHub Actions repository variable.

## Test in Lucid Developer Mode

1. Build the extension package.
2. From `src/lucidchart/extension`, run:

   ```bash
   npm run test:shapes
   ```

3. Open Lucidchart in a Chrome-based browser.
4. Open the Developer menu and select **Enter Developer Mode**.
5. Allow local network access if the browser prompts for it.
6. Load the local shape libraries.
7. Confirm the libraries appear in the shape toolbox.
8. Search for an icon, then drag it into an existing document.

Verify at least:

- One large library: TheSVG or Lobe Icons.
- One small library: CNCF Kubernetes or Microsoft Fabric.
- Width and height can be resized without distorting the SVG aspect ratio.
- Existing content on the document is unchanged.

## Upload to the Lucid Developer Portal

1. Open the [Lucid Developer Portal](https://lucid.app/developer).
2. Create or open the Cloud Architect Kits application.
3. Copy its package UUID from the package URL.
4. Set `LUCID_PACKAGE_ID` and build the package.
5. Open the application's **Packages** tab.
6. Choose **New Version**.
7. Upload `cloud-architect-kits-lucidchart-shapes.zip`.
8. Complete the package validation in the Developer Portal.

The package version in `manifest.json` must be higher than the most recently uploaded version. The Lucid CLI increments the patch version only in the temporary bundle workspace, so update the source version deliberately before a real upload.

## Publish

### Private publishing

Use private publishing when the extension is intended only for your Lucid account. It requires account administrator approval but does not require Lucid Marketplace review.

### Marketplace publishing

Public Marketplace publishing requires:

- A complete Marketplace listing.
- A Lucid support ticket for review.
- Source licensing and trademark clearance.
- Lucid application review, which can take up to six weeks.

The default build includes all sources listed in `extension/source-policy.json`, so it remains functionally consistent with the other Cloud Architect Kits platforms. Sources listed in `marketplaceReviewRequired` still require publisher review before public Marketplace submission.

## Use the Shape Libraries

1. Install or connect the published Cloud Architect Kits extension.
2. Open an existing Lucidchart document.
3. Open the shape search panel and select **Browse all shapes**.
4. Enable the required Cloud Architect libraries.
5. Select **Use selected shapes**.
6. Search or browse for an icon and drag it onto the canvas.

## Troubleshooting

### The package cannot be uploaded

- Confirm `LUCID_PACKAGE_ID` exactly matches the UUID from the Developer Portal.
- Confirm the source package version is newer than the last uploaded version.
- Re-run `npm run validate`.
- Rebuild from a clean generated `shapelibraries/` directory.

### Developer Mode cannot load local libraries

- Use a Chrome-based browser.
- Enable **Enter Developer Mode** from the Lucid Developer menu.
- Allow localhost network access if Chrome prompts for it.
- Keep `npm run test:shapes` running.

### A shape is blank

Run:

```bash
npm run validate
```

The validator checks image references and SVG viewBoxes. Any exceptional source correction must be recorded in `svg-overrides.json`.

## Official References

- [Lucid extension API: Getting started](https://developer.lucid.co/docs/extension-api-getting-started)
- [Lucid shape libraries](https://developer.lucid.co/docs/shape-libraries)
- [Lucid publishing](https://developer.lucid.co/docs/publishing)
