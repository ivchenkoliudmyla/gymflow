import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { UsersPage } from '../Pages/UsersPage/UsersPage';
import { UserFormPage } from '../Pages/UserFormPage/UserFormPage';
import { ROUTES } from './types';

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to={ROUTES.users} replace />} />
        <Route path={ROUTES.users} element={<UsersPage />} />
        <Route path={ROUTES.userNew} element={<UserFormPage />} />
        <Route path="/users/:id/edit" element={<UserFormPage />} />
      </Routes>
    </BrowserRouter>
  );
}
