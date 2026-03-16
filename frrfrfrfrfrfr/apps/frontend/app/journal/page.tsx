"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Bookmark,
  Share2,
  Clock,
  User,
  TrendingUp,
  Sparkles,
  Search,
  ChevronRight,
} from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";
// import { Magnetic } from "@/components/Magnetic";
import { ParallaxImage } from "@/components/ParallaxImage";
import { PerspectiveCard } from "@/components/PerspectiveCard";

const ARTICLES = [
  {
    id: 1,
    title: "SZTUKA UWODZENIA: MOWA CIAŁA",
    category: "EDUKACJA_EROTYCZNA",
    author: "Dr. Elena Noir",
    readTime: "8 min",
    excerpt:
      "Poznaj mechanizmy, które sprawiają, że jedno spojrzenie może znaczyć więcej niż tysiąc słów. Analiza podświadomych sygnałów w świecie wysokiej klasy luksusu.",
    img: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800",
    vip: true,
  },
  {
    id: 2,
    title: "TOP 5 GADŻETÓW TEGO SEZONU",
    category: "RECENZJE_PREMIUM",
    author: "Hexxxo Team",
    readTime: "5 min",
    excerpt:
      "Od jedwabnych masek po inteligentne urządzenia sterowane przez AI. Sprawdziliśmy, co jest warte Twojej uwagi w naszym Sklepie Premium.",
    img: "https://images.unsplash.com/photo-1559563458-527698bf5295?auto=format&fit=crop&q=80&w=800",
    vip: false,
  },
  {
    id: 3,
    title: "HISTORIA JEDNEJ NOCY W MONAKO",
    category: "JOURNAL_STORY",
    author: "Użytkownik_Anonim",
    readTime: "12 min",
    excerpt:
      "Opowieść o luksusie, pasji i nieprzespanej nocy na riwierze. Prawdziwa historia, która wydarzyła się dzięki naszej platformie.",
    img: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&q=80&w=800",
    vip: true,
  },
];

export default function JournalPage() {
  return (
    <DashboardLayout>
      <div className="p-12 min-h-full space-y-16">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 bg-hexxxo-pink/20 border border-hexxxo-pink/40 text-[10px] font-black text-white uppercase tracking-[0.4em] italic">
                CZYTELNIA_LUKSUSU
              </span>
              <div className="w-1.5 h-1.5 rounded-full bg-hexxxo-pink animate-pulse" />
            </div>
            <h1 className="text-7xl font-black italic uppercase tracking-tighter leading-none select-none text-white">
              HE
              <span className="text-neon-pink drop-shadow-neon-pink">XXX</span>O
              <br />
              <span className="text-neon-pink/80">JOURNAL</span>
            </h1>
          </div>

          <div className="flex items-center gap-6">
            <div className="relative group">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20 group-focus-within:text-hexxxo-pink transition-colors" />
              <input
                type="text"
                placeholder="SZUKAJ_TEMATU..."
                className="bg-white/5 border border-white/10 rounded-full py-4 pl-14 pr-8 text-xs font-black uppercase tracking-widest text-white outline-none focus:border-hexxxo-pink/50 transition-all w-80"
              />
            </div>
          </div>
        </div>
        {/* Featured Hero Article */}
        <section className="relative h-[650px] rounded-[4rem] overflow-hidden group cursor-pointer border border-white/5 shadow-3xl">
          <ParallaxImage
            src="https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?auto=format&fit=crop&q=80&w=1600"
            alt="Hero Article"
            className="transition-transform duration-[20s] group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black via-black/40 to-transparent" />

          <div className="absolute inset-0 p-20 flex flex-col justify-end items-start max-w-4xl space-y-6">
            <div className="flex items-center gap-4">
              <span className="bg-amber-500 text-black px-4 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-[0.2em] italic flex items-center gap-2">
                <Sparkles className="w-3 h-3" /> WYBÓR_REDAKCJI
              </span>
              <span className="text-white/40 text-[10px] font-black tracking-widest uppercase italic">
                10 MARCA 2026
              </span>
            </div>
            <h2 className="text-6xl font-black italic uppercase tracking-tighter leading-[0.9] text-white transition-all overflow-hidden">
              <motion.span
                initial={{ y: "100%", skewY: 5 }}
                whileInView={{ y: 0, skewY: 0 }}
                transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
                className="block origin-left group-hover:text-glow-pink transition-all"
              >
                PSYCHOLOGIA <br /> POŻĄDANIA <br />{" "}
                <span className="text-hexxxo-pink">NOWEJ_ERY</span>
              </motion.span>
            </h2>
            <p className="text-xl text-white/60 font-medium leading-relaxed italic line-clamp-2">
              Jak technologia i nowoczesna erotyka zmieniają nasze postrzeganie
              bliskości? Analizujemy najnowsze trendy w świecie luksusowych
              relacji 18+.
            </p>
            <button className="mt-4 flex items-center gap-6 group/btn cursor-pointer">
              <span className="text-[11px] font-black text-white uppercase tracking-[0.4em] italic group-hover/btn:text-neon-pink transition-colors">
                CZYTAJ PEŁNY ARTYKUŁ
              </span>
              <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover/btn:border-neon-pink group-hover/btn:bg-neon-pink transition-all bg-white/5 shadow-neon-pink/20">
                <ChevronRight className="w-5 h-5 text-white" />
              </div>
            </button>
          </div>
        </section>
        {/* Categories / Tags */}
        <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
          {[
            "WSZYSTKO",
            "EDUKACJA",
            "RECENZJE",
            "STORY",
            "LIFESTYLE",
            "VIP_ONLY",
          ].map((cat) => (
            <button
              key={cat}
              className={`px-8 py-3 rounded-full text-[10px] font-black uppercase tracking-widest transition-all border whitespace-nowrap ${cat === "WSZYSTKO" ? "bg-white text-black border-white" : "bg-white/5 text-white/40 border-white/5 hover:border-white/20 hover:text-white"}`}
            >
              {cat}
            </button>
          ))}
        </div>
        {/* Latest Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 pb-20">
          {ARTICLES.map((article) => (
            <PerspectiveCard key={article.id} className="h-full">
              <motion.article
                whileHover={{ y: -10 }}
                className="glass-card rounded-[3rem] overflow-hidden border-white/5 bg-white/2 flex flex-col group h-full shadow-2xl relative"
              >
                <div className="relative aspect-4/3 overflow-hidden">
                  <ParallaxImage
                    src={article.img}
                    alt={article.title}
                    className="grayscale group-hover:grayscale-0 transition-all duration-700"
                  />
                  <div className="absolute top-6 left-6 flex gap-2 z-10">
                    <span className="px-3 py-1 rounded-lg bg-black/60 backdrop-blur-xl border border-white/10 text-[8px] font-black text-white uppercase tracking-widest">
                      {article.category}
                    </span>
                    {article.vip && (
                      <span className="px-3 py-1 rounded-lg bg-hexxxo-purple border border-hexxxo-purple/40 text-[8px] font-black text-white uppercase tracking-widest shadow-[0_0_15px_rgba(155,12,243,0.4)]">
                        VIP_EXCLUSIVE
                      </span>
                    )}
                  </div>
                </div>

                <div className="p-10 grow flex flex-col space-y-6 relative z-10">
                  <div className="flex items-center justify-between text-[9px] font-black text-white/20 uppercase tracking-widest italic">
                    <div className="flex items-center gap-2">
                      <Clock className="w-3 h-3" />
                      <span>{article.readTime} CZYTANIA</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <User className="w-3 h-3" />
                      <span>{article.author}</span>
                    </div>
                  </div>

                  <h3 className="text-3xl font-black italic uppercase tracking-tighter leading-tight group-hover:text-hexxxo-pink transition-colors">
                    {article.title}
                  </h3>

                  <p className="text-sm text-white/40 font-medium italic leading-relaxed line-clamp-3">
                    {article.excerpt}
                  </p>

                  <div className="pt-6 mt-auto border-t border-white/5 flex items-center justify-between">
                    <button className="text-[10px] font-black text-neon-pink uppercase tracking-widest hover:underline italic cursor-pointer">
                      CZYTAJ WIĘCEJ
                    </button>
                    <div className="flex items-center gap-4">
                      <Share2 className="w-4 h-4 text-white/20 hover:text-white cursor-pointer transition-colors" />
                      <Bookmark className="w-4 h-4 text-white/20 hover:text-hexxxo-cyan cursor-pointer transition-colors" />
                    </div>
                  </div>
                </div>
              </motion.article>
            </PerspectiveCard>
          ))}
        </div>
        {/* Newsletter / Signup */}
        <section className="glass-card rounded-[4rem] p-20 border-white/5 bg-linear-to-br from-hexxxo-pink/5 to-transparent relative overflow-hidden text-center space-y-8 mb-20">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(155,12,243,0.05),transparent_70%)] pointer-events-none" />
          <TrendingUp className="w-12 h-12 text-hexxxo-pink mx-auto" />
          <h2 className="text-5xl font-black italic uppercase tracking-tighter">
            ZAPISZ SIĘ DO <br />{" "}
            <span className="text-hexxxo-pink">VIP_NEWSLETTERA</span>
          </h2>
          <p className="text-lg text-white/30 uppercase tracking-[0.2em] font-medium max-w-xl mx-auto italic">
            Otrzymuj każdą nową historię i poradnik edukacyjny bezpośrednio na
            swój szyfrowany e-mail.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto pt-6">
            <input
              type="email"
              placeholder="TWÓJ_EMAIL_SZYFROWANY"
              className="flex-1 bg-white/5 border border-white/10 rounded-2xl py-6 px-10 text-sm font-black tracking-widest text-white outline-none focus:border-hexxxo-pink/40 transition-all"
            />
            <button className="px-12 py-6 rounded-2xl bg-white text-black font-black uppercase italic tracking-[0.3em] text-[11px] shadow-neon-pink hover:bg-neon-pink hover:text-white transition-all cursor-pointer">
              SUBSKRYBUJ
            </button>
          </div>
        </section>
      </div>
    </DashboardLayout>
  );
}
