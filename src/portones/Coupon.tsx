import { ARTIST_NAME } from '../lib/seo'

const CLAIMS: [string, string][] = [
  ['Un recuerdo suelto, a elegir por la empresa', '9.995 pts.'],
  ['Olor a jazmín (requiere nariz)', '14.995 pts.'],
  ['El jilguero, light ad edition', '4.995 pts.'],
  ['Duende, licencia mensual', 'consultar'],
  ['La muerte', 'agotada'],
]
const FIELDS = [
  'Nombre o número de serie',
  'Cómo se llamaba antes de las mejoras',
  'Último recuerdo del que está seguro',
]
const PARTS = [
  'sensores',
  'brazos tensores',
  'válvulas en la frente',
  'no me acuerdo',
]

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
  return (
    <section className="coupon" aria-label="Cupón de recuperación de recuerdos">
      <span className="coupon__scissors" aria-hidden="true">
        ✂
      </span>
      <span className="coupon__cut">Recórtese por la línea de puntos</span>

      <div className="coupon__head">
        <div>
          <p className="coupon__title">
            CUPÓN DE RECUPERACIÓN
            <br />
            DE RECUERDOS
          </p>
          <p className="coupon__sub">
            Para estados y recuerdos perdidos por no poder pagar
          </p>
        </div>
        <p className="coupon__stamp">
          <span>
            PEGUE AQUÍ SU SELLO <span>(si encuentra alguno)</span>
          </span>
        </p>
      </div>

      <p className="coupon__yes">¡SÍ! Quiero que me devuelvan lo siguiente:</p>
      <ul className="coupon__claims">
        {CLAIMS.map(([what, price]) => (
          <li key={what}>
            <span className="coupon__box" />
            {what}
            <span className="coupon__dots" />
            <span>{price}</span>
          </li>
        ))}
      </ul>

      {FIELDS.map((field) => (
        <p className="coupon__field" key={field}>
          {field}
          <span />
        </p>
      ))}
      <p className="coupon__parts">
        Mejoras instaladas:{' '}
        {PARTS.map((part) => (
          <span key={part}>
            <span className="coupon__box" /> {part}
          </span>
        ))}
      </p>

      <div className="coupon__foot">
        <p className="coupon__address">
          Envíe este cupón y su cheque a:
          <br />
          <strong>
            Venta de Josete el humanoide, s/n
            <br />
            Tras la niebla
          </strong>
        </p>
        <p className="coupon__sign">
          Firma del titular (o de quien quede dentro)
        </p>
      </div>

      <p className="coupon__small">
        Plazo de entrega: 28 siglos laborables. Los recuerdos se sirven en baja
        resolución y no admiten devolución, aunque no sean suyos. No se acepta
        efectivo, tarjeta ni pena. Oferta válida hasta el 31 de febrero de 4095.
      </p>

      <div className="coupon__end">
        <div>
          <svg viewBox="0 0 190 34" aria-hidden="true" focusable="false">
            {bars(digits).map((b) => (
              <rect key={b.x} x={b.x} width={b.w} height="34" />
            ))}
          </svg>
          <p className="coupon__number">Cupón n.º 4095-{digits}</p>
        </div>
        <p className="coupon__credit">
          <strong>{ARTIST_NAME}</strong>
          <br />
          Glutamato, el mono sódico
          <br />
          procesosheredia.com
          <br />
          Esto es parte de un disco. No mande dinero a nadie.
          <br />O sí, yo no soy quién para decirle lo que debe hacer.
        </p>
      </div>
    </section>
  )
}
