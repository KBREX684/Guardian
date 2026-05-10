export function LandingBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      <div
        className="absolute inset-0 animate-grid-bg"
        style={{
          background: `
            radial-gradient(ellipse 80% 60% at 50% -20%, rgba(59,130,246,0.12), transparent),
            radial-gradient(ellipse 60% 50% at 80% 80%, rgba(34,197,94,0.06), transparent),
            radial-gradient(ellipse 50% 40% at 20% 60%, rgba(234,179,8,0.05), transparent)
          `,
        }}
      />
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full opacity-30 blur-3xl animate-radial-pulse"
        style={{ background: "radial-gradient(circle, rgba(59,130,246,0.15), transparent 70%)" }}
      />
    </div>
  )
}
