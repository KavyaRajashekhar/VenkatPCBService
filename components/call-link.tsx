'use client'

import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react'
import { contact } from '@/lib/contact'

type CallLinkProps = {
  className?: string
  children: ReactNode
  copiedLabel?: ReactNode
}

function canPlaceCalls() {
  return window.matchMedia('(pointer: coarse)').matches
}

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    return false
  }
}

export function CallLink({ className, children, copiedLabel }: CallLinkProps) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'shown'>('idle')
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => () => clearTimeout(timer.current), [])

  async function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    // Phones open the dialer through the tel: link; elsewhere tel: often does nothing.
    if (canPlaceCalls()) return
    event.preventDefault()
    const copied = await copyText(contact.phoneDisplay)
    setStatus(copied ? 'copied' : 'shown')
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setStatus('idle'), 3000)
  }

  return (
    <a href={contact.phoneHref} target="_top" onClick={handleClick} className={className}>
      {status === 'idle' ? children : (copiedLabel ?? children)}
      <span role="status" aria-live="polite" className="sr-only">
        {status === 'copied' && `Phone number ${contact.phoneDisplay} copied to clipboard`}
        {status === 'shown' && `Call us at ${contact.phoneDisplay}`}
      </span>
      {status !== 'idle' && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-full z-50 mt-2 whitespace-nowrap border border-border bg-card px-3 py-2 text-xs font-medium text-card-foreground shadow-lg"
        >
          {status === 'copied' ? `Copied ${contact.phoneDisplay}` : `Call ${contact.phoneDisplay}`}
        </span>
      )}
    </a>
  )
}
