import type { CSSProperties } from 'react'
import { SKY } from './stars'

/** A few of the wallpaper's stars flare now and then, each at its own pace. */
export default function Sky({ stopped }: { stopped: boolean }) {
  return (
    <div className={stopped ? 'p-sky is-stopped' : 'p-sky'} aria-hidden="true">
      {SKY.map(({ kind, x, y }, i) => (
        <i
          key={`${x}-${y}`}
          className={`p-sky__${kind}`}
          style={
            {
              '--x': x,
              '--y': y,
              animationDuration: `${8 + ((i * 5) % 9)}s`,
              animationDelay: `${-((i * 3.7) % 16)}s`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  )
}
