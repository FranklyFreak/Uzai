import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import "./globals.css"

export const metadata: Metadata = {
  title: "ЮЗАЙ! - Платформа локальных услуг",
  description: "Найдите мастера за 2 клика. Тысячи проверенных специалистов готовы помочь вам прямо сейчас.",
  generator: "ЮЗАЙ!",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        {/* inline-стиль перенесён в globals.css, поэтому блок style удалён */}
      </head>
      <body>{children}</body>
    </html>
  )
}