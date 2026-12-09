import { Logo } from './logo'

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center">
        <Logo />
        <p>{`© ${new Date().getFullYear()} Venkat PCB Services. Chunambupet, Gudiyattam.`}</p>
      </div>
    </footer>
  )
}
