import { Inter, Bebas_Neue } from "next/font/google"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
})

const bebas = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-bebas",
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={cn("antialiased", "font-sans", inter.variable, bebas.variable)}
    >
      <body className="relative overflow-x-hidden">
        <ThemeProvider>
          <div
            className="pointer-events-none absolute inset-0 z-100 h-full overflow-hidden opacity-20"
            style={{
              backgroundImage:
                'url("https://framerusercontent.com/images/6mcf62RlDfRfU61Yg5vb2pefpi4.png")',
              backgroundSize: "125px",
            }}
          />
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
