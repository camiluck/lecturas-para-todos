# 📚 Lecturas para Todos — Sistema de consulta de préstamos

Proyecto de la **Evaluación Final Transversal** de *Desarrollo Frontend II (PFY2202)*.

Es una aplicación web para la biblioteca "Lecturas para Todos" que permite:

1. **Ver los usuarios y los libros que tienen en préstamo**: nombre del usuario, título, autor, ISBN, fecha de préstamo, fecha de devolución y estado (prestado, atrasado o devuelto).
2. **Filtrar los libros por género literario**, con un **máximo de 10 libros por género**. Cada libro indica sus copias prestadas y disponibles, sus detalles (título, autor, ISBN) y qué usuarios tienen las copias prestadas en este momento.

La app no tiene login: se entra directo a la página principal. Solo muestra información, sin crear, editar ni eliminar datos.

---

## 🧰 Tecnologías

| Área | Tecnología |
|------|------------|
| Interfaz | HTML, JavaScript, CSS, **React 19**, **Tailwind CSS 4** |
| Navegación | **React Router 7** |
| Estado global | **Redux Toolkit** + React Redux |
| Backend mock | **MSW (Mock Service Worker)** que responde por **REST** y por **GraphQL** |
| Pruebas unitarias | **Jest** + **React Testing Library** |
| Pruebas end-to-end | **Cypress** + `@cypress/code-coverage` |
| Empaquetado | Vite |

---

## ▶️ Cómo ejecutar el proyecto

Requisitos: **Node.js 20 o superior** y npm.

```bash
# 1. Instalar dependencias (la primera vez también descarga Cypress)
npm install

# 2. Levantar la aplicación en modo desarrollo
npm run dev
# Abrir http://localhost:5173
```

El backend mock arranca solo junto con la app: no hay que levantar ningún servidor aparte.

### Todos los scripts

| Comando | Qué hace |
|---------|----------|
| `npm run dev` | Levanta la app en `http://localhost:5173` |
| `npm run build` | Genera la versión de producción en `dist/` |
| `npm run preview` | Sirve la versión de producción en `http://localhost:4173` |
| `npm test` | Ejecuta las pruebas unitarias (Jest + RTL) |
| `npm run test:coverage` | Pruebas unitarias con reporte de cobertura (`coverage/`) |
| `npm run cy:open` | Abre Cypress en modo interactivo (antes, ejecutar `npm run dev:coverage` en otra terminal) |
| `npm run e2e` | Levanta la app instrumentada y ejecuta **todas** las pruebas Cypress |
| `npm run e2e:report` | Muestra el resumen de cobertura E2E (`coverage-e2e/`) |

---

## 🏗️ Arquitectura

```
Navegador
 ├─ React + Tailwind (páginas y componentes)
 ├─ React Router  →  /, /usuarios, /usuarios/:id, /libros?genero=..., 404
 ├─ Redux Toolkit →  slices: stats, users, books (thunks asíncronos)
 │     ├─ restClient.js     → fetch GET /api/...
 │     └─ graphqlClient.js  → fetch POST /graphql  { query, variables }
 └─ MSW (Service Worker)  ← intercepta las peticiones y responde como un servidor
       ├─ handlers REST     (http.get)
       ├─ handlers GraphQL  (graphql.query)
       └─ db.js + data.js   (datos y consultas de la biblioteca)
```

**¿Por qué MSW?** El caso pide un backend de tipo *mock*. MSW intercepta las peticiones reales que hace el navegador con `fetch` y las responde con datos de prueba. Así, el frontend se comunica igual que con un servidor real, por REST y por GraphQL. En las pruebas con Jest se usa el mismo backend mock (`msw/node`).

### Endpoints REST

| Método | Ruta | Respuesta |
|--------|------|-----------|
| GET | `/api/stats` | Resumen: títulos, copias totales, prestadas, disponibles, usuarios y géneros |
| GET | `/api/users` | Usuarios con su lista de préstamos (libro: título, autor, ISBN; fechas y estado) |
| GET | `/api/users/:id` | Detalle de un usuario (responde 404 si no existe) |

### Consultas GraphQL (`POST /graphql`)

```graphql
query Genres {
  genres { id name totalBooks }
}

query BooksByGenre($genre: String!, $limit: Int) {
  booksByGenre(genre: $genre, limit: $limit) {
    total
    genre { id name }
    books {
      isbn title author
      totalCopies borrowedCopies availableCopies
      borrowers { userId name loanDate dueDate }
    }
  }
}

query Book($isbn: String!) {
  book(isbn: $isbn) { title author borrowedCopies availableCopies }
}
```

`BooksByGenre` nunca devuelve más de 10 libros, aunque se pida un `limit` mayor. Si el género no existe, responde con un error GraphQL.

### Qué tecnología usa cada pantalla

| Pantalla | Ruta | Datos |
|----------|------|-------|
| Inicio | `/` | REST `/api/stats` |
| Usuarios y préstamos | `/usuarios` | REST `/api/users` (con búsqueda por nombre o título, guardada en Redux) |
| Detalle de usuario | `/usuarios/:id` | REST `/api/users/:id` |
| Libros por género | `/libros?genero=novela` | GraphQL `Genres` + `BooksByGenre` |

---

## 📁 Estructura del proyecto

```
├── public/mockServiceWorker.js   # Service worker de MSW (generado con `npx msw init public`)
├── src/
│   ├── main.jsx                  # Arranca MSW y monta la app (Provider + BrowserRouter)
│   ├── App.jsx                   # Rutas (React Router)
│   ├── index.css                 # Tailwind CSS
│   ├── api/
│   │   ├── restClient.js         # Cliente REST
│   │   ├── graphqlClient.js      # Cliente GraphQL y queries
│   │   └── http.js
│   ├── store/
│   │   ├── index.js              # configureStore / setupStore
│   │   ├── statsSlice.js
│   │   ├── usersSlice.js         # usuarios + búsqueda + selector filtrado
│   │   └── booksSlice.js         # géneros + libros por género
│   ├── mocks/
│   │   ├── data.js               # "Base de datos": géneros, libros, usuarios, préstamos
│   │   ├── db.js                 # Consultas (copias prestadas/disponibles, máx. 10, etc.)
│   │   ├── handlers.js           # Endpoints REST y resolvers GraphQL
│   │   ├── browser.js            # MSW en el navegador
│   │   └── server.js             # MSW en Jest
│   ├── components/               # Layout, BookCard, LoanTable, GenreFilter, StatCard...
│   ├── pages/                    # HomePage, UsersPage, UserDetailPage, BooksPage, NotFoundPage
│   ├── utils/format.js           # Formato de fechas y estado del préstamo
│   └── **/*.test.js(x)           # Pruebas unitarias
├── cypress/
│   ├── e2e/                      # navegacion, inicio, usuarios, libros (.cy.js)
│   └── support/e2e.js
├── docs/capturas/                # Capturas de la app funcionando
├── jest.config.cjs · babel.config.cjs · cypress.config.js · .nycrc.json · vite.config.js
```

---

## ✅ Pruebas

### Unitarias: Jest + React Testing Library

```bash
npm run test:coverage
```

Hay **57 pruebas en 6 archivos**. Cubren las funciones de utilidad, las consultas del backend mock, los clientes REST y GraphQL (incluidos los errores 404 y 500 y los errores GraphQL), los slices de Redux, cada componente y cada página renderizada con Router, Redux y MSW.

Cobertura obtenida (el mínimo exigido es 70%, configurado como umbral en `jest.config.cjs`):

| Statements | Branches | Functions | Lines |
|-----------:|---------:|----------:|------:|
| 100 % | 98,13 % | 100 % | 100 % |

### End-to-end: Cypress

```bash
npm run e2e          # ejecuta todas las pruebas y guarda la cobertura
npm run e2e:report   # muestra el resumen
```

Hay **4 archivos de pruebas** que recorren la app como lo haría un usuario. Revisan la navegación sin login, la página 404, el resumen del inicio, el listado de usuarios con sus préstamos y la búsqueda. También prueban el detalle de un usuario, el filtro por género con máximo 10 libros, las copias prestadas y disponibles, quién tiene cada libro, el género en la URL y los errores.

La cobertura E2E se mide instrumentando el código con `vite-plugin-istanbul` y se reúne con `@cypress/code-coverage`. Con estos flujos supera el 90% de líneas (el mínimo exigido es 50%).

---

## 🖼️ Capturas

| Inicio | Usuarios y préstamos |
|---|---|
| ![Inicio](docs/capturas/01-inicio.png) | ![Usuarios](docs/capturas/02-usuarios.png) |

| Libros por género | Vista móvil |
|---|---|
| ![Libros](docs/capturas/04-libros-por-genero.png) | ![Móvil](docs/capturas/05-vista-movil.png) |

---

## 📝 Notas

- Los ISBN son ficticios, pero tienen un dígito verificador válido.
- El estado **Atrasado** se calcula comparando la fecha de devolución con la fecha actual.
- El usuario *Vicente Fuentes* no tiene préstamos, para mostrar el estado vacío.
- El género *Novela* tiene 12 libros, para demostrar el límite de 10 por género.
