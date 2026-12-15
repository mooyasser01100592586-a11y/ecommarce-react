import localFont from "next/font/local"

import "./globals.css"
import { ThemeProvider } from "@/src/components/theme-provider"
import { cn } from "@/lib/utils";
import Navbar from "@/src/components/mycomponents/Navbar";
import { WishlistProvider } from "@/src/components/mycomponents/WishlistProvider";
import { CartProvider } from "@/src/components/mycomponents/CartProvider";
import Footer from "@/src/components/mycomponents/Footer";

const geist = localFont({ src: "../../public/fonts/geist-latin.woff2", variable: "--font-sans" })

const fontMono = localFont({ src: "../../public/fonts/geist-mono-latin.woff2", variable: "--font-mono" })

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("antialiased", fontMono.variable, "font-sans", geist.variable)}
    >
      <body>
        <ThemeProvider>
          <WishlistProvider>
            <CartProvider>
              <Navbar />
              {children}
            </CartProvider>
          </WishlistProvider>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}
