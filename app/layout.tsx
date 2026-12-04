import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "RUVA — Indian Fashion Stylist",
  description:
    "Explore Indian fashion styling with an AI chat assistant, outfit try-on demo, and sample wardrobe.",
}

export const viewport = {
  width: "device-width",
  initialScale: 1,
}

export const themeColor = "#6b46c1"

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
