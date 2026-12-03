// Importerer styled-components til styling
import styled from 'styled-components';
// Importerer Outlet fra react-router-dom til nested routes
import { Outlet } from 'react-router-dom';
// Importerer navigations-komponent
import { Nav } from './Nav';
// Importerer footer-komponent
import { Footer } from './Footer';
// Importerer cookie banner-komponent
import { CookieBanner } from '../common/CookieBanner';
// Importerer oversættelses-hook
import { useT } from '../../hooks/useT';

// Styled main-element til indholdsområdet
const Main = styled.main`
  flex: 1;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: ${({ theme }) => theme.spacing(6)};
  padding-bottom: ${({ theme }) => theme.spacing(16)};
`;

// Layout-komponent der omslutter alle sider med header, main og footer
export function Layout() {
  const t = useT();
  return (
    <>
      {/* Skip-link til tilgængelighed - springer direkte til hovedindhold */}
      <a href="#indhold" className="skip-link">
        {t('skip_to_content')}
      </a>
      {/* Navigation header */}
      <Nav />
      {/* Hovedindholdsområde med Outlet til nested routes */}
      <Main id="indhold">
        <Outlet />
      </Main>
      {/* Footer */}
      <Footer />
      {/* Cookie consent banner */}
      <CookieBanner />
    </>
  );
}
