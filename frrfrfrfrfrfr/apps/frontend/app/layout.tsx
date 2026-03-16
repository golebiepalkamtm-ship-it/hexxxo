import type { Metadata } from "next";
import { Playfair_Display, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "700", "900"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "HEXXXO | Premium Erotic Hub",
  description:
    "Najbardziej ekskluzywna platforma interakcji premium i doznań 18+.",
};

import { SmoothScroll } from "@/components/SmoothScroll";
import { AuthProvider } from "@/context/AuthContext";
// import { CustomCursor } from "@/components/CustomCursor";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${playfair.variable} ${inter.variable} ${jetbrains.variable} selection:bg-neon-pink/30 selection:text-white`}
    >
      <body className="antialiased font-sans bg-background text-white min-h-screen">
        <SmoothScroll>
          {/* â”€â”€ Ambient glow orbs â€” HEXXXO neon atmosphere â”€â”€ */}
          <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 mix-blend-screen">
            {/* Pink */}
            <div className="absolute top-[-5%] left-[-10%] w-[50%] h-[50%] bg-neon-pink/30 blur-[150px] rounded-full animate-ambient-breathe" />
            {/* Purple */}
            <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-neon-purple/30 blur-[150px] rounded-full animate-ambient-breathe [animation-delay:2s]" />
            {/* Green */}
            <div className="absolute top-[40%] right-[10%] w-[30%] h-[30%] bg-neon-green/20 blur-[120px] rounded-full animate-ambient-breathe [animation-delay:4s]" />
            {/* Blue */}
            <div className="absolute bottom-[30%] left-[20%] w-[35%] h-[35%] bg-neon-blue/20 blur-[130px] rounded-full animate-ambient-breathe [animation-delay:1s]" />
            {/* Additional Lightness */}
            <div className="absolute inset-0 bg-white/5 mix-blend-overlay" />
          </div>

          <div className="relative z-10 flex flex-col min-h-screen w-full">
            <AuthProvider>
              {children}
            </AuthProvider>
          </div>
        </SmoothScroll>
      </body>
    </html>
  );
}

