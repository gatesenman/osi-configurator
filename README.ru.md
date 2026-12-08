# osi-configurator

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · **Русский**

Визуальный конфигуратор моделей Open Semantic Interchange

**Последний выпуск:** [v0.3.0](https://github.com/gatesenman/osi-configurator/releases/tag/v0.3.0)

Визуальный конфигуратор моделей Open Semantic Interchange

## Снимки экрана

![Главное окно: редактор формы слева, живая спецификация OSI справа](docs/screenshots/overview.png)

*Главное окно: редактор формы слева, живая спецификация OSI справа*

![Локальная правка ИИ: только список операций](docs/screenshots/ai-panel.png)

*Локальная правка ИИ: только список операций*

![Граф отношений онтологии](docs/screenshots/graph-view.png)

*Граф отношений онтологии*

![Снимки версий](docs/screenshots/snapshots.png)

*Снимки версий*

![Расширения поставщиков](docs/screenshots/vendor-extensions.png)

*Расширения поставщиков*

![Выражения показателей и вид JSON](docs/screenshots/metrics-json.png)

*Выражения показателей и вид JSON*

## Требования

```bash
pnpm install
```

## Установка

```bash
pnpm install
```

## Конфигурация

Визуальный конфигуратор стандарта Open Semantic Interchange (OSI): слева форма настраивает семантическую модель, справа в реальном времени формируется спецификация YAML / JSON по официальной JSON Schema (v0.2.0.dev0). Предназначен для описания единого семантического слоя (наборы данных, измерения, показатели, связи и контекст ИИ) для средств BI и ИИ-анализа.

> Полная документация в [Wiki](docs/wiki/Home.md): [Быстрый старт](docs/wiki/快速上手.md) · [Соответствие спецификации OSI](docs/wiki/OSI-规范对齐.md) · [Генерация ИИ и локальная правка](docs/wiki/AI-生成与局部调整.md) · [Руководство по функциям](docs/wiki/功能指南.md)

## Технологии

- Каркас: Next.js 16 (статический экспорт) + React 19 + TypeScript
- Интерфейс: Tailwind CSS v4 + shadcn/ui
- Проверка: Ajv (JSON Schema draft 2020-12) + собственный семантический Lint
- Разбор: yaml (импорт спецификаций YAML)
- Рабочий стол: Electron + electron-builder, сборка в матрице трёх платформ через GitHub Actions

## Участие

Приветствуются обращения и запросы на слияние. См. [CONTRIBUTING.md](CONTRIBUTING.md). Если есть [SECURITY.md](SECURITY.md), сообщайте о проблемах безопасности конфиденциально по описанной там процедуре и соблюдайте [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## Лицензия

В этом репозитории нет файла LICENSE, поэтому лицензия не указана.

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

