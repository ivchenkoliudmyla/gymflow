import { UsersProvider } from './Store/UsersContext';
import { AppRouter } from './Router/AppRouter';

export default function App() {
  return (
    <UsersProvider>
      <AppRouter />
    </UsersProvider>
  );
}
