import { Navigate } from 'react-router-dom'
import { pickLocale } from '../i18n/locales'

/**
 * An address without a language ("/", "/portones"): detect the visitor's
 * preferred one and redirect to the matching "/:lang". Falls back to
 * DEFAULT_LOCALE (English) when undetectable.
 */
export default function RootRedirect({ path = '' }: { path?: string }) {
  const preferences =
    typeof navigator !== 'undefined'
      ? (navigator.languages ?? [navigator.language])
      : []
  return <Navigate to={`/${pickLocale(preferences)}${path}`} replace />
}
