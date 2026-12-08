# OSI 可視化配置器

[English](README.md) · [简体中文](README.zh-CN.md) · **繁體中文** · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

OSI（Open Semantic Interchange）語義模型可視化配置器

**最新發行版:** [v0.3.0](https://github.com/gatesenman/osi-configurator/releases/tag/v0.3.0)

Open Semantic Interchange（OSI）標準的可視化配置器：左側表單配置語義模型，右側即時生成符合官方 JSON Schema（v0.2.0.dev0）的 YAML / JSON 規範文件。適用於爲 BI、AI 分析工具定義統一的語義層（資料集、維度、指標、關係與 AI 上下文）。

> 詳細文檔見 [Wiki](docs/wiki/Home.md)：[快速上手](docs/wiki/快速上手.md) · [OSI 規範對齊](docs/wiki/OSI-规范对齐.md) · [AI 生成與局部調整](docs/wiki/AI-生成与局部调整.md) · [功能指南](docs/wiki/功能指南.md)

嚴格對齊官方 [open-semantic-interchange/OSI](https://github.com/open-semantic-interchange/OSI) 倉庫的 `osi-schema.json`，不多不少：

## 介面截圖

![主介面：左側表單編輯，右側即時生成 OSI 規範](docs/screenshots/overview.png)

*主介面：左側表單編輯，右側即時生成 OSI 規範*

![AI 局部調整：只生成操作列表](docs/screenshots/ai-panel.png)

*AI 局部調整：只生成操作列表*

![本體關係圖](docs/screenshots/graph-view.png)

*本體關係圖*

![版本快照](docs/screenshots/snapshots.png)

*版本快照*

![廠商擴充](docs/screenshots/vendor-extensions.png)

*廠商擴充*

![指標表達式與 JSON 視圖](docs/screenshots/metrics-json.png)

*指標表達式與 JSON 視圖*

## 執行環境

```bash
pnpm install
```

## 安裝

```bash
pnpm install
```

## 設定

Open Semantic Interchange（OSI）標準的可視化配置器：左側表單配置語義模型，右側即時生成符合官方 JSON Schema（v0.2.0.dev0）的 YAML / JSON 規範文件。適用於爲 BI、AI 分析工具定義統一的語義層（資料集、維度、指標、關係與 AI 上下文）。

> 詳細文檔見 [Wiki](docs/wiki/Home.md)：[快速上手](docs/wiki/快速上手.md) · [OSI 規範對齊](docs/wiki/OSI-规范对齐.md) · [AI 生成與局部調整](docs/wiki/AI-生成与局部调整.md) · [功能指南](docs/wiki/功能指南.md)

## 技術棧

- 框架：Next.js 16（靜態匯出）+ React 19 + TypeScript
- UI：Tailwind CSS v4 + shadcn/ui
- 校驗：Ajv（JSON Schema draft 2020-12）+ 自研語義 Lint
- 解析：yaml（匯入 YAML 規範）
- 桌面：Electron + electron-builder，GitHub Actions 三平臺矩陣構建

## 貢獻

歡迎透過 Issue 和 Pull Request 參與，詳見 [CONTRIBUTING.md](CONTRIBUTING.md)。安全問題請按 [SECURITY.md](SECURITY.md) 私下回報。參與時請遵守 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)。

## 安全性

請透過 [GitHub Security Advisories](https://github.com/gatesenman/osi-configurator/security/advisories/new) 私下回報安全漏洞，不要在公開 Issue 中回報。詳見 [SECURITY.md](SECURITY.md)。

## 授權條款

本專案使用 MIT 授權條款。詳見 [LICENSE](LICENSE) 檔案。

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

