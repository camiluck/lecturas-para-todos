import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import BooksPage from './pages/BooksPage';
import HomePage from './pages/HomePage';
import NotFoundPage from './pages/NotFoundPage';
import UserDetailPage from './pages/UserDetailPage';
import UsersPage from './pages/UsersPage';

// Rutas de la aplicación (React Router). Sin login: se entra directo al inicio.
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="usuarios" element={<UsersPage />} />
        <Route path="usuarios/:id" element={<UserDetailPage />} />
        <Route path="libros" element={<BooksPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
