import { Plus } from 'lucide-react'

type Service = {
  title: string
  description: string
  variant: 'outline' | 'solid'
  tall?: boolean
}

const services: Service[] = [
  {
    title: 'Washing Machine PCB Repair',
    description:
      'Front-load and top-load control boards: motor drive faults, error codes, display issues and relay failures.',
    variant: 'solid',
    tall: true,
  },
  {
    title: 'Air Conditioner (AC) PCB Repair',
    description: 'Indoor and outdoor unit boards for split and window ACs, including sensor and relay faults.',
    variant: 'outline',
  },
  {
    title: 'Inverter AC PCB Repair',
    description: 'IPM module, compressor drive and communication error diagnosis for inverter air conditioners.',
    variant: 'outline',
  },
  {
    title: 'Refrigerator PCB Repair',
    description: 'Main and inverter boards for frost-free and inverter refrigerators, thermostat and fan control.',
    variant: 'outline',
  },
  {
    title: 'Inverter PCB Repair',
    description: 'Home UPS and inverter boards: charging circuits, MOSFET replacement and output faults.',
    variant: 'solid',
  },
  {
    title: 'Electronic Control Board Repair',
    description: 'Microcontroller-based control boards for appliances and equipment, traced and restored.',
    variant: 'solid',
  },
  {
    title: 'Power Supply Board Repair',
    description: 'SMPS and linear power supply boards: no-power, voltage drops and burnt components.',
    variant: 'solid',
  },
]

export function Services() {
  return (
    <section id="services" className="scroll-mt-20 border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 py-20">
        <div className="flex flex-col gap-3">
          <h2 className="font-display text-3xl uppercase tracking-wide md:text-4xl">Our Services</h2>
          <p className="max-w-2xl leading-relaxed text-muted-foreground">
            Tap any service to learn what we repair.
          </p>
        </div>
        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2">
          {services.map((service) => (
            <li key={service.title} className={service.tall ? 'lg:row-span-2' : undefined}>
              <ServiceCard service={service} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function ServiceCard({ service }: { service: Service }) {
  const styles =
    service.variant === 'solid'
      ? 'bg-card text-card-foreground'
      : 'border-2 border-primary bg-background/40 text-foreground'

  return (
    <details className={`group flex h-full min-h-56 flex-col ${styles}`}>
      <summary className="flex h-full min-h-56 cursor-pointer list-none flex-col gap-4 p-6 outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background">
        <span className="flex justify-end">
          <span className="flex size-7 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <Plus className="size-4 transition-transform group-open:rotate-45" aria-hidden="true" />
          </span>
        </span>
        <span className="flex flex-1 items-center justify-center text-center font-display text-base uppercase leading-snug tracking-wide text-balance">
          {service.title}
        </span>
      </summary>
      <p className="px-6 pb-6 text-center text-sm leading-relaxed opacity-80">{service.description}</p>
    </details>
  )
}
