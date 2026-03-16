"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Heart, 
  Star, 
  MessageSquare, 
  Gift, 
  ShieldCheck, 
  MapPin, 
  Camera, 
  Video, 
  Lock,
  Instagram,
  Twitter,
  ChevronLeft,
  Verified
} from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import DashboardLayout from "@/components/DashboardLayout";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ModelProfilePage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("GALERIA");

  useEffect(() => {
    // GSAP Parallax & Reveals
    gsap.to(".profile-hero", {
      scrollTrigger: {
        trigger: ".profile-hero",
        start: "top top",
        end: "bottom top",
        scrub: true
      },
      y: 100,
      opacity: 0.5
    });

    gsap.from(".stat-card", {
      scrollTrigger: {
        trigger: ".stats-section",
        start: "top 80%"
      },
      y: 50,
      opacity: 0,
      stagger: 0.1,
      duration: 1,
      ease: "power4.out"
    });
  }, []);

  const model = {
    name: "Malwina_VIP",
    realName: "Malwina",
    age: 23,
    location: "Warszawa, PL",
    bio: "Modelka Premium & Streamerka. Kocham podróże, szybkie samochody i dobrą zabawę. Dołącz do mojego świata i poznaj mnie bliżej w strefie prywatnej. 🔥",
    rating: 4.9,
    followers: "12.4k",
    verified: true,
    online: true,
    tags: ["BRUNETKA", "TATUAŻE", "VIP_ONLY", "SHOWUP_TOP"],
    stats: [
      { label: "WIDZÓW_TOTAL", value: "1.2M" },
      { label: "PREZENTY", value: "45.2k" },
      { label: "REATING", value: "4.9/5" },
      { label: "AWARDED", value: "Top 10" },
    ],
    gallery: [
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&q=80&w=800",
    ],
    videos: [
      { title: "Summer Party", views: "12k", duration: "12:15" },
      { title: "Morning Routine", views: "45k", duration: "08:44" },
      { title: "Night Show", views: "88k", duration: "45:00" },
    ]
  };

  return (
    <DashboardLayout>
      <div className="relative min-h-screen bg-[#0a0a0f] text-white">
        
        {/* HERO SECTION */}
        <section className="profile-hero relative h-[70vh] w-full overflow-hidden">
          <Image 
            src={model.gallery[0]} 
            alt={model.name} 
            fill 
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-linear-to-t from-[#0a0a0f] via-[#0a0a0f]/20 to-transparent" />
          
          {/* Back Button */}
          <button 
            onClick={() => router.back()}
            className="absolute top-10 left-10 w-12 h-12 rounded-2xl bg-black/40 backdrop-blur-3xl border border-white/10 flex items-center justify-center text-white hover:bg-hexxxo-pink transition-all z-50"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Model Basic Info Overlay */}
          <div className="absolute bottom-20 left-16 right-16 flex items-end justify-between z-10">
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="px-4 py-1 rounded-full bg-hexxxo-pink text-white text-[10px] font-black uppercase tracking-widest italic flex items-center gap-2">
                  <Verified className="w-3 h-3" /> WERYFIKACJA_OK
                </div>
                {model.online && (
                  <div className="px-4 py-1 rounded-full bg-green-500 text-white text-[10px] font-black uppercase tracking-widest italic animate-pulse">
                    LIVE_NOW
                  </div>
                )}
              </div>
              
              <h1 className="text-8xl font-black italic uppercase tracking-tighter drop-shadow-[0_10px_40px_rgba(0,0,0,0.8)]">
                {model.name}
              </h1>

              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2 text-white/60">
                  <MapPin size={16} className="text-hexxxo-pink" />
                  <span className="text-xs font-black uppercase tracking-widest">{model.location}</span>
                </div>
                <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
                <div className="text-xs font-black text-white/60 uppercase tracking-widest">{model.age} LATA</div>
                <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
                <div className="flex items-center gap-2 text-yellow-400">
                  <Star size={16} fill="currentColor" />
                  <span className="text-sm font-black italic">{model.rating}</span>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <button className="px-10 py-5 rounded-2xl bg-white text-black font-black uppercase italic tracking-widest hover:scale-105 active:scale-95 transition-all shadow-3xl">
                SUPER_FOLLOW
              </button>
              <button className="w-16 h-16 rounded-2xl bg-hexxxo-pink text-white flex items-center justify-center shadow-pink-glow hover:scale-110 transition-all">
                <Heart className="w-7 h-7" />
              </button>
            </div>
          </div>
        </section>

        {/* CONTENT GRID */}
        <div className="px-16 grid grid-cols-12 gap-12 -mt-10 relative z-20">
          
          {/* LEFT: Sidebar Stats & Bio */}
          <div className="col-span-12 lg:col-span-4 space-y-10">
            <section className="glass-card rounded-[3rem] p-12 border-white/5 bg-linear-to-br from-[#2a1a4d]/30 via-[#3a1a6d]/10 to-[#0a0a0f]/0">
              <h3 className="text-xs font-black uppercase tracking-[0.4em] text-white/30 mb-8 border-b border-white/5 pb-4">MODELKA_MANIFESTO</h3>
              <p className="text-lg font-medium text-white/80 leading-relaxed italic mb-8">
                &ldquo;{model.bio}&rdquo;
              </p>
              
              <div className="flex flex-wrap gap-2">
                {model.tags.map(tag => (
                  <span key={tag} className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-[9px] font-black uppercase tracking-widest text-white/40 hover:text-hexxxo-pink hover:border-hexxxo-pink/30 transition-all cursor-default">
                    #{tag}
                  </span>
                ))}
              </div>
            </section>

            <section className="stats-section grid grid-cols-2 gap-4">
              {model.stats.map(stat => (
                <div key={stat.label} className="stat-card glass-card p-8 rounded-4xl border-white/5 flex flex-col items-center text-center group hover:border-hexxxo-cyan/50 transition-all">
                  <span className="text-[9px] font-black text-white/20 uppercase tracking-widest mb-2 group-hover:text-hexxxo-cyan transition-colors">{stat.label}</span>
                  <span className="text-2xl font-black italic uppercase tracking-tighter text-white">{stat.value}</span>
                </div>
              ))}
            </section>

            <section className="glass-card rounded-[3rem] p-10 border-white/5 space-y-8">
              <h3 className="text-xs font-black uppercase tracking-[0.4em] text-white/30">INTERAKCJA_GLOBAL</h3>
              <div className="space-y-4">
                <button className="w-full py-5 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-4 px-8 hover:bg-hexxxo-purple hover:text-white transition-all group">
                  <MessageSquare className="w-5 h-5 text-hexxxo-purple group-hover:text-white" />
                  <span className="text-[10px] font-black uppercase tracking-widest">Prywatny Czat (5 Ż / min)</span>
                </button>
                <button className="w-full py-5 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-4 px-8 hover:bg-hexxxo-pink hover:text-white transition-all group">
                  <Gift className="w-5 h-5 text-hexxxo-pink group-hover:text-white" />
                  <span className="text-[10px] font-black uppercase tracking-widest">Wyślij Prezent Premium</span>
                </button>
                <button className="w-full py-5 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-4 px-8 hover:bg-hexxxo-cyan hover:text-white transition-all group">
                  <Video className="w-5 h-5 text-hexxxo-cyan group-hover:text-white" />
                  <span className="text-[10px] font-black uppercase tracking-widest">Zamów Video Dedykowane</span>
                </button>
              </div>
            </section>

            <div className="flex justify-center gap-8 py-8 opacity-40">
              <Instagram className="w-6 h-6 hover:text-hexxxo-pink cursor-pointer transition-colors" />
              <Twitter className="w-6 h-6 hover:text-hexxxo-cyan cursor-pointer transition-colors" />
              <ShieldCheck className="w-6 h-6 hover:text-green-500 cursor-pointer transition-colors" />
            </div>
          </div>

          {/* RIGHT: Gallery & Feed Selection */}
          <div className="col-span-12 lg:col-span-8 space-y-12 pb-32">
            <div className="flex items-center gap-10 border-b border-white/5 pb-8">
              {["GALERIA", "FILMY", "WPISY", "SKLEP"].map(tab => (
                <button 
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`text-sm font-black uppercase tracking-[0.4em] italic relative transition-colors ${activeTab === tab ? "text-white" : "text-white/20"}`}
                >
                  {tab}
                  {activeTab === tab && (
                    <motion.div layoutId="tab-underline" className="absolute -bottom-8 left-0 right-0 h-1 bg-hexxxo-pink shadow-pink-glow" />
                  )}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="grid grid-cols-2 md:grid-cols-3 gap-6"
              >
                {activeTab === "GALERIA" && model.gallery.map((img, i) => (
                  <motion.div 
                    key={i}
                    whileHover={{ scale: 1.02 }}
                    className={`relative aspect-square rounded-4xl overflow-hidden border border-white/5 group cursor-pointer ${i === 2 ? "md:col-span-2 md:row-span-2 aspect-auto" : ""}`}
                  >
                    <Image src={img} alt="Gallery" fill className="object-cover transition-transform duration-1000 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-linear-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-60 transition-opacity" />
                    <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-all translate-y-4 group-hover:translate-y-0">
                      <Camera className="w-5 h-5 text-white" />
                    </div>
                  </motion.div>
                ))}

                {activeTab === "FILMY" && model.videos.map((vid, i) => (
                  <div key={i} className="col-span-1 border border-white/5 rounded-3xl overflow-hidden bg-white/5 group relative cursor-pointer">
                    <div className="aspect-video relative overflow-hidden">
                      <Image src={model.gallery[i % 3]} alt="vid" fill className="object-cover blur-xs group-hover:blur-0 transition-all duration-700" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center text-white group-hover:bg-hexxxo-pink transition-all">
                          <Lock className="w-6 h-6" />
                        </div>
                      </div>
                      <div className="absolute bottom-2 right-2 px-2 py-1 bg-black/60 rounded text-[8px] font-mono text-white/60">
                        {vid.duration}
                      </div>
                    </div>
                    <div className="p-6">
                      <h4 className="text-white font-black italic uppercase text-xs mb-2 tracking-widest">{vid.title}</h4>
                      <div className="flex justify-between items-center opacity-40">
                        <span className="text-[9px] font-black uppercase">{vid.views} WIDZÓW</span>
                        <div className="w-1.5 h-1.5 rounded-full bg-white" />
                        <span className="text-[9px] font-black uppercase">PREMIUM_CONTENT</span>
                      </div>
                    </div>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
