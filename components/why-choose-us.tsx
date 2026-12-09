import { Check } from 'lucide-react'

const reasons = [
  'Experienced PCB technicians',
  'Quality repair solutions',
  'Affordable service charges',
  'Reliable troubleshooting',
  'Customer satisfaction',
  'Professional service support',
]

export function WhyChooseUs() {
  return (
    <section id="why-us" className="scroll-mt-20 border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 py-20">
        <h2 className="font-display text-3xl uppercase tracking-wide md:text-4xl">Why choose us?</h2>
        <ul className="grid grid-cols-1 gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason) => (
            <li key={reason} className="flex items-center gap-4 border-b border-border py-5 text-lg">
              <Check className="size-5 shrink-0 text-primary" aria-hidden="true" />
              {reason}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
