import { Link } from 'react-router-dom'
import { LOCALES, LOCALE_CODES, type LocaleCode } from '../i18n/locales'
import { useCopy } from './copy'
import { useMenu } from './useMenu'

const Code = ({ code }: { code: LocaleCode }) => (
  <span className="p-lang__code">{code.toUpperCase()}</span>
)

/**
 * The language, by the clock and in two letters, where computers used to have
 * it. The desktop stays as it is: windows, user and game; only the words change.
 */
export default function LanguageMenu({ lang }: { lang: LocaleCode }) {
  const { ui } = useCopy()
  const { open, setOpen, buttonRef, menuRef, onKeyDown } = useMenu()
  return (
    <>
      <button
        type="button"
        ref={buttonRef}
        className="p-lang"
        aria-label={`${ui.language}: ${LOCALES[lang].label} (${lang.toUpperCase()})`}
        aria-expanded={open}
        aria-controls={open ? 'portones-languages' : undefined}
        onClick={() => setOpen(!open)}
      >
        <Code code={lang} />
      </button>
      {open && (
        <div
          className="p-menu p-menu--lang"
          id="portones-languages"
          ref={menuRef}
          onKeyDown={onKeyDown}
        >
          <ul aria-label={ui.language}>
            {LOCALE_CODES.map((code) => {
              const { htmlLang, label } = LOCALES[code]
              return (
                <li key={code}>
                  {/* Replaces the address: "back" still leaves the cortijo. */}
                  <Link
                    to={`/${code}/portones`}
                    replace
                    hrefLang={htmlLang}
                    aria-current={code === lang ? 'true' : undefined}
                    onClick={() => {
                      setOpen(false)
                      buttonRef.current?.focus()
                    }}
                  >
                    <Code code={code} />
                    <span lang={htmlLang}>{label}</span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      )}
    </>
  )
}
