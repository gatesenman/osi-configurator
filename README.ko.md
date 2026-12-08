# osi-configurator

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · **한국어** · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

Open Semantic Interchange 모델의 시각 구성기

**최신 릴리스:** [v0.3.0](https://github.com/gatesenman/osi-configurator/releases/tag/v0.3.0)

Open Semantic Interchange 모델의 시각 구성기

## 스크린샷

![주 창: 왼쪽은 양식 편집기, 오른쪽은 실시간 OSI 규격](docs/screenshots/overview.png)

*주 창: 왼쪽은 양식 편집기, 오른쪽은 실시간 OSI 규격*

![AI 국소 조정: 작업 목록만](docs/screenshots/ai-panel.png)

*AI 국소 조정: 작업 목록만*

![온톨로지 관계 그래프](docs/screenshots/graph-view.png)

*온톨로지 관계 그래프*

![버전 스냅샷](docs/screenshots/snapshots.png)

*버전 스냅샷*

![공급업체 확장](docs/screenshots/vendor-extensions.png)

*공급업체 확장*

![지표 식과 JSON 보기](docs/screenshots/metrics-json.png)

*지표 식과 JSON 보기*

## 요구 사항

```bash
pnpm install
```

## 설치

```bash
pnpm install
```

## 구성

Open Semantic Interchange(OSI) 표준의 시각 구성기입니다. 왼쪽 양식에서 의미 모델을 구성하고, 오른쪽에서는 공식 JSON Schema(v0.2.0.dev0)에 맞는 YAML / JSON 규격 파일을 실시간으로 생성합니다. BI·AI 분석 도구를 위해 통일된 의미 계층(데이터 세트, 차원, 지표, 관계, AI 맥락)을 정의하는 데 쓰입니다.

> 자세한 문서는 [Wiki](docs/wiki/Home.md)에 있습니다: [빠른 시작](docs/wiki/快速上手.md) · [OSI 규격 정렬](docs/wiki/OSI-规范对齐.md) · [AI 생성과 국소 조정](docs/wiki/AI-生成与局部调整.md) · [기능 안내](docs/wiki/功能指南.md)

## 기술 스택

- 프레임워크: Next.js 16(정적 내보내기) + React 19 + TypeScript
- UI: Tailwind CSS v4 + shadcn/ui
- 검사: Ajv(JSON Schema draft 2020-12) + 자체 의미 Lint
- 파싱: yaml(YAML 규격 가져오기)
- 데스크톱: Electron + electron-builder. GitHub Actions 3개 플랫폼 행렬로 빌드

## 기여

이슈와 풀 리퀘스트를 환영합니다. 자세한 내용은 [CONTRIBUTING.md](CONTRIBUTING.md)를 참고하세요. [SECURITY.md](SECURITY.md)가 있으면 그 안내에 따라 보안 문제를 비공개로 보고하고, 참여 시 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)를 지켜 주세요.

## 라이선스

이 저장소에는 LICENSE 파일이 없어 라이선스가 지정되지 않았습니다.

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

