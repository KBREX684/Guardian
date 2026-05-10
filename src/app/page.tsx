import { HeroSection } from "@/components/HeroSection"
import { DemoQuickStart } from "@/components/DemoQuickStart"

export default function Home() {
  return (
    <main>
      <HeroSection />
      <div className="mx-auto max-w-lg px-6 pb-16">
        <DemoQuickStart />
      </div>
    </main>
  )
}
