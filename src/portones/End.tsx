import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCopy } from './copy'

const FADE_MS = 3000
const TUBE_MS = 700
const VEIL_MS = 1800

/**
 * Leaves the black screen behind on top of the next page and lifts it slowly.
 * It hangs from <body>, outside React, because it has to outlive this route.
 */
function dropVeil() {
  const veil = document.createElement('div')
  veil.className = 'portones-veil'
  veil.setAttribute('aria-hidden', 'true')
  document.body.append(veil)
  setTimeout(() => veil.remove(), VEIL_MS + 200)
}

/**
 * Finishing the game is dying: fade to black, one line, and whatever you press
 * turns the tube off for good and leaves you at the album's page.
 */
export default function End({ to }: { to: string }) {
  const { ui } = useCopy()
  const [stage, setStage] = useState<'fading' | 'thanks' | 'off'>('fading')
  const ref = useRef<HTMLButtonElement>(null)
  const navigate = useNavigate()

  useEffect(() => {
    if (stage === 'thanks') {
      ref.current?.focus()
      return
    }
    const timer = setTimeout(
      () => {
        if (stage === 'fading') return setStage('thanks')
        dropVeil()
        void navigate(to)
      },
      stage === 'fading' ? FADE_MS : TUBE_MS,
    )
    return () => clearTimeout(timer)
  }, [stage, navigate, to])

  return (
    <div className={`p-end is-${stage}`}>
      {stage !== 'fading' && (
        <button
          type="button"
          ref={ref}
          onClick={() => setStage('off')}
          onKeyDown={() => setStage('off')}
        >
          {ui.thanks}
        </button>
      )}
    </div>
  )
}
