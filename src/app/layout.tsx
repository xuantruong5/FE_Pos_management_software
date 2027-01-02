import type { Metadata } from "next";
import {  Inter } from "next/font/google";
import Providers from "./providers";
import "@/app/globals.css";
import { Toaster } from "sonner"

const inter = Inter({ subsets: ["latin"] })


export const metadata: Metadata = {
  title: "POS System",
  description: "POS app",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>
          {children}
        </Providers>
        <Toaster /> {/* dùng cho toast */}
      </body>
    </html>
  )
}
