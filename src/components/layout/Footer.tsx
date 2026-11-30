import styled from 'styled-components'
import { Link } from 'react-router-dom'
import { useT } from '../../hooks/useT'

const CURRENT_YEAR = new Date().getFullYear()

const FooterEl = styled.footer`
  margin-top: auto;
  padding: ${({ theme }) => theme.spacing(6)};
  background: ${({ theme }) => theme.colors.surface};
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  color: ${({ theme }) => theme.colors.textMuted};
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing(4)};
  align-items: center;
  justify-content: space-between;
  font-size: 0.875rem;
`

export function Footer() {
  const t = useT()
  return (
    <FooterEl>
      <span>{t('footer_copyright', { year: CURRENT_YEAR })}</span>
      <nav>
        <Link to="/privatliv">{t('footer_privacy')}</Link>
      </nav>
    </FooterEl>
  )
}
