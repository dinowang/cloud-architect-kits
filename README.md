# Cloud Architect Kits

![Icons](https://img.shields.io/endpoint?url=https%3A%2F%2Fdinowang.github.io%2Fcloud-architect-kits%2Fbadge.json)

A comprehensive toolkit bringing professional cloud architecture and technology icons directly into your favorite design and presentation tools.

## 🎯 What's Included

- **🎨 [Figma Plugin](./src/figma)** - Insert icons into Figma designs
- **📊 [PowerPoint Add-in](./src/powerpoint)** - Add icons to PowerPoint presentations
- **📈 [Google Slides Add-on](./src/google-slides)** - Add icons to Google Slides presentations
- **📐 [Draw.io Icon Libraries](./src/drawio)** - Import icons into Draw.io diagrams
- **🧩 [Lucidchart Shape Libraries](./src/lucidchart)** - Add source-specific shape libraries to Lucidchart
- **💻 [VSCode Extension](./src/vscode)** - Insert icons into text files
- **🔧 Unified Icon System** - Consistent library across all platforms
- **☁️ Azure Deployment** - Host PowerPoint add-in on Azure Static Web Apps

## ✨ Icon Library

<!-- ICON_COUNTS_START -->
### 11,664 Professional Icons From:

| Source | Count | Description |
| :----- | ----: | :---------- |
| **TheSVG** | 6,477 | Technology and brand SVG icons |
| **Gilbarbara Logos** | 2,032 | Technology company logos |
| **Lobe Icons** | 1,001 | Machine learning icons |
| **Microsoft 365** | 963 | Office and productivity icons |
| **Azure Architecture** | 721 | Official Azure service icons |
| **AWS Architecture** | 317 | Official AWS service icons |
| **GCP (Google Cloud Platform)** | 45 | Official GCP service icons |
| **Kubernetes** | 41 | Container orchestration icons |
| **Dynamics 365** | 38 | Business application icons |
| **Microsoft Fabric** | 13 | Data analytics and BI icons |
| **Power Platform** | 9 | Low-code platform icons |
| **Microsoft Entra** | 7 | Identity and access icons |
<!-- ICON_COUNTS_END -->

## 🚀 Quick Start

### For Figma Users

```bash
cd src/figma/plugin
npm install
npm run build
```

Then import `manifest.json` in Figma Desktop App.

📖 [Detailed Figma Instructions →](./src/figma/INSTALL.md)

### For PowerPoint Users

```bash
cd src/powerpoint/add-in
npm install
npm run build
npm run serve
```

Then sideload `manifest.xml` in PowerPoint.

📖 [Detailed PowerPoint Instructions →](./src/powerpoint/INSTALL.md)

### For Google Slides Users

```bash
cd src/google-slides/addon
npm install
npm run build
```

Then deploy with `clasp push` to Google Apps Script.

📖 [Detailed Google Slides Instructions →](./src/google-slides/INSTALL.md)

### For Draw.io Users

```bash
cd src/drawio/iconlib
npm install
npm run build
```

Then load library files from `dist/drawio-iconlib/` in Draw.io.

📖 [Detailed Draw.io Instructions →](./src/drawio/INSTALL.md)

### For VSCode Users

```bash
cd src/vscode/extension
npm install
npm run compile
npm run package
```

Then install the generated `.vsix` file in VSCode.

📖 [Detailed VSCode Instructions →](./src/vscode/INSTALL.md)

### For Lucidchart Users

```bash
cd src/lucidchart/extension
npm install
LUCID_PACKAGE_ID="<developer-portal-package-uuid>" npm run build
```

Upload the generated `out/cloud-architect-kits-lucidchart-shapes.zip` to the Lucid Developer Portal, or test the shape libraries locally with `npm run test:shapes`.

📖 [Detailed Lucidchart Instructions →](./src/lucidchart/INSTALL.md)

## ✨ Features

- **🔍 Smart Search** - Filter by name, source, or category
- **📐 Aspect Ratio Preserved** - Icons maintain proper proportions
- **⚡ Fast Performance** - Optimized for quick insertion
- **📊 Live Filtering** - Real-time icon count updates
- **🔝 Smart Navigation** - Sticky headers keep you oriented
- **🎯 One-Click Insert** - Intuitive workflow
- **48x48 Previews** - Clear icon thumbnails

## 🏗️ Architecture

### Unified Icon Processing

```
┌─────────────────────────────────────────┐
│  Icon Sources (Official Repositories)   │
└────────────────┬────────────────────────┘
                 │
          ┌──────▼──────┐
          │   Prebuild   │  ← Process once
          │   System     │     - Normalize SVGs
          └──────┬──────┘     - Generate templates
                 │            - Create icons-data.js
       ┌─────────┴──────────────────────┐
       │         │         │      │      │
  ┌────▼─────┐ ┌▼──────┐ ┌▼──────┐ ┌▼──────┐ ┌▼──────┐ ┌▼──────┐
  │  Figma   │ │ PPT   │ │Google │ │Draw.io│ │Lucid │ │VSCode │
  │  Plugin  │ │Add-in │ │Slides │ │Library│ │Shapes│ │  Ext  │
  └──────────┘ └───────┘ └───────┘ └───────┘ └──────┘ └───────┘
```

**Benefits:**
- ✅ **Consistency** - Same icons across all platforms
- ⚡ **Efficiency** - Icons processed once, used everywhere
- 🔄 **Easy Updates** - Update icons in one place
- 📦 **Maintainability** - Single source of truth

## 📦 Project Structure

```
cloud-architect-kits/
├── README.md                    # This file
├── INSTALL.md                   # Installation index
├── src/
│   ├── prebuild/                # Unified icon processing
│   │   ├── process-icons.js    # Icon normalization
│   │   ├── templates/          # Shared UI templates
│   │   │   ├── ui-base.html    # HTML structure
│   │   │   ├── ui-base.css     # Styles
│   │   │   ├── ui-base.js      # UI logic
│   │   │   ├── icons-data.js   # Icon data (~26MB)
│   │   │   └── icons-data.hash # Cache-busting hash
│   │   └── icons/ + icons.json (generated)
│   │
│   ├── figma/                   # Figma plugin
│   │   ├── README.md           # Plugin docs
│   │   ├── INSTALL.md          # Install guide
│   │   └── plugin/             # Plugin code
│   │       ├── manifest.json   # Figma manifest
│   │       ├── code.ts         # Backend logic
│   │       ├── ui.html         # Generated UI (standalone)
│   │       └── build.js        # Build script
│   │
│   ├── powerpoint/              # PowerPoint add-in
│   │   ├── README.md           # Add-in docs
│   │   ├── INSTALL.md          # Install guide
│   │   ├── add-in/             # Add-in code
│   │   │   ├── manifest.xml    # Office manifest
│   │   │   ├── taskpane.html   # Generated UI
│   │   │   ├── taskpane.css    # Generated styles
│   │   │   ├── taskpane.js     # Generated logic
│   │   │   ├── icons-data.js   # Generated data
│   │   │   └── build.js        # Build script
│   │   └── terraform/          # Azure infrastructure
│   │
│   ├── google-slides/           # Google Slides add-on
│   │   ├── README.md           # Add-on docs
│   │   ├── INSTALL.md          # Install guide
│   │   └── addon/              # Add-on code
│   │       ├── appsscript.json # Apps Script config
│   │       ├── Code.gs         # Server-side code
│   │       ├── Sidebar*.html   # Generated UI parts
│   │       └── build.js        # Build script
│   │
│   ├── drawio/                  # Draw.io icon libraries
│       ├── README.md           # Library docs
│       ├── INSTALL.md          # Install guide
│       └── iconlib/            # Generator code
│           ├── generate-library.js
│           └── build.js        # Build script
│   │
│   └── lucidchart/              # Lucidchart shape libraries
│       ├── README.md           # Shape library docs
│       ├── INSTALL.md          # Install and publishing guide
│       └── extension/          # Lucid extension package
│           ├── generate-libraries.js
│           ├── validate-libraries.js
│           └── bundle.js
│
├── scripts/                     # Download & build scripts
│   ├── download-*.sh           # Icon source downloaders
│   └── build-and-release.sh    # Unified build script
├── temp/                        # Downloaded sources
└── dist/                        # Release packages
    ├── figma-plugin/
    ├── powerpoint-addin/
    ├── google-slides-addon/
    ├── drawio-iconlib/
    └── lucidchart-shapes/
```

## 🛠️ Development

### Full Build Process

```bash
# Download icons + Build everything
./scripts/build-and-release.sh
```

### Individual Components

```bash
# 1. Prebuild icons
cd src/prebuild
npm run build

# 2. Build Figma plugin
cd ../figma/plugin
npm run build

# 3. Build PowerPoint add-in
cd ../../powerpoint/add-in
npm run build

# 4. Build Google Slides add-on
cd ../../google-slides/addon
npm run build

# 5. Build Draw.io icon libraries
cd ../../drawio/iconlib
npm run build

# 6. Build Lucidchart shape libraries
cd ../../lucidchart/extension
npm run build
```

## 📚 Documentation

- **[Installation Guide](./INSTALL.md)** - Choose your platform
- **[Figma Plugin](./src/figma/README.md)** - Figma-specific docs
- **[PowerPoint Add-in](./src/powerpoint/README.md)** - PowerPoint-specific docs
- **[Google Slides Add-on](./src/google-slides/README.md)** - Google Slides-specific docs
- **[Draw.io Icon Libraries](./src/drawio/README.md)** - Draw.io-specific docs
- **[Lucidchart Shape Libraries](./src/lucidchart/README.md)** - Lucidchart-specific docs
- **[Prebuild System](./src/prebuild/README.md)** - Icon processing docs

## 🎯 Use Cases

### For Designers (Figma)

- **System Diagrams** - Architecture documentation
- **Design Systems** - Consistent icon libraries
- **UI/UX Design** - Cloud service representations
- **Wireframes** - Technology stack visualization

### For Presenters (PowerPoint & Google Slides)

- **Architecture Presentations** - Technical diagrams
- **Executive Briefings** - High-level overviews
- **Training Materials** - Educational content
- **Documentation** - Technical specifications
- **Collaborative Presentations** - Cloud-based editing

### For Diagram Makers (Draw.io)

- **System Architecture** - Cloud infrastructure diagrams
- **Network Diagrams** - Network topology visualization
- **Data Flow Diagrams** - Information flow documentation
- **Process Flows** - Business and technical processes
- **Documentation** - Visual technical documentation

## 🔧 Requirements

### Figma Plugin

- **Node.js** 14+
- **Figma Desktop App** (for development)
- **npm**

### PowerPoint Add-in

- **Node.js** 14+
- **PowerPoint** (Office 365 or 2016+)
- **npm**
- **Azure subscription** (optional, for deployment)

### Google Slides Add-on

- **Node.js** 14+
- **Google Account** (for deployment)
- **npm**
- **@google/clasp** (for deployment)

### Draw.io Icon Libraries

- **Node.js** 14+
- **npm**
- **Web browser** or **Draw.io Desktop App**

### Lucidchart Shape Libraries

- **Node.js** 20+
- **npm**
- **Lucidchart account**
- **Lucid Developer Portal access** (for package upload)

## 📄 License

ISC

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📞 Support

- **Issues**: GitHub Issues
- **Documentation**: See individual plugin READMEs
- **Questions**: Create a Discussion

---

**Made with ❤️ for cloud architects, designers, and presenters**
