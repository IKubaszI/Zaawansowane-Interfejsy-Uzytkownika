"use client"

import { Terminal, Zap, Code2 } from "lucide-react"
import { useEffect, useState } from "react"

const codeLines = [
  { text: "const ", cls: "code-keyword" },
  { text: "future", cls: "code-function" },
  { text: " = ", cls: "text-foreground" },
  { text: "await ", cls: "code-keyword" },
  { text: "learn", cls: "code-function" },
  { text: "(", cls: "text-muted-foreground" },
  { text: '"code"', cls: "code-string" },
  { text: ");", cls: "text-muted-foreground" },
]

export function HeroSection() {
  const [displayedChars, setDisplayedChars] = useState(0)
  const fullText = codeLines.map(l => l.text).join("")

  useEffect(() => {
    if (displayedChars < fullText.length) {
      const timer = setTimeout(() => {
        setDisplayedChars(prev => prev + 1)
      }, 60)
      return () => clearTimeout(timer)
    }
  }, [displayedChars, fullText.length])

  const renderAnimatedCode = () => {
    let charCount = 0
    return codeLines.map((segment, i) => {
      const segStart = charCount
      charCount += segment.text.length
      const visibleLength = Math.max(0, Math.min(segment.text.length, displayedChars - segStart))
      const visibleText = segment.text.slice(0, visibleLength)
      return (
        <span key={i} className={segment.cls}>
          {visibleText}
        </span>
      )
    })
  }

  return (
    <section className="relative overflow-hidden py-20 lg:py-32">
      {/* Grid background */}
      <div className="absolute inset-0 opacity-[0.04]">
        <div
          className="absolute inset-0 animate-grid-scroll"
          style={{
            backgroundImage: `linear-gradient(var(--primary) 1px, transparent 1px), linear-gradient(90deg, var(--primary) 1px, transparent 1px)`,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      {/* Glow orbs */}
      <div className="absolute top-20 left-1/4 h-64 w-64 rounded-full bg-primary/10 blur-[120px]" />
      <div className="absolute bottom-10 right-1/4 h-48 w-48 rounded-full bg-primary/5 blur-[100px]" />

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="flex flex-col items-center text-center">
          {/* Badge */}
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-4 py-1.5">
            <Zap className="h-3.5 w-3.5 text-primary" />
            <span className="text-xs font-medium tracking-wider text-primary uppercase">
              Nowa era programowania
            </span>
          </div>

          {/* Title */}
          <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-7xl">
            <span className="block">Naucz sie kodowac.</span>
            <span className="mt-2 block text-primary animate-neon-pulse">
              Zbuduj przyszlosc.
            </span>
          </h1>

          {/* Subtitle */}
          <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg text-muted-foreground leading-relaxed">
            Odkryj najpopularniejsze jezyki programowania w interaktywnym
            srodowisku. Od podstaw do zaawansowanych projektow.
          </p>

          {/* Code terminal */}
          <div className="mt-12 w-full max-w-xl animate-float">
            <div className="overflow-hidden rounded-xl border border-border bg-secondary/50 shadow-[0_0_40px_-10px_var(--primary)]">
              {/* Terminal header */}
              <div className="flex items-center gap-2 border-b border-border px-4 py-3">
                <div className="flex items-center gap-1.5">
                  <div className="h-3 w-3 rounded-full bg-destructive/80" />
                  <div className="h-3 w-3 rounded-full bg-chart-4/80" />
                  <div className="h-3 w-3 rounded-full bg-primary/80" />
                </div>
                <div className="ml-3 flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Terminal className="h-3 w-3" />
                  <span>terminal</span>
                </div>
              </div>
              {/* Terminal body */}
              <div className="px-5 py-4">
                <div className="flex items-center gap-2 font-mono text-sm">
                  <Code2 className="h-4 w-4 text-primary/60" />
                  <code className="flex-1">
                    {renderAnimatedCode()}
                    <span className="animate-pulse text-primary">|</span>
                  </code>
                </div>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-3 gap-8 sm:gap-16">
            {[
              { value: "6+", label: "Jezykow" },
              { value: "50+", label: "Lekcji" },
              { value: "24/7", label: "Dostep" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl font-bold text-primary sm:text-3xl">
                  {stat.value}
                </div>
                <div className="mt-1 text-xs text-muted-foreground uppercase tracking-wider">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
