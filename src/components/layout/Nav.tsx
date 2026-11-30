import styled from 'styled-components'
import { NavLink } from 'react-router-dom'
import { useTheme } from '../../hooks/useTheme'
import { useSettings } from '../../hooks/useSettings'
import { useT } from '../../hooks/useT'
import type { ThemeMode } from '../../styles/theme'
import type { Lang } from '../../types/content'
import type { TranslationKey } from '../../locales/da'

const Header = styled.header`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing(4)};
  padding: ${({ theme }) => theme.spacing(4)} ${({ theme }) => theme.spacing(6)};
  background: ${({ theme }) => theme.colors.surface};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
`

const Brand = styled(NavLink)`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 1.5rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
`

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
`

const Controls = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing(3)};
`

const ToggleGroup = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing(1)};
`

const ToggleButton = styled.button<{ $active: boolean }>`
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme, $active }) => ($active ? theme.colors.primary : 'transparent')};
  color: ${({ theme, $active }) => ($active ? theme.colors.primaryText : theme.colors.text)};
  border-radius: ${({ theme }) => theme.radii.sm};
  padding: ${({ theme }) => theme.spacing(1)} ${({ theme }) => theme.spacing(2)};
  cursor: pointer;
  font-size: 0.8rem;
`

const themeOptions: { mode: ThemeMode; key: TranslationKey }[] = [
  { mode: 'retro', key: 'theme_retro' },
  { mode: 'light', key: 'theme_light' },
  { mode: 'dark', key: 'theme_dark' },
]

const languageOptions: { lang: Lang; label: string }[] = [
  { lang: 'da', label: 'DA' },
  { lang: 'en', label: 'EN' },
]

const navItems: { to: string; key: TranslationKey }[] = [
  { to: '/tidslinje', key: 'nav_timeline' },
  { to: '/kort', key: 'nav_map' },
  { to: '/soeg', key: 'nav_search' },
  { to: '/sammenlign', key: 'nav_compare' },
  { to: '/quiz', key: 'nav_quiz' },
  { to: '/samlinger', key: 'nav_collections' },
  { to: '/favoritter', key: 'nav_favorites' },
  { to: '/login', key: 'nav_login' },
]

export function Nav() {
  const { mode, setMode } = useTheme()
  const { lang, setLang } = useSettings()
  const t = useT()

  return (
    <Header>
      <Brand to="/">Tidsrejsen</Brand>

      <nav aria-label={t('nav_label')}>
        <Links>
          {navItems.map((item) => (
            <li key={item.to}>
              <NavLink to={item.to}>{t(item.key)}</NavLink>
            </li>
          ))}
        </Links>
      </nav>

      <Controls>
        <ToggleGroup role="group" aria-label={t('theme_label')}>
          {themeOptions.map((option) => (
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
        <ToggleGroup role="group" aria-label={t('lang_label')}>
          {languageOptions.map((option) => (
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
  )
}
