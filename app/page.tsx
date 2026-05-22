import HeroSection from '@/components/HeroSection'
import ThemeToggle from '@/components/ThemeToggle'

export default function Home() {
  return (
    <main className="relative min-h-screen bg-background">
      {/* Minimal top-right theme toggle */}
      <div className="absolute top-5 right-6 z-50">
        <ThemeToggle />
      </div>
      <HeroSection />
    </main>
  )
}
