import { useTranslation } from 'react-i18next'

interface ListenLinkProps {
  /** The release's all-platforms smart link (Ditto). */
  href: string
  /** The release is still upcoming: the link is a pre-save page. */
  presave?: boolean
}

/**
 * A call-to-action link to the release on every platform, via its Ditto smart
 * link — "pre-save" while the release is upcoming. Opens in a new tab, with the
 * new-tab hint folded into the accessible name (same pattern as the footer
 * social links).
 */
export default function ListenLink({ href, presave }: ListenLinkProps) {
  const { t } = useTranslation()
  const label = t(presave ? 'releases.presaveAll' : 'releases.listenAll')
  return (
    <a
      className="platforms-link"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label} ${t('footer.newTab')}`}
    >
      {label}
    </a>
  )
}
