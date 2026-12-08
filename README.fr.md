# osi-configurator

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · **Français** · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

Configurateur visuel pour les modèles Open Semantic Interchange

**Dernière version:** [v0.3.0](https://github.com/gatesenman/osi-configurator/releases/tag/v0.3.0)

Configurateur visuel pour les modèles Open Semantic Interchange

## Captures d'écran

![Fenêtre principale : éditeur de formulaire à gauche, spécification OSI en direct à droite](docs/screenshots/overview.png)

*Fenêtre principale : éditeur de formulaire à gauche, spécification OSI en direct à droite*

![Ajustement local IA : liste des opérations uniquement](docs/screenshots/ai-panel.png)

*Ajustement local IA : liste des opérations uniquement*

![Graphe de relations de l'ontologie](docs/screenshots/graph-view.png)

*Graphe de relations de l'ontologie*

![Instantanés de version](docs/screenshots/snapshots.png)

*Instantanés de version*

![Extensions d'éditeurs](docs/screenshots/vendor-extensions.png)

*Extensions d'éditeurs*

![Expressions d'indicateurs et vue JSON](docs/screenshots/metrics-json.png)

*Expressions d'indicateurs et vue JSON*

## Prérequis

```bash
pnpm install
```

## Installation

```bash
pnpm install
```

## Configuration

Un configurateur visuel de la norme Open Semantic Interchange (OSI) : un formulaire à gauche configure le modèle sémantique, et à droite un fichier de spécification YAML / JSON conforme au JSON Schema officiel (v0.2.0.dev0) est généré en temps réel. Il sert à définir une couche sémantique unifiée (jeux de données, dimensions, indicateurs, relations et contexte IA) pour des outils de BI et d'analyse IA.

> La documentation complète est dans le [Wiki](docs/wiki/Home.md) : [Prise en main](docs/wiki/快速上手.md) · [Alignement sur la spécification OSI](docs/wiki/OSI-规范对齐.md) · [Génération IA et ajustement local](docs/wiki/AI-生成与局部调整.md) · [Guide des fonctions](docs/wiki/功能指南.md)

## Pile technique

- Cadre : Next.js 16 (export statique) + React 19 + TypeScript
- IU : Tailwind CSS v4 + shadcn/ui
- Validation : Ajv (JSON Schema draft 2020-12) + lint sémantique maison
- Analyse : yaml (importation de spécifications YAML)
- Bureau : Electron + electron-builder, construction en matrice trois plateformes avec GitHub Actions

## Contribution

Les issues et les pull requests sont les bienvenues. Voir [CONTRIBUTING.md](CONTRIBUTING.md). Si [SECURITY.md](SECURITY.md) existe, signalez les problèmes de sécurité en privé selon ce document, et respectez [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) lorsque vous participez.

## Licence

Ce dépôt n'inclut pas de fichier LICENSE ; la licence n'est donc pas spécifiée.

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

