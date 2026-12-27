import { type KeyboardEvent, useEffect, useRef, useState } from 'react'

/**
 * A menu that hangs from a button of the task bar. It takes the focus when it
 * opens, closes by clicking anywhere else, and Escape gives the focus back.
 */
export function useMenu() {
  const [open, setOpen] = useState(false)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const menu = menuRef.current
    const first =
      menu?.querySelector<HTMLElement>('[aria-current]') ??
      menu?.querySelector<HTMLElement>('button, a')
    first?.focus()
    const close = (e: PointerEvent) => {
      const target = e.target as Node
      if (menuRef.current?.contains(target)) return
      if (buttonRef.current?.contains(target)) return
      setOpen(false)
    }
    document.addEventListener('pointerdown', close)
    return () => document.removeEventListener('pointerdown', close)
  }, [open])

  function onKeyDown(e: KeyboardEvent) {
    if (e.key !== 'Escape') return
    setOpen(false)
    buttonRef.current?.focus()
  }

  return { open, setOpen, buttonRef, menuRef, onKeyDown }
}
