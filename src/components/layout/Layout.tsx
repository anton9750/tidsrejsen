import styled from 'styled-components'
import { Outlet } from 'react-router-dom'
import { Nav } from './Nav'
import { Footer } from './Footer'
import { CookieBanner } from '../common/CookieBanner'
import { useT } from '../../hooks/useT'

const Main = styled.main`
  flex: 1;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: ${({ theme }) => theme.spacing(6)};
  padding-bottom: ${({ theme }) => theme.spacing(16)};
`

export function Layout() {
  const t = useT()
  return (
    <>
      <a href="#indhold" className="skip-link">
        {t('skip_to_content')}
      </a>
      <Nav />
      <Main id="indhold">
        <Outlet />
      </Main>
      <Footer />
      <CookieBanner />
    </>
  )
}
