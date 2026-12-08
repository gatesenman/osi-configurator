# osi-configurator

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · **日本語** · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

Open Semantic Interchange モデルの視覚コンフィギュレーター

**最新リリース:** [v0.3.0](https://github.com/gatesenman/osi-configurator/releases/tag/v0.3.0)

Open Semantic Interchange モデルの視覚コンフィギュレーター

## スクリーンショット

![主ウィンドウ：左がフォーム編集、右がライブ OSI 仕様](docs/screenshots/overview.png)

*主ウィンドウ：左がフォーム編集、右がライブ OSI 仕様*

![AI 局所調整：操作一覧のみ](docs/screenshots/ai-panel.png)

*AI 局所調整：操作一覧のみ*

![オントロジー関係グラフ](docs/screenshots/graph-view.png)

*オントロジー関係グラフ*

![版のスナップショット](docs/screenshots/snapshots.png)

*版のスナップショット*

![ベンダー拡張](docs/screenshots/vendor-extensions.png)

*ベンダー拡張*

![指標の式と JSON 表示](docs/screenshots/metrics-json.png)

*指標の式と JSON 表示*

## 動作環境

```bash
pnpm install
```

## インストール

```bash
pnpm install
```

## 設定

Open Semantic Interchange（OSI）標準の可視化コンフィギュレーター。左のフォームでセマンティックモデルを設定し、右に公式 JSON Schema（v0.2.0.dev0）に沿った YAML / JSON 仕様をリアルタイムで生成します。BI や AI 分析ツール向けに、統一セマンティック層（データセット、ディメンション、指標、関係、AI コンテキスト）を定義するために使います。

> 詳細は [Wiki](docs/wiki/Home.md) を参照：[はじめに](docs/wiki/快速上手.md) · [OSI 仕様の整合](docs/wiki/OSI-规范对齐.md) · [AI 生成と局所調整](docs/wiki/AI-生成与局部调整.md) · [機能ガイド](docs/wiki/功能指南.md)

## 技術スタック

- フレームワーク：Next.js 16（静的書き出し）+ React 19 + TypeScript
- UI：Tailwind CSS v4 + shadcn/ui
- 検証：Ajv（JSON Schema draft 2020-12）+ 自作の意味 Lint
- 解析：yaml（YAML 仕様の取り込み）
- デスクトップ：Electron + electron-builder。GitHub Actions の 3 プラットフォーム行列で構築

## 貢献

Issue とプルリクエストを歓迎します。詳細は [CONTRIBUTING.md](CONTRIBUTING.md) を参照してください。 [SECURITY.md](SECURITY.md) がある場合は、その手順に従ってセキュリティ問題を非公開で報告し、参加時は [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) を守ってください。

## ライセンス

このリポジトリには LICENSE ファイルがなく、ライセンスは未指定です。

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

