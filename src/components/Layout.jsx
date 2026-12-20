import { NavLink, Outlet } from 'react-router-dom';

const links = [
  { to: '/', label: 'Inicio', end: true },
  { to: '/usuarios', label: 'Usuarios y préstamos' },
  { to: '/libros', label: 'Libros por género' },
];

const linkClass = ({ isActive }) =>
  `rounded-full px-4 py-2 text-sm font-medium transition-colors ${
    isActive ? 'bg-amber-400 text-emerald-950' : 'text-emerald-50 hover:bg-emerald-700'
  }`;

export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="bg-emerald-800 shadow">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
          <NavLink to="/" className="flex items-center gap-2 text-white">
            <span aria-hidden="true" className="text-3xl">📚</span>
            <span className="font-serif text-xl font-bold sm:text-2xl">Lecturas para Todos</span>
          </NavLink>
          <nav aria-label="Navegación principal" className="flex flex-wrap gap-1">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.end} className={linkClass}>
                {l.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
        <Outlet />
      </main>

      <footer className="border-t border-stone-200 bg-white py-4 text-center text-sm text-stone-500">
        Biblioteca Lecturas para Todos · Sistema de consulta de préstamos
      </footer>
    </div>
  );
}
