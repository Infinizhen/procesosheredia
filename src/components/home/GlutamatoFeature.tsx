import type { CSSProperties } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { useTilt } from '../../hooks/useTilt'
import { formatReleaseDate, isUpcoming } from '../../lib/releases'
import ListenLink from '../ListenLink'
import SpotifyEmbed from '../SpotifyEmbed'
import type { FeatureProps } from './DefaultFeature'
import sack from './glutamato/saco.webp'

/**
 * Grains of rice that spill off both ends of the sack: where they start (% of
 * the sack's width), how far through the pour, how fast, how they lie.
 */
const GRAINS = [
  { x: 18.5, delay: 0, fall: 1.5, turn: 20 },
  { x: 82.5, delay: 0.2, fall: 1.7, turn: -30 },
  { x: 20, delay: 0.45, fall: 1.4, turn: 65 },
  { x: 81, delay: 0.6, fall: 1.5, turn: 15 },
  { x: 17.5, delay: 0.8, fall: 1.8, turn: -20 },
  { x: 83.5, delay: 0.95, fall: 1.4, turn: 50 },
  { x: 19.2, delay: 1.1, fall: 1.6, turn: -55 },
  { x: 80.5, delay: 1.3, fall: 1.8, turn: -10 },
]

/**
 * Bespoke home for "Glutamato, el mono sódico": the cover, taken apart and put
 * back on a stage. The blue curtain runs the whole width of the window and the
 * sack (cut out of the original artwork, so it carries the title and the name)
 * stands in front of it, drifting apart a little as the pointer moves.
 *
 * It follows the release by itself: upcoming, it shows the date; once
 * `releases.ts` has the Spotify id and the smart link, the player and the link.
 */
export default function GlutamatoFeature({ release, locale }: FeatureProps) {
  const { t } = useTranslation()
  const { ref, tilt, handlers } = useTilt()
  const to = `/${locale}/releases/${release.slug}`
  const upcoming = isUpcoming(release)
  const when =
    upcoming && release.date
      ? formatReleaseDate(release.date, locale)
      : t(upcoming ? 'releases.upcoming' : 'releases.outNow')

  return (
    <section
      ref={ref as React.Ref<HTMLElement>}
      className="feature-glutamato"
      style={{ '--dx': tilt.px - 0.5, '--dy': tilt.py - 0.5 } as CSSProperties}
      {...handlers}
    >
      {/* The sack has the title painted on it; keep an accessible h1. */}
      <h1 className="visually-hidden">{release.title}</h1>

      <div className="feature-glutamato__stage">
        <div className="feature-glutamato__curtain" aria-hidden="true" />
        <Link className="feature-glutamato__sack" to={to}>
          <img
            src={sack}
            alt={t('releases.coverAlt', { title: release.title })}
            width="1240"
            height="1003"
            fetchPriority="high"
          />
          <span className="feature-glutamato__pour" aria-hidden="true">
            {GRAINS.map((g) => (
              <i
                key={g.delay}
                style={
                  {
                    left: `${g.x}%`,
                    rotate: `${g.turn}deg`,
                    '--delay': `${g.delay}s`,
                    '--fall': `${g.fall}s`,
                  } as CSSProperties
                }
              />
            ))}
          </span>
        </Link>
      </div>

      <div className="feature-glutamato__body">
        <p className="feature-glutamato__tag">
          <span>{t(`releases.featured.eyebrow.${release.kind}`)}</span>
          <span>{when}</span>
        </p>
        <p className="feature-glutamato__tagline">
          {t('releases.glutamato.tagline')}
        </p>
        {release.spotifyAlbumId && (
          <SpotifyEmbed
            type="album"
            id={release.spotifyAlbumId}
            title={t('releases.playerTitle', { title: release.title })}
          />
        )}
        {release.smartLink && (
          <ListenLink href={release.smartLink} presave={upcoming} />
        )}
        <div className="feature-glutamato__ways">
          {release.toy && (
            <Link
              className="feature-glutamato__power"
              to={`/${locale}${release.toy}`}
            >
              {t('releases.toy.title')}
            </Link>
          )}
          <Link className="feature-glutamato__songs" to={to}>
            {t('releases.glutamato.cta')}
          </Link>
        </div>
      </div>
    </section>
  )
}
