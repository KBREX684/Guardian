"use client"

import { Shield, Zap, Gamepad2, ChevronRight } from "lucide-react"
import { useRouter } from "next/navigation"
import { LandingBackground } from "@/components/effects/LandingBackground"

export function HeroSection() {
  const router = useRouter()

  return (
    <section className="relative flex min-h-dvh flex-col items-center justify-center px-6 text-center">
      <LandingBackground />

      <div className="relative z-10 mx-auto max-w-3xl">
        <div className="mx-auto mb-8 flex h-20 w-20 animate-float items-center justify-center rounded-3xl bg-brand/15 shadow-glow">
          <Shield className="h-10 w-10 text-brand-light drop-shadow-[0_0_10px_rgba(59,130,246,0.5)]" />
        </div>

        <h1 className="overflow-hidden">
          <span className="block text-5xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
            Weather Safety
          </span>
          <span className="mt-2 block text-5xl font-bold tracking-tight text-brand-light text-glow-brand sm:text-6xl lg:text-7xl">
            That Knows You
          </span>
        </h1>

        <p className="mx-auto mt-8 max-w-lg text-lg leading-relaxed text-slate-400">
          Guardian builds your personal vulnerability profile and tells you not just what the weather
          is — but what it{" "}
          <em className="font-medium text-slate-200 not-italic">means for you</em>. Then it practices
          surviving disasters{" "}
          <em className="font-medium text-slate-200 not-italic">with you</em>.
        </p>

        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <button
            onClick={() => router.push("/build-profile")}
            className="group relative flex items-center gap-2 rounded-2xl bg-brand px-8 py-4 text-base font-semibold text-white shadow-glow transition-all duration-300 hover:scale-105 hover:shadow-glow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-light focus-visible:ring-offset-2 focus-visible:ring-offset-surface-primary"
          >
            Build Your Profile
            <ChevronRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </button>
          <button
            onClick={() => router.push("/practice")}
            className="flex items-center gap-2 rounded-2xl border border-slate-700 bg-surface-card/80 px-8 py-4 text-base font-medium text-slate-300 backdrop-blur-sm transition-all duration-300 hover:border-slate-500 hover:bg-slate-800/80 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-light"
          >
            <Gamepad2 className="h-5 w-5" aria-hidden="true" />
            Try Practice Mode
          </button>
        </div>

        <div className="mt-20 grid gap-6 sm:grid-cols-3">
          {[
            {
              icon: Shield,
              color: "text-brand-light",
              bg: "bg-brand/15",
              title: "Know Your Risk",
              desc: "Personalized vulnerability profile based on who you are",
            },
            {
              icon: Zap,
              color: "text-risk-high",
              bg: "bg-risk-high/15",
              title: "Get Actions",
              desc: "Specific steps tailored to your situation",
            },
            {
              icon: Gamepad2,
              color: "text-risk-low",
              bg: "bg-risk-low/15",
              title: "Practice",
              desc: "Interactive disaster simulations that build intuition",
            },
          ].map((feat, i) => (
            <div
              key={feat.title}
              className="group rounded-2xl border border-slate-800/50 bg-slate-900/40 p-6 backdrop-blur-sm transition-all duration-300 hover:border-slate-700 hover:bg-slate-800/40"
              style={{ animationDelay: `${i * 150}ms` }}
            >
              <div className={`mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl ${feat.bg} transition-transform duration-300 group-hover:scale-110`}>
                <feat.icon className={`h-6 w-6 ${feat.color}`} aria-hidden="true" />
              </div>
              <h3 className="text-sm font-semibold text-white">{feat.title}</h3>
              <p className="mt-1 text-xs text-slate-500">{feat.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
