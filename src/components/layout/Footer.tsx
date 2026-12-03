// Importerer styled-components til styling
import styled from 'styled-components';
// Importerer Link til navigation
import { Link } from 'react-router-dom';
// Importerer oversættelses-hook
import { useT } from '../../hooks/useT';

// Aktuelt år til copyright
const CURRENT_YEAR = new Date().getFullYear();

// Styled footer-komponent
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
`;

// Footer-komponent med copyright og privatlivspolitik link
export function Footer() {
  const t = useT();
  return (
    <FooterEl>
      {/* Copyright med årstal */}
      <span>{t('footer_copyright', { year: CURRENT_YEAR })}</span>
      {/* Link til privatlivspolitik */}
      <nav>
        <Link to="/privatliv">{t('footer_privacy')}</Link>
      </nav>
    </FooterEl>
  );
}
