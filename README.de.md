# osi-configurator

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · **Deutsch** · [Português](README.pt.md) · [Русский](README.ru.md)

Visueller Konfigurator für Open-Semantic-Interchange-Modelle

**Aktuelle Version:** [v0.3.0](https://github.com/gatesenman/osi-configurator/releases/tag/v0.3.0)

Visueller Konfigurator für Open-Semantic-Interchange-Modelle

## Screenshots

![Hauptfenster: Formulareditor links, lebende OSI-Spezifikation rechts](docs/screenshots/overview.png)

*Hauptfenster: Formulareditor links, lebende OSI-Spezifikation rechts*

![KI-Lokalanpassung: nur die Operationsliste](docs/screenshots/ai-panel.png)

*KI-Lokalanpassung: nur die Operationsliste*

![Ontologie-Beziehungsgraph](docs/screenshots/graph-view.png)

*Ontologie-Beziehungsgraph*

![Versions-Momentaufnahmen](docs/screenshots/snapshots.png)

*Versions-Momentaufnahmen*

![Anbietererweiterungen](docs/screenshots/vendor-extensions.png)

*Anbietererweiterungen*

![Kennzahlenausdrücke und JSON-Ansicht](docs/screenshots/metrics-json.png)

*Kennzahlenausdrücke und JSON-Ansicht*

## Voraussetzungen

```bash
pnpm install
```

## Installation

```bash
pnpm install
```

## Konfiguration

Ein visueller Konfigurator für den Open-Semantic-Interchange-Standard (OSI): Links konfiguriert ein Formular das semantische Modell, rechts wird in Echtzeit eine YAML-/JSON-Spezifikation erzeugt, die dem offiziellen JSON Schema (v0.2.0.dev0) entspricht. Er dient dazu, für BI- und KI-Analysewerkzeuge eine einheitliche semantische Schicht (Datensätze, Dimensionen, Kennzahlen, Beziehungen und KI-Kontext) festzulegen.

> Die ausführliche Dokumentation steht im [Wiki](docs/wiki/Home.md): [Einstieg](docs/wiki/快速上手.md) · [Ausrichtung an der OSI-Spezifikation](docs/wiki/OSI-规范对齐.md) · [KI-Erzeugung und lokale Anpassung](docs/wiki/AI-生成与局部调整.md) · [Funktionsleitfaden](docs/wiki/功能指南.md)

## Technik

- Rahmen: Next.js 16 (statischer Export) + React 19 + TypeScript
- UI: Tailwind CSS v4 + shadcn/ui
- Prüfung: Ajv (JSON Schema draft 2020-12) + eigener semantischer Lint
- Analyse: yaml (Import von YAML-Spezifikationen)
- Desktop: Electron + electron-builder, Bau in einer Drei-Plattformen-Matrix mit GitHub Actions

## Mitwirken

Issues und Pull Requests sind willkommen. Siehe [CONTRIBUTING.md](CONTRIBUTING.md). Falls [SECURITY.md](SECURITY.md) vorhanden ist, melden Sie Sicherheitsprobleme vertraulich gemäß dieser Datei, und halten Sie sich beim Mitwirken an [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## Lizenz

Dieses Repository enthält keine LICENSE-Datei; die Lizenz ist daher nicht angegeben.

## 版本检查与更新

- **当前版本**：见本仓库 `package.json` / `VERSION` / 应用关于对话框中的版本号。
- **检查最新版**：打开 [GitHub Releases](https://github.com/gatesenman/osi-configurator/releases/latest)，或在桌面应用中使用 **帮助 → 检查更新…**（若提供）。
- **在线更新**：桌面安装版可从关于/帮助入口下载最新 Release 安装包并打开安装；库与 CLI 请使用对应包管理器或 `git pull` 后按文档重新安装。
- **命令行检查（可选）**：

```bash
curl -s https://api.github.com/repos/gatesenman/osi-configurator/releases/latest | python3 -c "import sys,json; d=json.load(sys.stdin); print(d.get('tag_name'), d.get('html_url'))"
```

## 版权说明

Copyright © 2026 gaosichun540（ken · https://x.com/gaosichun540）

