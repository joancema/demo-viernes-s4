# Demo Viernes S4

Repositorio de demostración para la Semana 4 del módulo MDW101 - Control de Versiones.

## Contenido

Este repositorio demuestra:
- **GitLens**: Visualización de historial en VS Code
- **Git Hooks**: Automatización local con pre-commit
- **GitHub Actions**: CI/CD en la nube

## Estructura

```
demo-viernes-s4/
├── src/
│   ├── app.js          # Aplicación principal
│   ├── utils.js        # Utilidades
│   └── config.js       # Configuración
├── tests/
│   └── app.test.js     # Tests
├── .github/
│   └── workflows/
│       └── ci.yml      # Workflow de CI
├── .githooks/
│   └── pre-commit      # Hook de validación
└── docs/
    └── guia.md         # Documentación
```

## Configurar Hooks

```bash
git config core.hooksPath .githooks
```

## Autor

John Cevallos - MDW101 ESPAM MFL
