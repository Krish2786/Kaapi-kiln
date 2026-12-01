import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import CartProvider from "@/context/CartContext";
import ThemeProvider from "@/context/ThemeContext";
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CartDrawer from "@/components/cart/CartDrawer";
import SmoothScrollProvider from "@/components/motion/SmoothScrollProvider";
import FloatingDock from "@/components/motion/FloatingDock";
import CustomCursor from "@/components/motion/CustomCursor";
import PageTransition from "@/components/motion/PageTransition";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kaapi & Kiln | Small-Batch South Indian Coffee",
  description:
    "Small-batch South Indian filter coffee and single-estate specialty coffee from Chikmagalur, Coorg, and the Nilgiris, roasted to order.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${playfair.variable} ${jakarta.variable} ${jetbrains.variable} min-h-screen flex flex-col bg-canvas text-espresso font-sans antialiased`}
      >
        <ThemeProvider>
          <CartProvider>
            <SmoothScrollProvider>
              <AnnouncementBar />
              <Header />
              <main className="flex-1">
                <PageTransition>{children}</PageTransition>
              </main>
              <Footer />
              <CartDrawer />
              <FloatingDock />
              <CustomCursor />
            </SmoothScrollProvider>
          </CartProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}