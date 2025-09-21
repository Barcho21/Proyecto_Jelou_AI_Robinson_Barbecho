# Proyecto_Jelou_AI_Robinson_Barbecho

Este proyecto es una suite completa de **pruebas automatizadas** para el sitio [saucedemo.com](https://www.saucedemo.com) utilizando **Playwright** con **JavaScript**.  
Fue desarrollado como parte del portafolio QA de **Robinson Barbecho** bajo la iniciativa **Jelou AI**.

---

##  Características principales
- **Page Object Model (POM):** estructura modular para fácil mantenimiento.
- **Usuarios parametrizados:** standard_user, locked_out_user, problem_user, performance_glitch_user, error_user, visual_user.
- **Pruebas funcionales:** login, inventario, carrito, checkout.
- **Pruebas de diseño/UX:** elementos visuales, responsive básico, errores intencionales.
- **Pruebas no funcionales:** tiempos de carga, validaciones de seguridad básica.
- **Pruebas API (smoke):** validación de endpoints y cabeceras.

---

## Estructura del proyecto
```
Proyecto_Jelou_AI_Robinson_Barbecho/
├── pages/           # Page Objects de las distintas páginas
├── tests/           # Casos de prueba organizados por módulo
├── helpers/         # Utilidades y configuraciones extra
├── playwright.config.js
├── package.json
└── README.md
```

---

## Requisitos previos
1. Tener instalado **Node.js 20+**  
   Verifica con:
   ```bash
   node -v
   npm -v
   ```

2. Instalar las dependencias y navegadores de Playwright:
   ```bash
   npm install
   npx playwright install
   ```

---

## Cómo ejecutar los tests

### Ejecutar todos los tests en modo headless
```bash
npx playwright test
```

### Ejecutar con interfaz gráfica (UI Mode)
```bash
npx playwright test --ui
```

### Ejecutar un test específico
```bash
npx playwright test tests/login.spec.js
```

### Generar reporte HTML
```bash
npx playwright show-report
```

---

## Guía para IntelliJ IDEA / VS Code

### IntelliJ IDEA
1. Abra IntelliJ IDEA.
2. Instale el plugin **Node.js** (si no lo tienes ya).
3. Abra la carpeta del proyecto `Proyecto_Jelou_AI_Robinson_Barbecho`.
4. Abra la pestaña **npm** → ejecuta `test` o `test --ui`.
5. Opcional: configure una **Run Configuration** para `npx playwright test`.  

### Visual Studio Code
1. Abra VS Code.
2. Instale la extensión **Playwright Test for VSCode** (opcional).
3. Abra la carpeta del proyecto.
4. Use el terminal integrado para correr `npx playwright test`.
5. Con la extensión, puede correr/depurar tests directamente desde el editor.

---

##  Créditos
Proyecto generado para prácticas de QA automatizado.  
Autor: **Robinson Barbecho**  
Framework: [Playwright](https://playwright.dev/)  
