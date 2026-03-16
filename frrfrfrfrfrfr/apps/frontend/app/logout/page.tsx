"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { motion } from "framer-motion";

export default function LogoutPage() {
  const router = useRouter();

  useEffect(() => {
    // Symulacja wylogowywania i przekierowania
    const timer = setTimeout(() => {
      router.push("/");
    }, 3000);
    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="fixed inset-0 z-1000 bg-background flex items-center justify-center p-6 overflow-hidden">
      {/* Background Effects */}
      <div className="erotic-glow top-0 left-0 w-[800px] h-[800px] bg-hexxxo-pink/10 blur-[150px]" />
      <div className="erotic-glow bottom-0 right-0 w-[800px] h-[800px] bg-hexxxo-cyan/10 blur-[150px]" />

      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="text-center relative z-10"
      >
        <div className="mb-12 relative flex justify-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            className="w-32 h-32 rounded-[2.5rem] border-2 border-hexxxo-pink/20 flex items-center justify-center bg-white/5 backdrop-blur-3xl shadow-[0_0_50px_rgba(155,12,243,0.2)]"
          >
            <LogOut className="w-12 h-12 text-hexxxo-pink" />
          </motion.div>
        </div>

        <h1 className="text-5xl font-black text-white italic tracking-tighter uppercase mb-6 drop-shadow-2xl">
          ZATRZYMUJEMY <span className="text-hexxxo-pink">TWOJĄ</span> SESJĘ
        </h1>

        <p className="text-white/40 text-[11px] font-black uppercase tracking-[0.5em] mb-12">
          SZYFROWANE WYLOGOWYWANIE... PROSZĘ CZEKAĆ
        </p>

        <div className="w-64 h-1 bg-white/5 rounded-full overflow-hidden mx-auto mb-8 border border-white/5">
          <motion.div
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 2.5, ease: "easeInOut" }}
            className="h-full bg-linear-to-r from-hexxxo-pink via-hexxxo-purple to-hexxxo-cyan shadow-[0_0_15px_#9b0cf3]"
          />
        </div>

        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-center gap-2">
            <div className="w-1 h-1 rounded-full bg-green-500 animate-pulse" />
            <span className="text-[9px] font-mono text-white/20 uppercase tracking-widest">
              Wylogowano Bezpiecznie
            </span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <div className="w-1 h-1 rounded-full bg-hexxxo-cyan animate-pulse [animation-delay:0.5s]" />
            <span className="text-[9px] font-mono text-white/20 uppercase tracking-widest">
              Dane Lokalnej Sesji Wyczyszczone
            </span>
          </div>
        </div>
      </motion.div>

      {/* Footer Branding */}
      <div className="absolute bottom-12 flex flex-col items-center opacity-20">
        <h2 className="text-2xl font-black text-white italic tracking-tighter uppercase">
          HEX<span className="text-hexxxo-pink">XXO</span>
        </h2>
        <span className="text-[8px] font-mono text-white mt-1 tracking-[0.4em]">
          DO ZOBACZENIA PONOWNIE
        </span>
      </div>
    </div>
  );
}
