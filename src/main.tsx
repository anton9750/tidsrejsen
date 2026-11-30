import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { registerSW } from 'virtual:pwa-register'
import App from './App.tsx'
import { ThemeContextProvider } from './context/ThemeContext'
import { SettingsProvider } from './context/SettingsContext'
import { UserDataProvider } from './context/UserDataContext'
import { AuthProvider } from './context/AuthContext'
import { GlobalStyle } from './styles/GlobalStyle'
import 'leaflet/dist/leaflet.css'

// Installs the service worker, which caches the app shell and recent API responses for offline use
registerSW({ immediate: true })

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <SettingsProvider>
      <ThemeContextProvider>
        <AuthProvider>
          <UserDataProvider>
            <GlobalStyle />
            <BrowserRouter basename={import.meta.env.BASE_URL}>
              <App />
            </BrowserRouter>
          </UserDataProvider>
        </AuthProvider>
      </ThemeContextProvider>
    </SettingsProvider>
  </StrictMode>,
)
