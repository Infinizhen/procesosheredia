import { ARTIST_NAME } from '../lib/seo'
import { useCopy } from './copy'

/** Bars derived from the coupon number. They look official and mean nothing. */
function bars(digits: string) {
  const out: { x: number; w: number }[] = []
  for (let x = 0, k = 0; x < 186; k++) {
    const d = Number(digits[k % digits.length]) + k
    const w = 1 + (d % 3)
    out.push({ x, w })
    x += w + 1 + ((d * 7) % 3)
  }
  return out
}

/**
 * The coupon to get your memories back by post. It really prints: portones.css
 * hides everything else on paper. All the blanks are for a pen — nothing here is
 * a form field, and the address is impossible on purpose.
 */
export default function Coupon({ digits }: { digits: string }) {
  const { coupon: text } = useCopy()
  return (
    <section className="coupon" aria-label={text.label}>
      <span className="coupon__scissors" aria-hidden="true">
        ✂
      </span>
      <span className="coupon__cut">{text.cut}</span>

      <div className="coupon__head">
        <div>
          <p className="coupon__title">
            {text.title[0]}
            <br />
            {text.title[1]}
          </p>
          <p className="coupon__sub">{text.subtitle}</p>
        </div>
        <p className="coupon__stamp">
          <span>
            {text.stamp} <span>{text.stampNote}</span>
          </span>
        </p>
      </div>

      <p className="coupon__yes">{text.yes}</p>
      <ul className="coupon__claims">
        {text.claims.map(([what, price]) => (
          <li key={what}>
            <span className="coupon__box" />
            {what}
            <span className="coupon__dots" />
            <span>{price}</span>
          </li>
        ))}
      </ul>

      {text.fields.map((field) => (
        <p className="coupon__field" key={field}>
          {field}
          <span />
        </p>
      ))}
      <p className="coupon__parts">
        {text.installed}{' '}
        {text.parts.map((part) => (
          <span key={part}>
            <span className="coupon__box" /> {part}
          </span>
        ))}
      </p>

      <div className="coupon__foot">
        <p className="coupon__address">
          {text.sendTo}
          <br />
          <strong>
            {text.address[0]}
            <br />
            {text.address[1]}
          </strong>
        </p>
        <p className="coupon__sign">{text.signature}</p>
      </div>

      <p className="coupon__small">{text.smallPrint}</p>

      <div className="coupon__end">
        <div>
          <svg viewBox="0 0 190 34" aria-hidden="true" focusable="false">
            {bars(digits).map((b) => (
              <rect key={b.x} x={b.x} width={b.w} height="34" />
            ))}
          </svg>
          <p className="coupon__number">
            {text.number} 4095-{digits}
          </p>
        </div>
        <p className="coupon__credit">
          <strong>{ARTIST_NAME}</strong>
          <br />
          <span lang="es">Glutamato, el mono sódico</span>
          <br />
          procesosheredia.com
          <br />
          {text.credit[0]}
          <br />
          {text.credit[1]}
        </p>
      </div>
    </section>
  )
}
