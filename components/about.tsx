import Image from 'next/image'

export function About() {
  return (
    <section id="about" className="scroll-mt-20 border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-12 px-6 py-20 md:flex-row md:gap-16">
        <div className="w-full max-w-md flex-1">
          <Image
            src="/images/repair.png"
            alt="Technician soldering components on an appliance control circuit board"
            width={800}
            height={800}
            className="aspect-square w-full rounded-full object-cover ring-1 ring-secondary"
          />
        </div>
        <div className="flex flex-1 flex-col gap-6">
          <h2 className="font-display text-3xl uppercase leading-tight tracking-wide md:text-4xl">
            About <span className="block text-primary">PCB Services</span>
          </h2>
          <p className="leading-relaxed text-muted-foreground text-pretty">
            We specialize in Printed Circuit Board (PCB) repair and servicing for various electronic appliances.
            Our goal is to provide reliable, affordable, and quality repair solutions to help customers keep their
            electronic equipment working efficiently.
          </p>
          <p className="leading-relaxed text-muted-foreground text-pretty">
            Our experienced technicians identify PCB faults, troubleshoot electronic circuits, replace damaged
            components, and restore circuit board functionality.
          </p>
        </div>
      </div>
    </section>
  )
}
