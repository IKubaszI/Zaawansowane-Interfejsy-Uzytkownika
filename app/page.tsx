import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { LanguageTabs } from "@/components/language-tabs"
import { FeaturesSection } from "@/components/features-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <LanguageTabs />
        <FeaturesSection />
      </main>
      <Footer />
    </div>
  )
}
