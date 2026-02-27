import { Terminal } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border bg-card/50">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <a href="#" className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Terminal className="h-4 w-4" />
              </div>
              <span className="text-lg font-bold tracking-tight text-foreground">
                Code<span className="text-primary">Nex</span>
              </span>
            </a>
            <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
              Futurystyczna platforma do nauki programowania. Ucz sie, buduj, twórz.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="mb-3 text-sm font-semibold text-foreground">
              Platforma
            </h4>
            <ul className="space-y-2">
              {["Kursy", "Sciezki kariery", "Wyzwania", "Certyfikaty"].map(
                (item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-sm text-muted-foreground transition-colors hover:text-primary"
                    >
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-semibold text-foreground">
              Jezyki
            </h4>
            <ul className="space-y-2">
              {["Python", "JavaScript", "TypeScript", "Rust", "Go", "C++"].map(
                (item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-sm text-muted-foreground transition-colors hover:text-primary"
                    >
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-semibold text-foreground">
              Spolecznosc
            </h4>
            <ul className="space-y-2">
              {["Forum", "Discord", "Blog", "Mentoring"].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            &copy; 2026 CodeNex. Wszystkie prawa zastrzezone.
          </p>
          <p className="text-xs text-muted-foreground">
            Zbudowane z pasja do kodu.
          </p>
        </div>
      </div>
    </footer>
  )
}
