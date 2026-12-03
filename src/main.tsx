// Importerer React og nødvendige moduler
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
// Registrerer service worker for offline funktionalitet
import { registerSW } from 'virtual:pwa-register';
import App from './App.tsx';
// Importerer context providers
import { ThemeContextProvider } from './context/ThemeContext';
import { SettingsProvider } from './context/SettingsContext';
import { UserDataProvider } from './context/UserDataContext';
import { AuthProvider } from './context/AuthContext';
// Importerer globale styles
import { GlobalStyle } from './styles/GlobalStyle';
// Importerer Leaflet CSS til kort-visning
import 'leaflet/dist/leaflet.css';

// Installerer service worker, som cacher app-shell og nylige API-svar til offline brug
registerSW({ immediate: true });

// Opretter React-rod og renderer appen med alle providers
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* SettingsProvider: håndterer brugerindstillinger (sprog, tema, etc.) */}
    <SettingsProvider>
      {/* ThemeContextProvider: håndterer mørk/lys tema */}
      <ThemeContextProvider>
        {/* AuthProvider: håndterer brugerautentificering */}
        <AuthProvider>
          {/* UserDataProvider: håndterer brugerdata (favoritter, samlinger, historik) */}
          <UserDataProvider>
            {/* GlobalStyle: indlæser globale CSS-styles */}
            <GlobalStyle />
            {/* BrowserRouter: aktiverer client-side routing med basename fra env */}
            <BrowserRouter basename={import.meta.env.BASE_URL}>
              <App />
            </BrowserRouter>
          </UserDataProvider>
        </AuthProvider>
      </ThemeContextProvider>
    </SettingsProvider>
  </StrictMode>
);
