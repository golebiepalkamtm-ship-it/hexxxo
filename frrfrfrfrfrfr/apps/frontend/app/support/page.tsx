"use client";

import React, { useState } from "react";
import {
  Search,
  MessageSquare,
  LifeBuoy,
  Shield,
  CreditCard,
  Zap,
  ChevronRight,
  Send,
  HelpCircle,
  ExternalLink,
} from "lucide-react";
import Link from "next/link";
import DashboardLayout from "@/components/DashboardLayout";

const CATEGORIES = [
  { id: "PAYMENTS", label: "Płatności & Żetony", icon: CreditCard, count: 12 },
  { id: "SAFETY", label: "Bezpieczeństwo", icon: Shield, count: 8 },
  { id: "TECHNICAL", label: "Problemy Techniczne", icon: Zap, count: 15 },
  { id: "GENERAL", label: "Ogólne Pytania", icon: HelpCircle, count: 20 },
];

export default function SupportPage() {
  const [query, setQuery] = useState("");
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSent(true);
    setTimeout(() => setIsSent(false), 5000);
  };

  return (
    <DashboardLayout>
      <div className="p-12 min-h-screen relative overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-hexxxo-cyan/5 blur-[150px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-hexxxo-purple/5 blur-[120px] pointer-events-none" />

        <div className="max-w-6xl mx-auto relative z-10">
          <header className="text-center mb-20">
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="w-12 h-1 bg-hexxxo-cyan rounded-full" />
              <span className="text-hexxxo-cyan text-[10px] font-black uppercase tracking-[0.6em] italic">Hexxxo_Concierge_24/7</span>
              <div className="w-12 h-1 bg-hexxxo-cyan rounded-full" />
            </div>
            <h1 className="text-7xl font-black text-white italic tracking-tighter uppercase mb-10 drop-shadow-2xl">
              W CZYM MOŻEMY <span className="text-transparent bg-clip-text bg-linear-to-r from-hexxxo-cyan to-white">CI POMÓC?</span>
            </h1>
            
            <div className="max-w-2xl mx-auto relative group">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-white/20 group-focus-within:text-hexxxo-cyan transition-colors" />
              <input 
                type="text"
                placeholder="SZUKAJ_ROZWIĄZANIA (np. 'jak wypłacić btc'...)"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-[2.5rem] py-8 pl-18 pr-10 text-lg text-white focus:outline-none focus:border-hexxxo-cyan/50 focus:bg-white/8 transition-all shadow-2xl"
              />
            </div>
          </header>

          <div className="grid grid-cols-12 gap-10 items-start">
            {/* Left Column: Categories & FAQ */}
            <div className="col-span-12 lg:col-span-12 xl:col-span-8 space-y-12">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {CATEGORIES.map((cat) => (
                  <div key={cat.id} className="glass-card p-8 rounded-[2.5rem] border border-white/5 hover:border-hexxxo-cyan/30 transition-all group cursor-pointer bg-white/2">
                    <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center text-white/20 group-hover:text-hexxxo-cyan group-hover:bg-hexxxo-cyan/10 transition-all mb-6">
                      <cat.icon className="w-7 h-7" />
                    </div>
                    <h3 className="text-white text-xs font-black uppercase tracking-widest mb-2 italic">{cat.label}</h3>
                    <p className="text-[10px] font-mono text-white/20 uppercase tracking-widest">{cat.count} ARTYKUŁÓW</p>
                  </div>
                ))}
              </div>

              <section className="glass-card rounded-[3rem] p-12 border-white/5">
                <div className="flex items-center justify-between mb-10">
                  <h2 className="text-3xl font-black italic uppercase tracking-tighter text-white">NAJCZĘSTSZE_PYTANIA</h2>
                  <LifeBuoy className="w-10 h-10 text-hexxxo-cyan opacity-20" />
                </div>
                
                <div className="space-y-4">
                  {[
                    "Jak działają płatności w żetonach?",
                    "Czy moje transmisje są bezpieczne?",
                    "Jak zostać zweryfikowaną modelką?",
                    "Problemy z odtwarzaniem streamu 4K",
                    "Polityka prywatności i RODO",
                  ].map((q, i) => (
                    <div key={i} className="flex items-center justify-between p-6 rounded-3xl bg-white/5 border border-transparent hover:border-white/10 hover:bg-white/8 transition-all cursor-pointer group">
                      <div className="flex items-center gap-6">
                        <span className="text-xs font-mono text-white/10">0{i+1}</span>
                        <span className="text-sm font-bold text-white/80 group-hover:text-white uppercase tracking-tight">{q}</span>
                      </div>
                      <ChevronRight className="w-5 h-5 text-white/20 group-hover:text-hexxxo-cyan group-hover:translate-x-1 transition-all" />
                    </div>
                  ))}
                </div>
              </section>
            </div>

            {/* Right Column: Contact Form */}
            <div className="col-span-12 xl:col-span-4 sticky top-28">
              <div className="glass-card rounded-[3.5rem] p-12 border-hexxxo-cyan/20 bg-linear-to-br from-hexxxo-cyan/5 to-transparent relative overflow-hidden">
                <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
                  <MessageSquare className="w-40 h-40" />
                </div>

                <div className="mb-10">
                  <h3 className="text-2xl font-black italic uppercase tracking-tighter text-white mb-2">ZGŁOŚ_PROBLEM</h3>
                  <p className="text-[10px] font-black text-white/30 uppercase tracking-[0.3em]">ODPOWIEDŹ_W_CIĄGU_15m</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                  <div className="space-y-2">
                    <label className="text-[9px] font-black text-white/20 uppercase tracking-widest ml-4">Twój_Email:</label>
                    <input 
                      type="email"
                      required
                      placeholder="USER@HEXXXO.OS"
                      className="w-full bg-black/40 border border-white/10 rounded-2xl py-4 px-6 text-sm text-white focus:outline-none focus:border-hexxxo-cyan/50 transition-all font-mono"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[9px] font-black text-white/20 uppercase tracking-widest ml-4">Kategoria:</label>
                    <select className="w-full bg-black/40 border border-white/10 rounded-2xl py-4 px-6 text-sm text-white focus:outline-none focus:border-hexxxo-cyan/50 transition-all font-mono appearance-none cursor-pointer">
                      <option>BŁĄD_TECHNICZNY</option>
                      <option>PŁATNOŚCI</option>
                      <option>ZGŁOSZENIE_PROFILU</option>
                      <option>INNE</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[9px] font-black text-white/20 uppercase tracking-widest ml-4">Opis_Problemu:</label>
                    <textarea 
                      required
                      rows={4}
                      placeholder="OPISZ DOKŁADNIE CO SIĘ STAŁO..."
                      className="w-full bg-black/40 border border-white/10 rounded-2xl py-4 px-6 text-sm text-white focus:outline-none focus:border-hexxxo-cyan/50 transition-all resize-none font-medium italic"
                    />
                  </div>

                  <button 
                    disabled={isSent}
                    type="submit"
                    className={`w-full py-6 rounded-2xl font-black italic uppercase tracking-[0.3em] transition-all flex items-center justify-center gap-4 ${isSent ? "bg-green-500 text-white shadow-green-glow" : "bg-hexxxo-cyan text-black hover:scale-[1.02] shadow-cyan-glow"}`}
                  >
                    {isSent ? (
                      <>
                        <CheckCircle className="w-6 h-6" />
                        PRZESŁANO_SUKCES
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        WYŚLIJ_ZGŁOSZENIE
                      </>
                    )}
                  </button>
                </form>

                <div className="mt-10 pt-10 border-t border-white/5 space-y-4">
                  <div className="flex items-center justify-between text-[10px] font-bold">
                    <span className="text-white/30 uppercase tracking-widest">WSPARCIE_TELEGRAM</span>
                    <Link href="#" className="text-hexxxo-cyan flex items-center gap-2 hover:underline">
                      @HEXXXO_SUPPORT <ExternalLink size={12} />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

function CheckCircle({ className }: { className?: string }) {
  return (
    <svg 
      className={className} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="3" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  );
}
