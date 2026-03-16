"use client";

import React, { useEffect, useState } from "react";
import {
  Activity,
  Users,
  Settings,
  Play,
  ChevronRight,
  Lock,
  ArrowLeft,
  Video,
  Flame,
  Star,
  Globe,
  TrendingUp,
  Heart,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import DashboardLayout from "@/components/DashboardLayout";
import { StreamOverlay } from "@/components/StreamOverlay";
import { createClient } from "@/lib/supabase/client";
import { motion, AnimatePresence } from "framer-motion";

interface Stream {
  id: number;
  name: string;
  viewers: string;
  category: string;
  avatar: string;
  thumb: string;
  video: string;
  isPremium?: boolean;
}

const CATEGORIES = [
  { id: "all", label: "Wszystkie Live", icon: Globe },
  { id: "premium", label: "Strefa Premium", icon: Star },
  { id: "trending", label: "Najpopularniejsze", icon: Flame },
  { id: "new", label: "Nowe Twarze", icon: TrendingUp },
  { id: "dance", label: "Private Dance", icon: Activity },
];

const mockStreams: Stream[] = [
  { id: 1, name: "Modelka Kaala", viewers: "1.2k", category: "TOP_STREAMER", avatar: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=400", thumb: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800", video: "https://assets.mixkit.co/videos/preview/mixkit-girl-in-neon-lights-listening-to-music-with-headphones-34321-large.mp4", isPremium: true },
  { id: 2, name: "Malwina_VIP", viewers: "850", category: "PREMIUM", avatar: "https://i.pravatar.cc/150?u=1", thumb: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&q=80&w=800", video: "https://assets.mixkit.co/videos/preview/mixkit-woman-dancing-in-a-nightclub-with-neon-lights-40333-large.mp4" },
  { id: 3, name: "Elena_Sexy", viewers: "3.4k", category: "WORLDWIDE", avatar: "https://i.pravatar.cc/150?u=2", thumb: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&q=80&w=800", video: "https://assets.mixkit.co/videos/preview/mixkit-young-woman-with-blue-neon-lights-41270-large.mp4", isPremium: true },
  { id: 4, name: "Natalia_Sweet", viewers: "420", category: "NEW", avatar: "https://i.pravatar.cc/150?u=3", thumb: "https://images.unsplash.com/photo-1529139513055-07f9127 suspension-0?auto=format&fit=crop&q=80&w=800", video: "https://assets.mixkit.co/videos/preview/mixkit-smiling-woman-under-pink-neon-lights-41271-large.mp4" },
  { id: 5, name: "Sofia_Bikini", viewers: "1.1k", category: "POOL_PARTY", avatar: "https://i.pravatar.cc/150?u=4", thumb: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=800", video: "https://assets.mixkit.co/videos/preview/mixkit-stunning-woman-in-the-pool-at-night-40507-large.mp4" },
  { id: 6, name: "Bella_Dance", viewers: "920", category: "DANCE", avatar: "https://i.pravatar.cc/150?u=5", thumb: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&q=80&w=800", video: "https://assets.mixkit.co/videos/preview/mixkit-sensual-woman-dancing-under-neon-lights-41269-large.mp4" },
];

export default function ShowUpPage() {
  const [activeStream, setActiveStream] = useState<Stream | null>(null);
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [activeCat, setActiveCat] = useState("all");
  const [isLoggedIn, setIsLoggedIn] = useState<boolean | null>(null);
  const [showAuthOverlay, setShowAuthOverlay] = useState(false);
  const [timeLeft, setTimeLeft] = useState(300);
  const supabase = createClient();

  useEffect(() => {
    const checkUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setIsLoggedIn(!!session);
    };
    checkUser();
  }, [supabase.auth]);

  useEffect(() => {
    if (isLoggedIn === false && activeStream) {
      const timer = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            setShowAuthOverlay(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [isLoggedIn, activeStream]);

  return (
    <DashboardLayout>
      <div className="flex flex-col p-8 lg:p-12 min-h-screen relative overflow-hidden bg-[#050508]">

        <AnimatePresence mode="wait">
          {!activeStream ? (
            <motion.div 
              key="list"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="relative z-10 space-y-16"
            >
              <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-10">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-px bg-hexxxo-purple shadow-[0_0_15px_rgba(188,19,254,0.8)]" />
                    <span className="text-hexxxo-purple text-[10px] font-black uppercase tracking-[0.5em] italic">Hexxxo Infinite Live</span>
                  </div>
                  <h1 className="text-8xl font-black text-white italic tracking-tighter uppercase leading-none">
                    SHOW<span className="text-transparent bg-clip-text bg-linear-to-r from-hexxxo-purple to-green-500">UP</span> V2
                  </h1>
                </div>

                <div className="flex bg-white/5 backdrop-blur-3xl rounded-[2.5rem] p-2 border border-hexxxo-purple/20 overflow-x-auto no-scrollbar">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setActiveCat(cat.id)}
                      className={`flex items-center gap-3 px-8 py-4 rounded-3xl text-[9px] font-black uppercase tracking-widest transition-all ${
                        activeCat === cat.id 
                        ? "bg-linear-to-r from-hexxxo-purple to-green-500 text-white shadow-[0_0_30px_rgba(188,19,254,0.4)]" 
                        : "text-white/30 hover:text-white"
                      }`}
                    >
                      <cat.icon className="w-4 h-4" />
                      {cat.label}
                    </button>
                  ))}
                </div>
              </header>

              {/* Hero Stream (Featured) */}
              <section className="neon-glass relative h-[500px] rounded-[4rem] overflow-hidden group cursor-pointer border-none shadow-[0_30px_100px_rgba(0,0,0,0.8)]">
                <span className="shine" />
                <span className="shine shine-bottom" />
                <span className="glow" />
                <span className="glow-bottom" />
                <div className="inner relative z-10 w-full h-full">
                  <Image 
                    src={mockStreams[0].thumb} 
                    alt="Featured" 
                    fill 
                    className="object-cover group-hover:scale-105 transition-transform duration-[10s]" 
                  />
                  <div className="absolute inset-0 bg-linear-to-r from-black via-black/40 to-transparent p-16 flex flex-col justify-center max-w-2xl">
                    <div className="flex items-center gap-3 mb-6">
                      <span className="bg-red-600 px-4 py-1.5 rounded-full text-[9px] font-black text-white uppercase tracking-widest flex items-center gap-2">
                         <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" /> TOP SELECTION
                      </span>
                      {mockStreams[0].isPremium && (
                        <span className="bg-amber-500/80 backdrop-blur-md px-4 py-1.5 rounded-full text-[9px] font-black text-black uppercase tracking-widest flex items-center gap-2">
                           <Star className="w-3.5 h-3.5 fill-current" /> EXCLUSIVE
                        </span>
                      )}
                    </div>
                    <h2 className="text-7xl font-black text-white italic tracking-tighter uppercase mb-6 group-hover:text-hexxxo-purple transition-colors">
                      {mockStreams[0].name}
                    </h2>
                    <p className="text-white/60 text-sm font-medium leading-relaxed mb-10 tracking-wide">
                      Odkryj najbardziej ekskluzywną transmisję wieczoru. Dołącz do ponad {mockStreams[0].viewers} widzów i wejdź w interakcję z naszą topową modelką.
                    </p>
                    <div className="flex gap-4">
                      <button 
                        onClick={() => setActiveStream(mockStreams[0])}
                        className="bg-white text-black px-12 py-5 rounded-2xl font-black text-[11px] uppercase tracking-widest flex items-center gap-3 hover:bg-hexxxo-purple hover:text-white transition-all transform hover:scale-105"
                      >
                        <Play className="w-5 h-5 fill-current" /> OGLĄDAJ WIELKI SHOW
                      </button>
                    </div>
                  </div>
                </div>
              </section>

              {/* Streams Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                {mockStreams.slice(1).map((stream) => (
                  <motion.div 
                    key={stream.id}
                    whileHover={{ scale: 1.02, y: -10 }}
                    onClick={() => setActiveStream(stream)}
                    onMouseEnter={() => setHoveredId(stream.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    className="group relative aspect-video rounded-[3rem] overflow-hidden neon-glass cursor-pointer border-none"
                  >
                    <span className="shine" />
                    <span className="shine shine-bottom" />
                    <span className="glow" />
                    <span className="glow-bottom" />
                    <div className="inner relative z-10 w-full h-full">
                      <AnimatePresence mode="wait">
                        {hoveredId === stream.id ? (
                          <motion.div key="vid" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0">
                            <video src={stream.video} autoPlay loop muted playsInline className="w-full h-full object-cover" />
                          </motion.div>
                        ) : (
                          <motion.div key="img" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0">
                            <Image src={stream.thumb} alt={stream.name} fill className="object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-700" />
                          </motion.div>
                        )}
                      </AnimatePresence>
                      
                      <div className="absolute inset-0 bg-linear-to-t from-black via-black/10 to-transparent p-8 flex flex-col justify-between">
                        <div className="flex justify-between items-start">
                          <div className="bg-red-600/90 backdrop-blur-md px-4 py-1.5 rounded-full flex items-center gap-2">
                            <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                            <span className="text-[9px] font-black text-white uppercase tracking-widest">LIVE</span>
                          </div>
                          <div className="bg-black/60 backdrop-blur-md px-4 py-1.5 rounded-full flex items-center gap-2 border border-white/10">
                            <Users className="w-3.5 h-3.5 text-cyan-400" />
                            <span className="text-[9px] font-black text-white uppercase tracking-widest">{stream.viewers}</span>
                          </div>
                        </div>
                        
                        <div className="transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                          <span className="text-[9px] font-black text-hexxxo-purple uppercase tracking-[0.3em] mb-2 block">{stream.category}</span>
                          <h3 className="text-3xl font-black text-white italic uppercase tracking-tighter mb-4">{stream.name}</h3>
                          <div className="flex items-center gap-4 opacity-0 group-hover:opacity-100 transition-all duration-700">
                            <div className="p-3 bg-white text-black rounded-xl">
                              <Play className="w-4 h-4 fill-current" />
                            </div>
                            <span className="text-[10px] font-black text-white uppercase tracking-widest">DOŁĄCZ TERAZ</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Start Own Stream Banner */}
              <section className="mt-20 p-12 rounded-[4rem] glass-card flex flex-col lg:flex-row items-center justify-between gap-10 border-none">
                <div className="flex items-center gap-10">
                  <div className="w-24 h-24 rounded-4xl bg-white/5 flex items-center justify-center text-hexxxo-purple border border-white/10">
                    <Video className="w-10 h-10" />
                  </div>
                  <div>
                    <h3 className="text-4xl font-black text-white italic uppercase tracking-tighter mb-2">Zostań Twarzą HEXXXO</h3>
                    <p className="text-white/40 text-[10px] font-black uppercase tracking-[0.4em]">ZACZNIJ ZARABIAĆ DZIŚ I ZBUDUJ SWOJE IMPERIUM</p>
                  </div>
                </div>
                <button className="neon-btn bg-white text-black px-12 py-6 rounded-2xl font-black text-[11px] uppercase tracking-widest hover:scale-110 active:scale-95 transition-all">
                  ROZPOCZNIJ NADAWANIE
                </button>
              </section>
            </motion.div>
          ) : (
            <motion.div 
              key="player"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="relative z-10 flex flex-col h-[calc(100vh-140px)]"
            >
              <nav className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-6">
                  <button onClick={() => setActiveStream(null)} className="p-4 rounded-2xl bg-white/5 border border-white/10 text-white/40 hover:text-white transition-all">
                    <ArrowLeft className="w-6 h-6" />
                  </button>
                  <div className="flex items-center gap-5">
                    <div className="relative w-14 h-14 rounded-2xl overflow-hidden border-2 border-hexxxo-purple">
                      <Image src={activeStream.avatar} alt={activeStream.name} fill className="object-cover" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-black text-white italic uppercase tracking-tighter flex items-center gap-3">
                        {activeStream.name} <div className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
                      </h2>
                      <div className="flex items-center gap-4 text-[10px] font-mono tracking-widest uppercase text-white/30">
                        <span className="flex items-center gap-2"><Users className="w-4 h-4 text-hexxxo-cyan" /> {activeStream.viewers}</span>
                        <span className="flex items-center gap-2"><Heart className="w-4 h-4 text-hexxxo-pink" /> 12.4k FOLLOW</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex gap-4">
                  <button className="neon-btn px-8 py-4 rounded-2xl bg-white/5 border border-white/10 text-[9px] font-black uppercase tracking-[0.2em] hover:bg-white/10 transition-all text-white">OBSERWUJ</button>
                  <button className="neon-btn px-10 py-4 rounded-2xl bg-linear-to-r from-hexxxo-pink to-hexxxo-purple text-white shadow-3xl text-[9px] font-black uppercase tracking-[0.2em] hover:scale-105 transition-all border-none">WYŚLIJ_PREZENT</button>
                </div>
              </nav>

              <div className="grow grid grid-cols-12 gap-8 overflow-hidden">
                <main className="col-span-12 lg:col-span-9 flex flex-col gap-6">
                  <div className="relative grow glass-card rounded-[3rem] overflow-hidden group border-none">
                    <StreamOverlay />
                    {showAuthOverlay && (
                      <div className="absolute inset-0 z-50 flex flex-col items-center justify-center backdrop-blur-3xl bg-black/80">
                         <div className="p-16 text-center space-y-10 max-w-xl">
                            <Lock className="w-20 h-20 text-hexxxo-pink mx-auto" />
                            <h3 className="text-5xl font-black text-white italic uppercase tracking-tighter">Limit_Darmowego_Podglądu</h3>
                            <p className="text-white/40 text-[10px] font-black uppercase tracking-[0.5em] leading-relaxed">ZAŁÓŻ_KONTO_ABY_OGLĄDAĆ_BEZ_LIMITÓW_CZASOWYCH_I_MIEĆ_DOSTĘP_DO_CZATU. POZOSTAŁO: {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}</p>
                            <div className="flex gap-4">
                              <Link href="/login" className="flex-1 bg-white text-black py-5 rounded-4xl font-black text-[11px] tracking-widest uppercase shadow-3xl">ZALOGUJ_SIĘ</Link>
                              <Link href="/register" className="flex-1 border border-white/20 text-white py-5 rounded-4xl font-black text-[11px] tracking-widest uppercase">DOŁĄCZ_DO_EKSMERYTU</Link>
                            </div>
                         </div>
                      </div>
                    )}
                    <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-6 px-10 py-4 bg-black/60 backdrop-blur-2xl rounded-2xl border border-white/10 translate-y-20 group-hover:translate-y-0 transition-transform duration-500">
                      <Play className="w-5 h-5 text-white fill-current" />
                      <div className="w-64 h-1 bg-white/10 rounded-full overflow-hidden">
                        <div className="w-1/3 h-full bg-hexxxo-pink" />
                      </div>
                      <span className="text-[9px] font-black text-white/40 uppercase tracking-widest">LIVE_4K_60FPS</span>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-4 gap-6">
                    {[
                      { l: "Bitrate", v: "18.5 Mbps", c: "text-cyan-400" },
                      { l: "Uptime", v: "01:24:12", c: "text-amber-500" },
                      { l: "Resolution", v: "3840x2160", c: "text-hexxxo-purple" },
                      { l: "Gifts_today", v: "4.2k Ż", c: "text-hexxxo-pink" },
                    ].map(s => (
                      <div key={s.l} className="glass-card p-6 rounded-[2.5rem] flex flex-col items-center border-none">
                        <span className="text-[8px] font-black text-white/20 uppercase tracking-[0.3em] mb-1">{s.l}</span>
                        <span className={`text-sm font-black italic tracking-tighter ${s.c}`}>{s.v}</span>
                      </div>
                    ))}
                  </div>
                </main>

                <aside className="col-span-12 lg:col-span-3 flex flex-col glass-card rounded-[3rem] overflow-hidden border-none">
                   <div className="p-8 border-b border-white/5 flex items-center justify-between">
                      <span className="text-[10px] font-black text-white uppercase tracking-[0.4em]">CZAT_WIDZÓW</span>
                      <Settings className="w-4 h-4 text-white/20" />
                   </div>
                   <div className="grow overflow-y-auto p-8 space-y-6 no-scrollbar text-[12px]">
                      {[
                        { u: "User88", m: "Wow, ale jakość! 🔥", c: "text-white/60" },
                        { u: "Admin", m: "Welcome to the room!", c: "text-hexxxo-purple" },
                        { u: "Tester", m: "Test message for chat", c: "text-white/40" },
                        { u: "VIP_Member", m: "Lecą żetony! 💎💎💎", c: "text-amber-500" },
                      ].map((m, i) => (
                        <div key={i} className="space-y-1">
                          <span className={`text-[9px] font-black uppercase tracking-widest ${m.c}`}>{m.u}</span>
                          <p className="text-white/80">{m.m}</p>
                        </div>
                      ))}
                   </div>
                   <div className="p-8 border-t border-white/5">
                      <div className="relative">
                        <input className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-6 pr-14 text-[11px] font-medium text-white focus:outline-none focus:border-hexxxo-pink transition-all" placeholder="Napisz wiadomość..." />
                        <ChevronRight className="absolute right-4 top-1/2 -translate-y-1/2 text-hexxxo-pink w-6 h-6" />
                      </div>
                   </div>
                </aside>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </DashboardLayout>
  );
}
