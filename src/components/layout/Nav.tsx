// Importerer styled-components til styling
import styled from 'styled-components';
// Importerer NavLink til active link styling
import { NavLink } from 'react-router-dom';
// Importerer hooks til tema, indstillinger og oversættelse
import { useTheme } from '../../hooks/useTheme';
import { useSettings } from '../../hooks/useSettings';
import { useT } from '../../hooks/useT';
// Importerer typer
import type { ThemeMode } from '../../styles/theme';
import type { Lang } from '../../types/content';
import type { TranslationKey } from '../../locales/da';

// Styled header-komponent
const Header = styled.header`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing(4)};
  padding: ${({ theme }) => theme.spacing(4)} ${({ theme }) => theme.spacing(6)};
  background: ${({ theme }) => theme.colors.surface};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
`;

// Styled brand/logo link
const Brand = styled(NavLink)`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 1.5rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
`;

// Styled navigation links liste
const Links = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing(4)};
  list-style: none;
  margin: 0;
  padding: 0;

  a {
    color: ${({ theme }) => theme.colors.textMuted};
    font-weight: 500;

    &.active {
      color: ${({ theme }) => theme.colors.primary};
    }
  }
`;

// Container til kontrol-knapper (tema og sprog)
const Controls = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing(3)};
`;

// Gruppe til toggle-knapper
const ToggleGroup = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing(1)};
`;

// Toggle-knap med active state styling
const ToggleButton = styled.button<{ $active: boolean }>`
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme, $active }) => ($active ? theme.colors.primary : 'transparent')};
  color: ${({ theme, $active }) => ($active ? theme.colors.primaryText : theme.colors.text)};
  border-radius: ${({ theme }) => theme.radii.sm};
  padding: ${({ theme }) => theme.spacing(1)} ${({ theme }) => theme.spacing(2)};
  cursor: pointer;
  font-size: 0.8rem;
`;

// Tema-valgmuligheder
const themeOptions: { mode: ThemeMode; key: TranslationKey }[] = [
  { mode: 'retro', key: 'theme_retro' },
  { mode: 'light', key: 'theme_light' },
  { mode: 'dark', key: 'theme_dark' },
];

// Sprog-valgmuligheder
const languageOptions: { lang: Lang; label: string }[] = [
  { lang: 'da', label: 'DA' },
  { lang: 'en', label: 'EN' },
];

// Navigation-punkter med rute og oversættelsesnøgle
const navItems: { to: string; key: TranslationKey }[] = [
  { to: '/tidslinje', key: 'nav_timeline' },
  { to: '/kort', key: 'nav_map' },
  { to: '/soeg', key: 'nav_search' },
  { to: '/sammenlign', key: 'nav_compare' },
  { to: '/quiz', key: 'nav_quiz' },
  { to: '/samlinger', key: 'nav_collections' },
  { to: '/favoritter', key: 'nav_favorites' },
  { to: '/login', key: 'nav_login' },
];

// Nav-komponent: header med logo, navigation, tema- og sprog-vælger
export function Nav() {
  const { mode, setMode } = useTheme();
  const { lang, setLang } = useSettings();
  const t = useT();

  return (
    <Header>
      {/* Logo/brand */}
      <Brand to="/">Tidsrejsen</Brand>

      {/* Hovednavigation */}
      <nav aria-label={t('nav_label')}>
        <Links>
          {navItems.map(item => (
            <li key={item.to}>
              <NavLink to={item.to}>{t(item.key)}</NavLink>
            </li>
          ))}
        </Links>
      </nav>

      {/* Kontrol-sektion: tema og sprog */}
      <Controls>
        {/* Tema-vælger */}
        <ToggleGroup role="group" aria-label={t('theme_label')}>
          {themeOptions.map(option => (
            <ToggleButton
              key={option.mode}
              type="button"
              $active={mode === option.mode}
              aria-pressed={mode === option.mode}
              onClick={() => setMode(option.mode)}
            >
              {t(option.key)}
            </ToggleButton>
          ))}
        </ToggleGroup>
        {/* Sprog-vælger */}
        <ToggleGroup role="group" aria-label={t('lang_label')}>
          {languageOptions.map(option => (
            <ToggleButton
              key={option.lang}
              type="button"
              lang={option.lang}
              $active={lang === option.lang}
              aria-pressed={lang === option.lang}
              onClick={() => setLang(option.lang)}
            >
              {option.label}
            </ToggleButton>
          ))}
        </ToggleGroup>
      </Controls>
    </Header>
  );
}
