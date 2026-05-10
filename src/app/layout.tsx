import type { Metadata, Viewport } from "next"
import { Inter } from "next/font/google"
import { PWAProvider } from "@/components/PWAProvider"
import { OfflineBanner } from "@/components/OfflineBanner"
import "./globals.css"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })

export const metadata: Metadata = {
  title: "Guardian — Your Personal Weather Safety Companion",
  description:
    "A hyper-personalized weather safety companion that doesn't just warn you about disasters — it practices surviving them WITH you.",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Guardian",
  },
}

export const viewport: Viewport = {
  themeColor: "#0f172a",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-dvh bg-surface-primary font-sans text-white antialiased">
        <PWAProvider>
          <OfflineBanner />
          {children}
        </PWAProvider>
      </body>
    </html>
  )
}
