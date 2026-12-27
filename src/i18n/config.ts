import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import { DEFAULT_LOCALE, LOCALE_CODES } from './locales'
import es from './resources/es'
import ca from './resources/ca'
import gl from './resources/gl'
import eu from './resources/eu'
import en from './resources/en'
import ja from './resources/ja'

void i18n.use(initReactI18next).init({
  resources: {
    es: { translation: es },
    ca: { translation: ca },
    gl: { translation: gl },
    eu: { translation: eu },
    en: { translation: en },
    ja: { translation: ja },
  },
  lng: DEFAULT_LOCALE,
  fallbackLng: DEFAULT_LOCALE,
  supportedLngs: LOCALE_CODES,
  interpolation: { escapeValue: false },
})

export default i18n
