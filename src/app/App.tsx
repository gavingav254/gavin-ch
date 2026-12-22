import { PreferencesProvider } from '@/features/theme/PreferencesContext';
import { AppRoutes } from '@/app/routes';

export function App() {
  return (
    <PreferencesProvider>
      <AppRoutes />
    </PreferencesProvider>
  );
}
