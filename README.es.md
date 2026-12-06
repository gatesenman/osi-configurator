# osi-configurator

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · **Español** · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

Configurador visual para modelos Open Semantic Interchange

**Última versión:** [v0.3.0](https://github.com/gatesenman/osi-configurator/releases/tag/v0.3.0)

Configurador visual para modelos Open Semantic Interchange

## Capturas de pantalla

![Ventana principal: editor de formularios a la izquierda, especificación OSI en vivo a la derecha](docs/screenshots/overview.png)

*Ventana principal: editor de formularios a la izquierda, especificación OSI en vivo a la derecha*

![Ajuste local con IA: solo la lista de operaciones](docs/screenshots/ai-panel.png)

*Ajuste local con IA: solo la lista de operaciones*

![Grafo de relaciones de la ontología](docs/screenshots/graph-view.png)

*Grafo de relaciones de la ontología*

![Instantáneas de versión](docs/screenshots/snapshots.png)

*Instantáneas de versión*

![Extensiones de proveedores](docs/screenshots/vendor-extensions.png)

*Extensiones de proveedores*

![Expresiones de indicadores y vista JSON](docs/screenshots/metrics-json.png)

*Expresiones de indicadores y vista JSON*

## Requisitos

```bash
pnpm install
```

## Instalación

```bash
pnpm install
```

## Configuración

Un configurador visual del estándar Open Semantic Interchange (OSI): un formulario a la izquierda configura el modelo semántico, y a la derecha se genera en tiempo real un archivo de especificación YAML / JSON conforme al JSON Schema oficial (v0.2.0.dev0). Sirve para definir una capa semántica unificada (conjuntos de datos, dimensiones, indicadores, relaciones y contexto de IA) para herramientas de BI y análisis con IA.

> La documentación completa está en la [Wiki](docs/wiki/Home.md): [Primeros pasos](docs/wiki/快速上手.md) · [Alineación con la especificación OSI](docs/wiki/OSI-规范对齐.md) · [Generación con IA y ajuste local](docs/wiki/AI-生成与局部调整.md) · [Guía de funciones](docs/wiki/功能指南.md)

## Stack tecnológico

- Marco: Next.js 16 (exportación estática) + React 19 + TypeScript
- IU: Tailwind CSS v4 + shadcn/ui
- Validación: Ajv (JSON Schema draft 2020-12) + lint semántico propio
- Análisis: yaml (importación de especificaciones YAML)
- Escritorio: Electron + electron-builder, construcción en matriz de tres plataformas con GitHub Actions

## Contribuir

Se aceptan incidencias y solicitudes de incorporación. Consulte [CONTRIBUTING.md](CONTRIBUTING.md). Si existe [SECURITY.md](SECURITY.md), informe los problemas de seguridad en privado según ese documento, y siga [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) al participar.

## Licencia

Este repositorio no incluye un archivo LICENSE, por lo que la licencia no está especificada.
