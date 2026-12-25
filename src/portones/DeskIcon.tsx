import { type ReactNode, useRef } from 'react'

interface DeskIconProps {
  label: string
  children: ReactNode
  onOpen: () => void
}

/**
 * An icon you open like in the old days: a mouse needs a double click, while a
 * finger, the keyboard and assistive tech (a click with no pointer detail) open
 * it straight away.
 */
export default function DeskIcon({ label, children, onOpen }: DeskIconProps) {
  const mouse = useRef(true)
  return (
    <button
      type="button"
      className="p-icon"
      onPointerDown={(e) => {
        mouse.current = e.pointerType !== 'touch' && e.pointerType !== 'pen'
      }}
      onClick={(e) => {
        if (e.detail === 0 || !mouse.current) onOpen()
      }}
      onDoubleClick={() => {
        if (mouse.current) onOpen()
      }}
    >
      <span className="p-icon__art">{children}</span>
      <span className="p-icon__label">{label}</span>
    </button>
  )
}
