import {
  Code2,
  Cpu,
  Shield,
  Rocket,
  Layers,
  Braces,
} from "lucide-react"

const features = [
  {
    icon: Code2,
    title: "Interaktywne lekcje",
    description:
      "Pisz kod bezposrednio w przegladarce z natychmiastowym podgladem wynikow.",
  },
  {
    icon: Cpu,
    title: "Wsparcie AI",
    description:
      "Inteligentny asystent analizuje Twoj kod i sugeruje poprawki w czasie rzeczywistym.",
  },
  {
    icon: Shield,
    title: "Sciezki kariery",
    description:
      "Dopasowane programy nauki od frontend, backend po data science i DevOps.",
  },
  {
    icon: Rocket,
    title: "Projekty praktyczne",
    description:
      "Buduj prawdziwe aplikacje, a nie tylko rozwiazuj sztuczne zadania.",
  },
  {
    icon: Layers,
    title: "System poziomow",
    description:
      "Sledz postepy i zdobywaj odznaki za ukonczone moduley i wyzwania.",
  },
  {
    icon: Braces,
    title: "Spolecznosc",
    description:
      "Dolacz do tysiecy programistow. Dziel sie wiedza i ucz od najlepszych.",
  },
]

export function FeaturesSection() {
  return (
    <section className="relative py-20">
      {/* Subtle glow */}
      <div className="absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold text-foreground sm:text-4xl text-balance">
            Dlaczego CodeNex?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground leading-relaxed">
            Platforma stworzona z mysla o efektywnej nauce programowania.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/40 hover:shadow-[0_0_30px_-10px_var(--primary)]"
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary/20">
                <feature.icon className="h-5 w-5" />
              </div>
              <h3 className="mb-2 font-semibold text-foreground">
                {feature.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
