"use client"

import { useState } from "react"
import Image from "next/image"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  BookOpen,
  Clock,
  Star,
  TrendingUp,
  ChevronRight,
  Sparkles,
} from "lucide-react"

interface Lesson {
  title: string
  duration: string
  difficulty: "Poczatkujacy" | "Sredniozaawansowany" | "Zaawansowany"
}

interface LanguageData {
  name: string
  icon: string
  color: string
  glowColor: string
  description: string
  popularity: number
  lessons: Lesson[]
  codeExample: string
}

const languages: Record<string, LanguageData> = {
  python: {
    name: "Python",
    icon: "PY",
    color: "from-[#3776AB] to-[#FFD43B]",
    glowColor: "#3776AB",
    description:
      "Wszechstronny jezyk idealny na poczatek. Od AI i data science po web development.",
    popularity: 95,
    lessons: [
      { title: "Zmienne i typy danych", duration: "15 min", difficulty: "Poczatkujacy" },
      { title: "Petle i warunki", duration: "20 min", difficulty: "Poczatkujacy" },
      { title: "Funkcje i moduly", duration: "25 min", difficulty: "Sredniozaawansowany" },
      { title: "Programowanie obiektowe", duration: "30 min", difficulty: "Sredniozaawansowany" },
      { title: "Biblioteki ML/AI", duration: "45 min", difficulty: "Zaawansowany" },
    ],
    codeExample: `<span class="code-keyword">def</span> <span class="code-function">fibonacci</span>(n):
    <span class="code-comment"># Generuj ciag Fibonacciego</span>
    <span class="code-keyword">if</span> n <= <span class="code-number">1</span>:
        <span class="code-keyword">return</span> n
    <span class="code-keyword">return</span> <span class="code-function">fibonacci</span>(n-<span class="code-number">1</span>) + <span class="code-function">fibonacci</span>(n-<span class="code-number">2</span>)

<span class="code-keyword">for</span> i <span class="code-keyword">in</span> <span class="code-function">range</span>(<span class="code-number">10</span>):
    <span class="code-function">print</span>(<span class="code-function">fibonacci</span>(i))`,
  },
  javascript: {
    name: "JavaScript",
    icon: "JS",
    color: "from-[#F7DF1E] to-[#F0DB4F]",
    glowColor: "#F7DF1E",
    description:
      "Jezyk internetu. Tworzenie dynamicznych stron i aplikacji webowych.",
    popularity: 98,
    lessons: [
      { title: "Podstawy ES6+", duration: "20 min", difficulty: "Poczatkujacy" },
      { title: "Manipulacja DOM", duration: "25 min", difficulty: "Poczatkujacy" },
      { title: "Async/Await i Promises", duration: "30 min", difficulty: "Sredniozaawansowany" },
      { title: "React - komponenty", duration: "35 min", difficulty: "Sredniozaawansowany" },
      { title: "Node.js i API", duration: "40 min", difficulty: "Zaawansowany" },
    ],
    codeExample: `<span class="code-keyword">const</span> <span class="code-function">fetchData</span> = <span class="code-keyword">async</span> (url) => {
  <span class="code-keyword">try</span> {
    <span class="code-keyword">const</span> res = <span class="code-keyword">await</span> <span class="code-function">fetch</span>(url);
    <span class="code-keyword">const</span> data = <span class="code-keyword">await</span> res.<span class="code-function">json</span>();
    <span class="code-keyword">return</span> data;
  } <span class="code-keyword">catch</span> (err) {
    console.<span class="code-function">error</span>(<span class="code-string">"Blad:"</span>, err);
  }
};`,
  },
  typescript: {
    name: "TypeScript",
    icon: "TS",
    color: "from-[#3178C6] to-[#235A97]",
    glowColor: "#3178C6",
    description:
      "JavaScript z typami. Bezpieczniejszy i skalowlalny kod produkcyjny.",
    popularity: 88,
    lessons: [
      { title: "Typy podstawowe", duration: "15 min", difficulty: "Poczatkujacy" },
      { title: "Interfejsy i typy", duration: "20 min", difficulty: "Poczatkujacy" },
      { title: "Generyki", duration: "30 min", difficulty: "Sredniozaawansowany" },
      { title: "Zaawansowane typy", duration: "35 min", difficulty: "Zaawansowany" },
      { title: "Dekoratory i metadane", duration: "40 min", difficulty: "Zaawansowany" },
    ],
    codeExample: `<span class="code-keyword">interface</span> <span class="code-function">User</span> {
  id: <span class="code-keyword">number</span>;
  name: <span class="code-keyword">string</span>;
  email: <span class="code-keyword">string</span>;
}

<span class="code-keyword">const</span> <span class="code-function">getUser</span> = <span class="code-keyword">async</span> (
  id: <span class="code-keyword">number</span>
): Promise&lt;<span class="code-function">User</span>&gt; => {
  <span class="code-keyword">const</span> res = <span class="code-keyword">await</span> <span class="code-function">fetch</span>(<span class="code-string">\`/api/users/\${id}\`</span>);
  <span class="code-keyword">return</span> res.<span class="code-function">json</span>();
};`,
  },
  rust: {
    name: "Rust",
    icon: "RS",
    color: "from-[#CE422B] to-[#A72145]",
    glowColor: "#CE422B",
    description:
      "Wydajnosc i bezpieczenstwo pamieci. Idealny do systemow i gier.",
    popularity: 72,
    lessons: [
      { title: "Ownership i borrowing", duration: "25 min", difficulty: "Poczatkujacy" },
      { title: "Struktury i enumy", duration: "20 min", difficulty: "Poczatkujacy" },
      { title: "Trait i generyki", duration: "35 min", difficulty: "Sredniozaawansowany" },
      { title: "Obsluga bledow", duration: "30 min", difficulty: "Sredniozaawansowany" },
      { title: "Programowanie wspolbiezne", duration: "45 min", difficulty: "Zaawansowany" },
    ],
    codeExample: `<span class="code-keyword">fn</span> <span class="code-function">main</span>() {
    <span class="code-keyword">let</span> numbers = <span class="code-keyword">vec!</span>[<span class="code-number">1</span>, <span class="code-number">2</span>, <span class="code-number">3</span>, <span class="code-number">4</span>, <span class="code-number">5</span>];
    
    <span class="code-keyword">let</span> sum: <span class="code-keyword">i32</span> = numbers
        .<span class="code-function">iter</span>()
        .<span class="code-function">filter</span>(|&&x| x > <span class="code-number">2</span>)
        .<span class="code-function">sum</span>();
    
    <span class="code-function">println!</span>(<span class="code-string">"Suma: {}"</span>, sum);
}`,
  },
  go: {
    name: "Go",
    icon: "GO",
    color: "from-[#00ADD8] to-[#007D9C]",
    glowColor: "#00ADD8",
    description:
      "Prosty i szybki. Stworzony do budowania skalowalnych uslug sieciowych.",
    popularity: 78,
    lessons: [
      { title: "Podstawy skladni", duration: "15 min", difficulty: "Poczatkujacy" },
      { title: "Goroutines i kanaly", duration: "30 min", difficulty: "Sredniozaawansowany" },
      { title: "Interfejsy", duration: "25 min", difficulty: "Sredniozaawansowany" },
      { title: "Obsluga HTTP", duration: "35 min", difficulty: "Sredniozaawansowany" },
      { title: "Mikroserwisy", duration: "45 min", difficulty: "Zaawansowany" },
    ],
    codeExample: `<span class="code-keyword">package</span> main

<span class="code-keyword">import</span> <span class="code-string">"fmt"</span>

<span class="code-keyword">func</span> <span class="code-function">main</span>() {
    ch := <span class="code-function">make</span>(<span class="code-keyword">chan</span> <span class="code-keyword">string</span>)
    
    <span class="code-keyword">go</span> <span class="code-keyword">func</span>() {
        ch <- <span class="code-string">"Witaj z goroutine!"</span>
    }()
    
    msg := <-ch
    fmt.<span class="code-function">Println</span>(msg)
}`,
  },
  cpp: {
    name: "C++",
    icon: "C+",
    color: "from-[#00599C] to-[#004482]",
    glowColor: "#00599C",
    description:
      "Potega niskopoziomowa. Gry, systemy operacyjne i oprogramowanie czasu rzeczywistego.",
    popularity: 82,
    lessons: [
      { title: "Wskazniki i pamieci", duration: "25 min", difficulty: "Poczatkujacy" },
      { title: "Klasy i dziedziczenie", duration: "30 min", difficulty: "Sredniozaawansowany" },
      { title: "Szablony (Templates)", duration: "35 min", difficulty: "Sredniozaawansowany" },
      { title: "STL i kontenery", duration: "30 min", difficulty: "Sredniozaawansowany" },
      { title: "Wielowatkowosc", duration: "45 min", difficulty: "Zaawansowany" },
    ],
    codeExample: `<span class="code-keyword">#include</span> <span class="code-string">&lt;iostream&gt;</span>
<span class="code-keyword">#include</span> <span class="code-string">&lt;vector&gt;</span>
<span class="code-keyword">#include</span> <span class="code-string">&lt;algorithm&gt;</span>

<span class="code-keyword">int</span> <span class="code-function">main</span>() {
    std::vector&lt;<span class="code-keyword">int</span>&gt; v = {<span class="code-number">5</span>, <span class="code-number">3</span>, <span class="code-number">8</span>, <span class="code-number">1</span>};
    std::<span class="code-function">sort</span>(v.<span class="code-function">begin</span>(), v.<span class="code-function">end</span>());
    
    <span class="code-keyword">for</span> (<span class="code-keyword">auto</span> n : v)
        std::cout << n << <span class="code-string">" "</span>;
    <span class="code-keyword">return</span> <span class="code-number">0</span>;
}`,
  },
}

const difficultyColors: Record<string, string> = {
  Poczatkujacy: "bg-primary/15 text-primary border-primary/30",
  Sredniozaawansowany: "bg-chart-4/15 text-chart-4 border-chart-4/30",
  Zaawansowany: "bg-destructive/15 text-destructive border-destructive/30",
}

export function LanguageTabs() {
  const [catFound, setCatFound] = useState(false)
  const [clickCount, setClickCount] = useState(0)

  const handleSecretClick = () => {
    const newCount = clickCount + 1
    setClickCount(newCount)
    if (newCount >= 3) {
      setCatFound(true)
    }
  }

  return (
    <section className="relative py-20" id="kursy">
      <div className="mx-auto max-w-6xl px-6">
        {/* Section header */}
        <div className="mb-12 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-4 py-1.5">
            <BookOpen className="h-3.5 w-3.5 text-primary" />
            <span className="text-xs font-medium tracking-wider text-primary uppercase">
              Wybierz swoja sciezke
            </span>
          </div>
          <h2 className="text-3xl font-bold text-foreground sm:text-4xl text-balance">
            Jezyki programowania
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground leading-relaxed">
            Kazdy jezyk otwiera nowe mozliwosci. Wybierz ten, ktory najlepiej
            pasuje do Twoich celow.
          </p>
        </div>

        <Tabs defaultValue="python" className="w-full">
          <TabsList className="mb-8 flex h-auto w-full flex-wrap gap-2 bg-transparent p-0">
            {Object.entries(languages).map(([key, lang]) => (
              <TabsTrigger
                key={key}
                value={key}
                className="group relative flex items-center gap-2.5 rounded-lg border border-border bg-secondary/30 px-4 py-2.5 text-sm font-medium text-muted-foreground transition-all hover:border-primary/40 hover:bg-secondary/60 hover:text-foreground data-[state=active]:border-primary/60 data-[state=active]:bg-primary/10 data-[state=active]:text-primary data-[state=active]:shadow-[0_0_20px_-5px_var(--primary)]"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-md bg-secondary text-xs font-bold transition-colors group-data-[state=active]:bg-primary/20 group-data-[state=active]:text-primary">
                  {lang.icon}
                </span>
                <span className="hidden sm:inline">{lang.name}</span>
              </TabsTrigger>
            ))}
          </TabsList>

          {Object.entries(languages).map(([key, lang]) => (
            <TabsContent key={key} value={key} className="mt-0">
              <div className="grid gap-6 lg:grid-cols-2">
                {/* Left: info + lessons */}
                <div className="space-y-6">
                  {/* Language info card */}
                  <div className="rounded-xl border border-border bg-card p-6">
                    <div className="flex items-start gap-4">
                      <div
                        className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${lang.color} text-lg font-bold text-foreground`}
                        style={{
                          boxShadow: `0 0 30px -5px ${lang.glowColor}40`,
                        }}
                      >
                        {lang.icon}
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-foreground">
                          {lang.name}
                        </h3>
                        <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                          {lang.description}
                        </p>
                      </div>
                    </div>

                    {/* Popularity */}
                    <div className="mt-5">
                      <div className="mb-2 flex items-center justify-between text-xs">
                        <span className="flex items-center gap-1 text-muted-foreground">
                          <TrendingUp className="h-3 w-3" />
                          Popularnosc
                        </span>
                        <span className="font-mono text-primary">
                          {lang.popularity}%
                        </span>
                      </div>
                      <Progress value={lang.popularity} className="h-1.5" />
                    </div>
                  </div>

                  {/* Lessons list */}
                  <div className="rounded-xl border border-border bg-card p-6">
                    <h4 className="mb-4 flex items-center gap-2 text-sm font-semibold text-foreground">
                      <Sparkles className="h-4 w-4 text-primary" />
                      Lekcje
                    </h4>
                    <ul className="space-y-3">
                      {lang.lessons.map((lesson, i) => (
                        <li
                          key={i}
                          className="group/item flex items-center gap-3 rounded-lg border border-transparent p-3 transition-colors hover:border-border hover:bg-secondary/30"
                        >
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-secondary text-xs font-bold text-muted-foreground">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <div className="flex-1 min-w-0">
                            <div className="text-sm font-medium text-foreground truncate">
                              {lesson.title}
                            </div>
                            <div className="mt-0.5 flex items-center gap-2 text-xs text-muted-foreground">
                              <Clock className="h-3 w-3" />
                              {lesson.duration}
                            </div>
                          </div>
                          <Badge
                            variant="outline"
                            className={`shrink-0 text-[10px] ${difficultyColors[lesson.difficulty]}`}
                          >
                            {lesson.difficulty}
                          </Badge>
                          <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover/item:opacity-100" />
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Right: code example */}
                <div className="flex flex-col gap-6">
                  <div className="flex-1 rounded-xl border border-border bg-card overflow-hidden">
                    {/* Code editor header */}
                    <div className="flex items-center justify-between border-b border-border px-4 py-3">
                      <div className="flex items-center gap-1.5">
                        <div className="h-3 w-3 rounded-full bg-destructive/60" />
                        <div className="h-3 w-3 rounded-full bg-chart-4/60" />
                        <div className="h-3 w-3 rounded-full bg-primary/60" />
                      </div>
                      <span className="font-mono text-xs text-muted-foreground">
                        przyklad.{key === "cpp" ? "cpp" : key === "typescript" ? "ts" : key === "javascript" ? "js" : key === "python" ? "py" : key === "rust" ? "rs" : "go"}
                      </span>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Star className="h-3 w-3 text-primary/60" />
                        Przyklad kodu
                      </div>
                    </div>
                    {/* Code content */}
                    <div className="p-5">
                      <pre className="font-mono text-sm leading-relaxed overflow-x-auto">
                        <code dangerouslySetInnerHTML={{ __html: lang.codeExample }} />
                      </pre>
                    </div>
                  </div>

                  {/* CTA card */}
                  <div className="rounded-xl border border-primary/30 bg-primary/5 p-6 text-center">
                    <h4 className="font-semibold text-foreground">
                      Gotowy na wyzwanie?
                    </h4>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Rozpocznij nuke {lang.name} juz teraz
                    </p>
                    <button className="mt-4 inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground transition-all hover:shadow-[0_0_20px_-5px_var(--primary)]">
                      Rozpocznij kurs
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </TabsContent>
          ))}
        </Tabs>

        {/* Hidden cat easter egg - click the "pixel" 3 times */}
        <div className="relative mt-16 flex items-center justify-center">
          <button
            onClick={handleSecretClick}
            className="group relative h-2 w-2 rounded-full bg-border transition-all hover:bg-primary/30"
            aria-label="Sekretny element"
            title=""
          >
            <span className="sr-only">Kliknij mnie 3 razy</span>
          </button>
          {catFound && (
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-in fade-in zoom-in-50 duration-500">
              <div className="relative overflow-hidden rounded-xl border border-primary/50 bg-card shadow-[0_0_40px_-10px_var(--primary)]">
                <Image
                  src="/images/secret-cat.jpg"
                  alt="Sekretny cyberpunkowy kot programista"
                  width={280}
                  height={280}
                  className="block"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background/90 to-transparent px-4 py-3">
                  <p className="text-center text-xs font-medium text-primary">
                    Znalazles sekretnego kota!
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
