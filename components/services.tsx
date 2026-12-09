import { ServiceCardToggle } from './service-card-toggle'

export type Service = {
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
        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:auto-rows-fr">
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

  return <ServiceCardToggle service={service} className={styles} />
}
