# Guion para el video en Kaltura (≈ 10–12 minutos)

Antes de grabar:
- Ten abiertas dos terminales en la carpeta del proyecto, VS Code y Chrome.
- En Chrome abre DevTools (F12) en la pestaña **Console**. Ahí MSW muestra cada petición REST y GraphQL con su respuesta, y eso prueba la comunicación entre frontend y backend.
- Ejecuta `npm install` antes, para no esperar durante la grabación.

---

## 1. Presentación (30 s) · pauta criterio 7
"Hola, soy ___. Les presento *Lecturas para Todos*, un sistema para consultar los préstamos de una biblioteca. Está hecho con React, Tailwind, React Router, Redux Toolkit y un backend mock con MSW que responde por REST y GraphQL. Además tiene pruebas con Jest, React Testing Library y Cypress."

## 2. Estructura del proyecto (1 min) · criterio 6
En VS Code, muestra las carpetas `api/`, `store/`, `mocks/`, `components/`, `pages/` y `cypress/`. Explica en una frase qué hace cada una (puedes apoyarte en la tabla del README).

## 3. Navegación y estado (1,5 min) · criterio 1
- `App.jsx`: las rutas con React Router. No hay login, se entra directo a `/`. También está la ruta `*` para el 404.
- `main.jsx`: el `Provider` de Redux y el `BrowserRouter`. Explica que antes de montar la app se arranca el worker de MSW.
- `store/index.js` y un slice, por ejemplo `booksSlice.js`. Muestra el `createAsyncThunk` y los estados `loading`, `succeeded` y `failed`.

## 4. Backend mock y comunicación (2 min) · criterio 3
- `mocks/handlers.js`: los `http.get('/api/users')` son REST y los `graphql.query('BooksByGenre')` son GraphQL.
- `mocks/db.js`: muestra `getBooksByGenre`, que **limita a 10 libros**, y el cálculo de copias prestadas y disponibles.
- `api/restClient.js` (GET) y `api/graphqlClient.js` (POST con `query` y `variables`).

## 5. Demo en vivo (3 min) · criterios 2 y 6
Ejecuta `npm run dev` y abre `http://localhost:5173`.
1. **Inicio**: el resumen viene de REST. Muéstralo en la consola (`GET /api/stats`).
2. **Usuarios y préstamos**: cada usuario aparece con título, autor, ISBN, fechas y estado del préstamo. Busca "Rayuela" y después "Camila". Muestra a Vicente Fuentes, que no tiene préstamos.
3. Haz clic en **Ver detalle** de Matías González para mostrar la ruta `/usuarios/2`.
4. **Libros por género**: en la consola se ven las consultas GraphQL `Genres` y `BooksByGenre`. Novela muestra "10 de 12", que es el máximo de 10. Muestra las copias prestadas y disponibles y quién tiene "Cien años de soledad".
5. Cambia a Poesía y a Fantasía, y muestra cómo cambia la URL a `?genero=`.
6. Haz clic en un usuario dentro de una tarjeta de libro para llegar a su detalle.
7. Achica la ventana o usa el modo responsive de DevTools para mostrar la **vista móvil** con Tailwind.

## 6. Pruebas unitarias (1,5 min) · criterio 4
- Muestra un test, por ejemplo `pages/pages.test.jsx`, y explica que MSW también responde dentro de Jest.
- Ejecuta `npm run test:coverage` y muestra **57 tests OK y 100% de líneas** (se pide más de 70%).

## 7. Pruebas E2E (1,5 min) · criterio 5
- Muestra `cypress/e2e/libros.cy.js`.
- Ejecuta `npm run e2e`, o `npm run dev:coverage` en una terminal y `npm run cy:open` en otra para que se vea el navegador de Cypress.
- Ejecuta `npm run e2e:report` y muestra la cobertura (se pide más de 50%).

## 8. GitHub y cierre (30 s) · criterio 8
Muestra el repositorio público y el README con las instrucciones, la arquitectura y las capturas. Cierra con: "Muchas gracias".
