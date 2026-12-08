# OSI 可视化配置器

[English](README.md) · **简体中文** · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

OSI（Open Semantic Interchange）语义模型可视化配置器

**最新发行版:** [v0.3.0](https://github.com/gatesenman/osi-configurator/releases/tag/v0.3.0)

Open Semantic Interchange（OSI）标准的可视化配置器：左侧表单配置语义模型，右侧实时生成符合官方 JSON Schema（v0.2.0.dev0）的 YAML / JSON 规范文件。适用于为 BI、AI 分析工具定义统一的语义层（数据集、维度、指标、关系与 AI 上下文）。

> 详细文档见 [Wiki](docs/wiki/Home.md)：[快速上手](docs/wiki/快速上手.md) · [OSI 规范对齐](docs/wiki/OSI-规范对齐.md) · [AI 生成与局部调整](docs/wiki/AI-生成与局部调整.md) · [功能指南](docs/wiki/功能指南.md)

严格对齐官方 [open-semantic-interchange/OSI](https://github.com/open-semantic-interchange/OSI) 仓库的 `osi-schema.json`，不多不少：

## 界面截图

![主界面：左侧表单编辑，右侧实时生成 OSI 规范](docs/screenshots/overview.png)

*主界面：左侧表单编辑，右侧实时生成 OSI 规范*

![AI 局部调整：只生成操作列表](docs/screenshots/ai-panel.png)

*AI 局部调整：只生成操作列表*

![本体关系图](docs/screenshots/graph-view.png)

*本体关系图*

![版本快照](docs/screenshots/snapshots.png)

*版本快照*

![厂商扩展](docs/screenshots/vendor-extensions.png)

*厂商扩展*

![指标表达式与 JSON 视图](docs/screenshots/metrics-json.png)

*指标表达式与 JSON 视图*

## 运行环境

```bash
pnpm install
```

## 安装

```bash
pnpm install
```

## 配置

Open Semantic Interchange（OSI）标准的可视化配置器：左侧表单配置语义模型，右侧实时生成符合官方 JSON Schema（v0.2.0.dev0）的 YAML / JSON 规范文件。适用于为 BI、AI 分析工具定义统一的语义层（数据集、维度、指标、关系与 AI 上下文）。

> 详细文档见 [Wiki](docs/wiki/Home.md)：[快速上手](docs/wiki/快速上手.md) · [OSI 规范对齐](docs/wiki/OSI-规范对齐.md) · [AI 生成与局部调整](docs/wiki/AI-生成与局部调整.md) · [功能指南](docs/wiki/功能指南.md)

## 技术栈

- 框架：Next.js 16（静态导出）+ React 19 + TypeScript
- UI：Tailwind CSS v4 + shadcn/ui
- 校验：Ajv（JSON Schema draft 2020-12）+ 自研语义 Lint
- 解析：yaml（导入 YAML 规范）
- 桌面：Electron + electron-builder，GitHub Actions 三平台矩阵构建

## 贡献

欢迎通过 Issue 和 Pull Request 参与，详见 [CONTRIBUTING.md](CONTRIBUTING.md)。安全问题请按 [SECURITY.md](SECURITY.md) 私下报告。参与时请遵守 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)。

## 安全

请通过 [GitHub Security Advisories](https://github.com/gatesenman/osi-configurator/security/advisories/new) 私下报告安全漏洞，不要在公开 Issue 中报告。详见 [SECURITY.md](SECURITY.md)。

## 许可证

本项目使用 MIT 许可证。详见 [LICENSE](LICENSE) 文件。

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

