# Guía de Uso

## Instalación

1. Clonar el repositorio
2. Configurar hooks: `git config core.hooksPath .githooks`

## Uso del TaskManager

```javascript
const TaskManager = require('./src/app');

const manager = new TaskManager();
manager.addTask('Aprender Git Hooks', 'high');
manager.addTask('Configurar CI/CD', 'medium');

console.log(manager.getStats());
```

## Hooks Configurados

### pre-commit
Valida que no haya TODOs ni FIXMEs en el código antes de hacer commit.

## GitHub Actions

El workflow de CI se ejecuta en cada push y pull request:
- Ejecuta los tests
- Verifica el código
