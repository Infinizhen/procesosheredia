import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import wallpaper from '../portones/wallpaper.png'

/**
 * The way into a release's toy, dressed as the thing itself: an old monitor that
 * switches itself on when the page loads, with its power button begging to be
 * pressed. It's one plain link; the rest is paint.
 */
export default function ToyLink({ to }: { to: string }) {
  const { t } = useTranslation()
  return (
    <Link className="toy" to={to}>
      <span className="toy__screen">
        <span
          className="toy__scene"
          aria-hidden="true"
          style={{ backgroundImage: `url(${wallpaper})` }}
        />
        <strong className="toy__title">{t('releases.toy.title')}</strong>
        <span className="toy__text">{t('releases.toy.text')}</span>
      </span>
      <span className="toy__panel" aria-hidden="true">
        <span className="toy__led" />
        <span className="toy__brand">Portones 4095</span>
        <span className="toy__power">{t('releases.toy.cta')}</span>
      </span>
    </Link>
  )
}
