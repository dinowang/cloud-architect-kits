# Add Lucidchart shape libraries

## Summary

Added Lucidchart as the sixth Cloud Architect Kits platform. The implementation is an
official Lucid extension package containing 12 source-specific shape libraries and
the full 11,545-icon catalog generated from the shared prebuild outputs.

## Added

- `src/lucidchart/extension`:
  - deterministic icon-to-shape generator
  - shape/library/package validator
  - `lucid-package` bundle wrapper using a temporary workspace
  - complete source policy and Marketplace review-required list
  - two explicit SVG metadata repairs for malformed upstream viewBoxes
  - pinned `lucid-package@0.0.147` lockfile with patched `image-size` / `ws` overrides
- `src/lucidchart/README.md` and `INSTALL.md`

## Integrated

- Local full build and GitHub Actions build.
- Release packaging and package list.
- GitHub Pages landing page with a Lucidchart package download.
- Root README and installation guide.

## Behavior

- Libraries appear in Lucidchart's native shape toolbox.
- Users can search, select and drag icons onto an existing canvas.
- SVG aspect ratios are locked.
- The generated ZIP is deterministic across repeated builds.
- `LUCID_PACKAGE_ID` injects the Lucid Developer Portal package UUID. Without it,
  the package remains a local development artifact and is not ready for Portal upload.
- Public Marketplace publishing still requires source licensing/trademark review,
  tracked separately from package functionality in `source-policy.json`.

## Verification

- Clean `npm ci` and full `npm run build` completed.
- Validated 11,545 shapes across 12 Lucidchart libraries.
- Repeated builds produced identical ZIP checksums.
- `unzip -t` reported no archive errors.
- Lucid package manifest, release notes, workflow YAML, shell syntax and GitHub Pages
  output were verified.
- `npm audit` reported 0 known vulnerabilities after the dependency overrides.
