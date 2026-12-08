# osi-configurator

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · **Português** · [Русский](README.ru.md)

Configurador visual para modelos Open Semantic Interchange

**Última versão:** [v0.3.0](https://github.com/gatesenman/osi-configurator/releases/tag/v0.3.0)

Configurador visual para modelos Open Semantic Interchange

## Capturas de ecrã

![Janela principal: editor de formulário à esquerda, especificação OSI ao vivo à direita](docs/screenshots/overview.png)

*Janela principal: editor de formulário à esquerda, especificação OSI ao vivo à direita*

![Ajuste local com IA: apenas a lista de operações](docs/screenshots/ai-panel.png)

*Ajuste local com IA: apenas a lista de operações*

![Grafo de relações da ontologia](docs/screenshots/graph-view.png)

*Grafo de relações da ontologia*

![Instantâneos de versão](docs/screenshots/snapshots.png)

*Instantâneos de versão*

![Extensões de fornecedores](docs/screenshots/vendor-extensions.png)

*Extensões de fornecedores*

![Expressões de indicadores e vista JSON](docs/screenshots/metrics-json.png)

*Expressões de indicadores e vista JSON*

## Requisitos

```bash
pnpm install
```

## Instalação

```bash
pnpm install
```

## Configuração

Um configurador visual da norma Open Semantic Interchange (OSI): um formulário à esquerda configura o modelo semântico, e à direita é gerado em tempo real um ficheiro de especificação YAML / JSON conforme o JSON Schema oficial (v0.2.0.dev0). Destina-se a definir uma camada semântica unificada (conjuntos de dados, dimensões, indicadores, relações e contexto de IA) para ferramentas de BI e análise com IA.

> A documentação completa está no [Wiki](docs/wiki/Home.md): [Primeiros passos](docs/wiki/快速上手.md) · [Alinhamento com a especificação OSI](docs/wiki/OSI-规范对齐.md) · [Geração com IA e ajuste local](docs/wiki/AI-生成与局部调整.md) · [Guia de funções](docs/wiki/功能指南.md)

## Stack tecnológica

- Enquadramento: Next.js 16 (exportação estática) + React 19 + TypeScript
- IU: Tailwind CSS v4 + shadcn/ui
- Validação: Ajv (JSON Schema draft 2020-12) + lint semântico próprio
- Análise: yaml (importação de especificações YAML)
- Ambiente de trabalho: Electron + electron-builder, compilação em matriz de três plataformas com GitHub Actions

## Contribuir

Issues e pull requests são bem-vindos. Consulte [CONTRIBUTING.md](CONTRIBUTING.md). Se existir [SECURITY.md](SECURITY.md), reporte problemas de segurança em privado conforme esse ficheiro, e siga [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) ao participar.

## Licença

Este repositório não inclui um ficheiro LICENSE, pelo que a licença não está especificada.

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

