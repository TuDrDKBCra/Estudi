# Estudi / MediStudy 🩺

> Asistente clínico interactivo, dosificación pediátrica y adulta segura, escalas médicas validadas y plataforma de estudio médico continuo (PWA Local-First).

[![CI - Lint, Test & Build](https://github.com/TuDrDKBCra/Estudi/actions/workflows/ci.yml/badge.svg)](https://github.com/TuDrDKBCra/Estudi/actions/workflows/ci.yml)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-blue.svg)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18.3-61dafb.svg)](https://react.dev/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4-38bdf8.svg)](https://tailwindcss.com/)
[![Vitest](https://img.shields.io/badge/Vitest-Tested-green.svg)](https://vitest.dev/)

---

## 🌟 Características Principales

- **Dosificación Pediátrica y Adulta Segura:**
  - Estimación de peso automática mediante fórmulas estándar (Nelson / APLS) con distintivo de transparencia si no se cuenta con peso medido.
  - **Regla de Oro (Adult Cap):** La dosis pediátrica calculada jamás sobrepasa la dosis máxima para adultos recomendada.
  - Alertas visuales críticas de contraindicaciones por franja etaria (ej. Ceftriaxona en neonatos, Fluoroquinolonas en niños, etc.).
  - Conversión a mililitros ($ml$ por toma) y empaque práctico sugerido.
- **Calculadoras y Escalas Clínicas:**
  - Superficie corporal (Mosteller y Haycock), Índice de Masa Corporal (IMC).
  - Curvas de Percentiles OMS (Peso, Talla, IMC para la edad).
  - Líquidos de mantenimiento basal (Holliday-Segar) y Tasa de Infusión de Glucosa (TIG / GIR).
  - Filtración Glomerular Bedside Schwartz y ajuste renal.
- **Plataforma de Estudio y Repaso Clínico:**
  - Mini-casos clínicos interactivos.
  - Flashcards y Repaso Espaciado (SRS).
  - Perlas clínicas y algoritmos de diagnóstico diferencial.
- **Arquitectura Local-First & PWA:**
  - Funciona 100% offline tras la primera carga mediante Service Worker.
  - Persistencia de datos y notas del profesional en el navegador (`localStorage` / `IndexedDB`).
  - Modo Oscuro nativo ergonómico.

---

## 🚀 Inicio Rápido

### Requisitos

- Node.js 20+ o 22+
- npm 10+

### Instalación

```bash
# Clonar el repositorio
git clone https://github.com/TuDrDKBCra/Estudi.git
cd Estudi

# Instalar dependencias
npm install
```

### Scripts Disponibles

```bash
# Servidor de desarrollo con recarga rápida
npm run dev

# Verificación de tipos TypeScript
npm run typecheck

# Suite de pruebas clínicas automatizadas (Vitest)
npm test

# Linter (ESLint 9)
npm run lint
npm run lint:fix

# Formateador de código (Prettier)
npm run format
npm run format:check

# Compilar paquete de producción
npm run build
```

---

## 🧪 Pruebas Clínicas

La plataforma incluye una suite completa de pruebas unitarias en `test/medicalCalculations.test.ts` que validan rigurosamente:

1. Estimación pediátrica de peso por edad (Nelson/APLS).
2. Cálculo de SC (Mosteller y Haycock) e IMC.
3. Techo máximo de adulto (_Adult Cap_) en pacientes pediátricos con sobrepeso u obesidad.
4. Contraindicaciones absolutas por edad.
5. Algoritmos de líquidos basales y TIG.
6. Cálculo de aclaramiento de creatinina (Schwartz).

Ejecuta las pruebas en cualquier momento con:

```bash
npm test
```

---

## 📱 Despliegue y Acceso Móvil

- **Windows:** Ejecuta `start.bat` para iniciar el servidor local en el puerto `3005`, o `start_online.bat` para generar un túnel seguro con Cloudflare y abrirlo en tu móvil.
- **PWA:** Puede ser añadida a la pantalla de inicio en Android e iOS como una aplicación nativa.
