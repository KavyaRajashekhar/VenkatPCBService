export function Logo() {
  return (
    <a href="#top" className="flex items-center gap-3" aria-label="Venkat PCB Services home">
      <span
        aria-hidden="true"
        className="size-9 rounded-full"
        style={{
          backgroundImage: 'radial-gradient(circle, var(--primary) 1.5px, transparent 1.8px)',
          backgroundSize: '6px 6px',
          maskImage: 'radial-gradient(circle, transparent 38%, #000 40%)',
          WebkitMaskImage: 'radial-gradient(circle, transparent 38%, #000 40%)',
        }}
      />
      <span className="font-display text-sm tracking-wide text-foreground">Venkat PCB Services</span>
    </a>
  )
}
