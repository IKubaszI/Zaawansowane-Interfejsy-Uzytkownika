import { Terminal, Github } from "lucide-react"

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
      <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Terminal className="h-4 w-4" />
          </div>
          <span className="text-lg font-bold tracking-tight text-foreground">
            Code<span className="text-primary">Nex</span>
          </span>
        </a>

        {/* Nav links */}
        <div className="hidden items-center gap-6 sm:flex">
          <a
            href="#kursy"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Kursy
          </a>
          <a
            href="#"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Sciezki
          </a>
          <a
            href="#"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Spolecznosc
          </a>
        </div>

        {/* CTA */}
        <div className="flex items-center gap-3">
          <a
            href="#"
            className="text-muted-foreground transition-colors hover:text-foreground"
            aria-label="GitHub"
          >
            <Github className="h-4 w-4" />
          </a>
          <button className="rounded-lg bg-primary px-4 py-1.5 text-sm font-medium text-primary-foreground transition-all hover:shadow-[0_0_15px_-3px_var(--primary)]">
            Zacznij teraz
          </button>
        </div>
      </nav>
    </header>
  )
}
