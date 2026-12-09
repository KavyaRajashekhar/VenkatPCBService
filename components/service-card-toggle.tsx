'use client'

import { useId, useState } from 'react'
import { Plus } from 'lucide-react'
import type { Service } from './services'

export function ServiceCardToggle({ service, className }: { service: Service; className: string }) {
  const [open, setOpen] = useState(false)
  const descriptionId = useId()

  return (
    <button
      type="button"
      aria-expanded={open}
      aria-controls={descriptionId}
      onClick={() => setOpen((value) => !value)}
      className={`flex h-full min-h-64 w-full cursor-pointer flex-col gap-3 p-6 text-left outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background ${className}`}
    >
      <span className="flex justify-end">
        <span className="flex size-7 items-center justify-center rounded-full bg-primary text-primary-foreground">
          <Plus className={`size-4 transition-transform ${open ? 'rotate-45' : ''}`} aria-hidden="true" />
          <span className="sr-only">{open ? 'Hide details' : 'Show details'}</span>
        </span>
      </span>
      <span className="flex flex-1 flex-col items-center justify-center gap-3 text-center">
        <span className="font-display text-base uppercase leading-snug tracking-wide text-balance">
          {service.title}
        </span>
        <span id={descriptionId} hidden={!open} className="text-sm leading-relaxed opacity-80 text-pretty">
          {service.description}
        </span>
      </span>
    </button>
  )
}
