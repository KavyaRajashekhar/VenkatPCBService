import type { Metadata, Viewport } from 'next'
import { Manrope, Michroma } from 'next/font/google'
import './globals.css'

const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope' })
const michroma = Michroma({ subsets: ['latin'], weight: '400', variable: '--font-michroma' })

export const metadata: Metadata = {
  title: 'Venkat PCB Services | PCB Repair in Gudiyattam, Tamil Nadu',
  description:
    'Professional PCB repair for AC, inverter AC, refrigerators, washing machines, inverters, power supply and electronic control boards in Chunambupet, Gudiyattam.',
}

export const viewport: Viewport = {
  themeColor: '#211c44',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${manrope.variable} ${michroma.variable} bg-background`}>
      <body className="bg-stage font-sans text-foreground antialiased">{children}</body>
    </html>
  )
}
