# Fitness: seguimiento de entrenamientos

Antonio Muñoz
----
**Asignatura:** Desarrollo Frontend II (PFY2202)
**Evaluación:** Experiencia 3, Semana 8 (sumativa): "Desarrollando componentes frontend con calidad en el código"

Aplicación para registrar y seguir planes de ejercicio, hecha con **React 18, Vite, React Router v6 y Apollo Client**. La persona explora los entrenamientos, revisa los ejercicios de cada uno, arma su plan y marca los entrenamientos que ya completó (el plan se guarda en el navegador).

## Enlaces

- **Repositorio:** https://github.com/AntonioMunozDuoc/fitness-antonio-munoz-pfy2202
- **Sitio publicado (GitHub Pages):** https://antoniomunozduoc.github.io/fitness-antonio-munoz-pfy2202/

## Backend mock (MSW)

El backend es un **Mock Service Worker** (`src/mocks/`). En el navegador responde con `setupWorker` y en Jest con `setupServer`, usando los mismos handlers.

| Tecnología | Endpoint | Uso |
| --- | --- | --- |
| REST | `GET /api/entrenamientos` | Lista los entrenamientos con título, duración, categoría (cardio, fuerza, flexibilidad, HIIT) y nivel (`pages/Entrenamientos.jsx`, hook `useFetch`). |
| GraphQL | `query DetalleEntrenamiento($id: ID!)` | Detalle de un entrenamiento: ejercicios, series, repeticiones y calorías (`pages/EntrenamientoDetalle.jsx`, `useQuery`). |

## Rutas

| Ruta | Página |
| --- | --- |
| `/` | Inicio |
| `/entrenamientos` | Listado con búsqueda por nombre y filtro por categoría |
| `/entrenamientos/:id` | Detalle con ejercicios, calorías totales y botón "Agregar a mi plan" |
| `/mi-plan` | Plan del usuario: marcar completados, quitar y resumen (minutos y calorías) |
| `*` | 404 |

## Cumplimiento de la pauta

| Criterio | Dónde se cumple |
| --- | --- |
| 1. Construcción y funcionamiento del frontend | App completa con REST (listado), GraphQL (detalle), React Router, estado con Context + `useState`/`useMemo` y diseño responsivo (`index.css`). |
| 2. Jest | `jest.config.cjs`, `jest.setup.js` y `babel.config.cjs`; 44 pruebas en `src/__tests__/`. |
| 3. React Testing Library | Pruebas de interacción y flujo de datos: escribir, filtrar, agregar al plan, completar y quitar (`Entrenamientos`, `EntrenamientoDetalle`, `MiPlan`, `App`). |
| 4. Cobertura de pruebas unitarias | 100% en Stmts, Funcs y Lines (mínimo pedido: 70%); ver tabla abajo. |
| 5. Cypress | `cypress.config.js` y `cypress/support/e2e.js`. |
| 6. Pruebas E2E | 5 pruebas en `cypress/e2e/fitness.cy.js` (mínimo pedido: 4). |
| Linting | ESLint con reglas propias en `eslint.config.js`; `npm run lint` sin errores ni advertencias. |

## Cómo ejecutar

```bash
npm install
npm run dev            # app en http://localhost:5173
npm run lint           # ESLint
npm test               # pruebas unitarias (Jest + RTL + MSW)
npm run test:coverage  # pruebas unitarias con reporte de cobertura
npm run build          # compilación
```

### Pruebas E2E con Cypress

Se necesitan **dos terminales**: la app corriendo y Cypress.

```bash
# Terminal 1
npm run dev

# Terminal 2
npm run cy:open        # modo interactivo: E2E Testing > Chrome > fitness.cy.js
npm run cy:run         # modo consola
```

| N° | Prueba E2E | Qué valida |
| --- | --- | --- |
| 1 | Inicio | Presentación visible y navegación al listado. |
| 2 | Listado (REST) | Carga de 8 entrenamientos, búsqueda por nombre y filtro por categoría. |
| 3 | Detalle (GraphQL) | Ejercicios, repeticiones y calorías totales de un entrenamiento. |
| 4 | Plan | Agregar al plan, marcar completado, resumen y quitar. |
| 5 | Errores | Entrenamiento inexistente (error de GraphQL) y ruta 404. |

## Pruebas unitarias y cobertura

Se usan **Jest** (con `jest-fixed-jsdom`) y **React Testing Library**; todas las llamadas REST y GraphQL se simulan con **MSW** (`src/mocks/server.js`). Se miden todos los archivos de `src/` excepto el punto de entrada (`main.jsx`), el worker del navegador (`mocks/browser.js`) y los utilitarios de prueba (`mocks/server.js`, `test-utils.jsx`).

| Archivo de prueba | Qué cubre |
| --- | --- |
| `utils.test.js` | Formatos de duración, calorías y categorías. |
| `useFetch.test.jsx` | Datos, 404, error 500, falla de red y cancelación al desmontar. |
| `Estado.test.jsx` | Carga, error y contenido. |
| `EntrenamientoCard.test.jsx` | Datos y enlace al detalle. |
| `PlanContext.test.jsx` | Agregar sin duplicados, completar, quitar, guardado en el navegador y valores dañados. |
| `Layout.test.jsx` | Menú, pie y contador del plan. |
| `Paginas.test.jsx` | Inicio y 404. |
| `Entrenamientos.test.jsx` | Carga REST, búsqueda, filtro, sin resultados y error del servidor. |
| `EntrenamientoDetalle.test.jsx` | Carga GraphQL, calorías, agregar al plan, entrenamiento inexistente y falla de conexión. |
| `MiPlan.test.jsx` | Plan vacío, resumen, completar, deshacer y quitar. |
| `App.test.jsx` | Flujo completo entre páginas y rutas inválidas. |

Resultado de `npm run test:coverage`: **11 suites, 44 pruebas, todas aprobadas**.

| % Stmts | % Branch | % Funcs | % Lines |
| --- | --- | --- | --- |
| 100 | 100 | 100 | 100 |

## Linting

`eslint.config.js` (ESLint 9, formato *flat config*) combina `@eslint/js`, `eslint-plugin-react` y `eslint-plugin-react-hooks`, y agrega reglas propias: `eqeqeq`, `no-var`, `prefer-const`, `no-console` (advertencia) y `no-unused-vars`. Las pruebas de Jest y Cypress tienen sus propios globals. `npm run lint:fix` corrige automáticamente lo que se pueda.

## Evidencia

### Cobertura de pruebas unitarias (Jest)

![Cobertura Jest](docs/cobertura.png)

### Pruebas E2E (Cypress)

![Pruebas E2E Cypress](docs/cypress.png)
