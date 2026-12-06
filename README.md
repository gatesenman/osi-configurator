# osi-configurator

**English** · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

Visual configurator for Open Semantic Interchange models

**Latest release:** [v0.3.0](https://github.com/gatesenman/osi-configurator/releases/tag/v0.3.0)

Visual configurator for Open Semantic Interchange models

## Screenshots

![Main window: form editor on the left, live OSI spec on the right](docs/screenshots/overview.png)

*Main window: form editor on the left, live OSI spec on the right*

![AI local adjustment: operations list only](docs/screenshots/ai-panel.png)

*AI local adjustment: operations list only*

![Ontology relationship graph](docs/screenshots/graph-view.png)

*Ontology relationship graph*

![Version snapshots](docs/screenshots/snapshots.png)

*Version snapshots*

![Vendor extensions](docs/screenshots/vendor-extensions.png)

*Vendor extensions*

![Metrics expressions and JSON view](docs/screenshots/metrics-json.png)

*Metrics expressions and JSON view*

## Requirements

```bash
pnpm install
```

## Installation

```bash
pnpm install
```

## Configuration

A visual configurator for the Open Semantic Interchange (OSI) standard: a form on the left configures the semantic model, and the right side generates in real time a YAML / JSON specification that conforms to the official JSON Schema (v0.2.0.dev0). It is meant for defining a unified semantic layer (datasets, dimensions, measures, relationships, and AI context) for BI and AI analysis tools.

> Full documentation is in the [Wiki](docs/wiki/Home.md): [Getting started](docs/wiki/快速上手.md) · [OSI specification alignment](docs/wiki/OSI-规范对齐.md) · [AI generation and local adjustment](docs/wiki/AI-生成与局部调整.md) · [Feature guide](docs/wiki/功能指南.md)

## Tech stack

- Framework: Next.js 16 (static export) + React 19 + TypeScript
- UI：Tailwind CSS v4 + shadcn/ui
- Validation: Ajv (JSON Schema draft 2020-12) + a custom semantic lint
- Parsing: yaml (import YAML specifications)
- Desktop: Electron + electron-builder, three-platform matrix builds with GitHub Actions

## Contributing

Issues and pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md). Please report security issues privately as described in [SECURITY.md](SECURITY.md), and follow [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) when participating.

## Security

Please report vulnerabilities privately via [GitHub Security Advisories](https://github.com/gatesenman/osi-configurator/security/advisories/new). Do not open public issues for security reports. See [SECURITY.md](SECURITY.md).

## License

This project is licensed under the MIT license. See the [LICENSE](LICENSE) file for details.
