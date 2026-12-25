import { useEffect } from 'react'
import {
  Link,
  NavLink,
  Navigate,
  Outlet,
  ScrollRestoration,
  useParams,
} from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { DEFAULT_LOCALE, LOCALES, isLocale } from '../i18n/locales'
import { ARTIST_NAME } from '../lib/seo'
import LanguageSwitcher from '../components/LanguageSwitcher'
import SiteFooter from '../components/SiteFooter'
import { useScrolled } from '../hooks/useScrolled'

export default function LangLayout() {
  const { lang } = useParams()
  const { t, i18n } = useTranslation()
  const scrolled = useScrolled()

  useEffect(() => {
    if (isLocale(lang)) {
      void i18n.changeLanguage(lang)
      document.documentElement.lang = LOCALES[lang].htmlLang
    }
  }, [lang, i18n])

  if (!isLocale(lang)) {
    return <Navigate to={`/${DEFAULT_LOCALE}`} replace />
  }

  return (
    <div className="app">
      {/* Reset scroll to the top on forward navigations (so a detail page opens
          at its hero, not wherever you were in the list) and restore it on Back
          — which also lands the cover morph back on the tile you came from. */}
      <ScrollRestoration />
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <Link to={`/${lang}`} className="brand">
          {ARTIST_NAME}
        </Link>
        <nav className="site-nav" aria-label={t('nav.label')}>
          <NavLink
            to={`/${lang}`}
            end
            className={({ isActive }) =>
              `site-nav__link site-nav__link--home ${isActive ? 'is-active' : ''}`
            }
          >
            {t('nav.home')}
          </NavLink>
          <NavLink
            to={`/${lang}/releases`}
            className={({ isActive }) =>
              isActive ? 'site-nav__link is-active' : 'site-nav__link'
            }
          >
            {t('nav.releases')}
          </NavLink>
          <NavLink
            to={`/${lang}/bio`}
            className={({ isActive }) =>
              isActive ? 'site-nav__link is-active' : 'site-nav__link'
            }
          >
            {t('nav.bio')}
          </NavLink>
          <NavLink
            to={`/${lang}/garden`}
            className={({ isActive }) =>
              isActive ? 'site-nav__link is-active' : 'site-nav__link'
            }
          >
            {t('nav.garden')}
          </NavLink>
          {/* Full screen, outside this layout, so it's never the active one. */}
          <Link to={`/${lang}/portones`} className="site-nav__link">
            {t('nav.portones')}
          </Link>
        </nav>
        <LanguageSwitcher />
      </header>
      <Outlet />
      <SiteFooter />
    </div>
  )
}
