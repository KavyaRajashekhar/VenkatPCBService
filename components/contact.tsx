import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { contact } from '@/lib/contact'
import { CallLink } from './call-link'

const cardClass =
  'flex items-center gap-5 border border-border p-6 transition-colors hover:border-primary hover:bg-primary/10'

const items = [
  { label: 'Phone', value: contact.phoneDisplay, href: contact.phoneHref, icon: Phone },
  { label: 'WhatsApp', value: contact.phoneDisplay, href: contact.whatsappHref, icon: MessageCircle, external: true },
  { label: 'Email', value: contact.email, href: `mailto:${contact.email}`, icon: Mail },
]

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-20 border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 py-20 md:flex-row md:gap-16">
        <div className="flex flex-1 flex-col gap-6">
          <h2 className="text-4xl font-semibold leading-tight text-balance md:text-5xl">
            Get a quote or set up a consultation.
          </h2>
          <p className="max-w-md leading-relaxed text-muted-foreground">
            Bring in your board or send us a photo on WhatsApp with the appliance model and the fault you see.
            We will get back to you with a diagnosis and estimate.
          </p>
          <address className="flex items-start gap-4 not-italic">
            <MapPin className="mt-1 size-5 shrink-0 text-primary" aria-hidden="true" />
            <span className="flex flex-col gap-1">
              <span className="font-display text-xs uppercase tracking-widest text-muted-foreground">Location</span>
              <span className="leading-relaxed">
                {contact.address.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </span>
            </span>
          </address>
        </div>
        <ul className="flex flex-1 flex-col gap-4">
          {items.map(({ label, value, href, icon: Icon, external }) => {
            const body = (
              <>
                <span className="flex size-12 shrink-0 items-center justify-center bg-secondary text-secondary-foreground">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span className="flex min-w-0 flex-col gap-1">
                  <span className="font-display text-xs uppercase tracking-widest text-muted-foreground">{label}</span>
                  <span className="break-all text-lg font-semibold">{value}</span>
                </span>
              </>
            )
            return (
              <li key={label}>
                {label === 'Phone' ? (
                  <CallLink className={`relative ${cardClass}`}>{body}</CallLink>
                ) : (
                  <a
                    href={href}
                    {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className={cardClass}
                  >
                    {body}
                  </a>
                )}
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
