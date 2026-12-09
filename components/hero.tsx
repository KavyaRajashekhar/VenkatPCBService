import Image from 'next/image'
import { contact } from '@/lib/contact'

export function Hero() {
  return (
    <section id="top" className="mx-auto flex max-w-6xl flex-col items-center gap-12 px-6 py-20 md:flex-row md:py-28">
      <div className="flex flex-1 flex-col gap-8">
        <h1 className="font-display text-4xl uppercase leading-tight tracking-wide text-balance md:text-6xl">
          Venkat PCB Tech Solutions
        </h1>
        <p className="max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty">
          Your trusted destination for professional PCB repair and servicing. We provide expert repair solutions
          for AC, inverter AC, refrigerators, washing machines, and other electronic control boards.
        </p>
        <div className="flex flex-wrap gap-4">
          <a
            href="#contact"
            className="bg-primary px-6 py-3 font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            Get a quote
          </a>
          <a
            href={contact.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-primary px-6 py-3 font-semibold text-foreground transition-colors hover:bg-primary/15"
          >
            WhatsApp us
          </a>
        </div>
      </div>
      <div className="relative w-full max-w-sm flex-1 md:max-w-md">
        <Image
          src="/images/chip.png"
          alt=""
          width={640}
          height={640}
          priority
          className="h-auto w-full"
          style={{
            maskImage: 'radial-gradient(circle, #000 45%, transparent 70%)',
            WebkitMaskImage: 'radial-gradient(circle, #000 45%, transparent 70%)',
          }}
        />
      </div>
    </section>
  )
}
