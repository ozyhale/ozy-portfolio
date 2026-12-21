import "./globals.css"
import { Inter } from "next/font/google"
import type React from "react" // Import React
import ScrollToTop from "@/components/ScrollToTop"

const inter = Inter({ subsets: ["latin"] })

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>
        {children}
        <ScrollToTop />
      </body>
    </html>
  )
}

