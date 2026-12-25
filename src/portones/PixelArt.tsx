import { PALETTE } from './pixels'

interface PixelArtProps {
  /** One string per row, one character per pixel (see pixels.ts). */
  rows: string[]
  /** Rendered width in px; the height follows the drawing. */
  width: number
  className?: string
}

/** A pixel drawing as crisp SVG. Decorative: the label always sits next to it. */
export default function PixelArt({ rows, width, className }: PixelArtProps) {
  const cols = rows[0].length
  const runs: { x: number; y: number; w: number; c: string }[] = []
  rows.forEach((row, y) => {
    for (let x = 0; x < cols; ) {
      const c = row[x]
      let w = 1
      while (x + w < cols && row[x + w] === c) w++
      if (c !== '.') runs.push({ x, y, w, c })
      x += w
    }
  })
  return (
    <svg
      className={className}
      width={width}
      height={(width * rows.length) / cols}
      viewBox={`0 0 ${cols} ${rows.length}`}
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
    >
      {runs.map((r) => (
        <rect
          key={`${r.x}-${r.y}`}
          x={r.x}
          y={r.y}
          width={r.w}
          height={1}
          fill={PALETTE[r.c]}
        />
      ))}
    </svg>
  )
}
