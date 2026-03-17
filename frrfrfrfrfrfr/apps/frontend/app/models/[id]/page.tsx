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

import { datingService, type Profile } from "@/lib/api";
import { useParams } from "next/navigation";

export default function ModelProfilePage() {
  const router = useRouter();
  const params = useParams();
  const id = params?.id as string;
  
  const [activeTab, setActiveTab] = useState("GALERIA");
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      if (!id) return;
      setLoading(true);
      try {
        const data = await datingService.getProfileById(id);
        setProfile(data);
      } catch (err) {
        console.error("Failed to fetch profile", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, [id]);

  useEffect(() => {
    if (loading || !profile) return;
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
  }, [loading, profile]);

  if (loading) return (
    <DashboardLayout>
      <div className="flex flex-col items-center justify-center min-h-screen bg-[#0a0a0f]">
        <div className="w-20 h-20 border-4 border-hexxxo-purple border-t-transparent rounded-full animate-spin" />
        <p className="mt-8 text-white/40 font-black uppercase tracking-[0.4em]">Autoryzacja_Dostępu_Premium...</p>
      </div>
    </DashboardLayout>
  );

  if (!profile) return (
    <DashboardLayout>
      <div className="flex flex-col items-center justify-center min-h-screen bg-[#0a0a0f]">
        <p className="text-white/40 font-black uppercase tracking-[0.4em]">PROFIL_NIE_ZNALEZIONY</p>
        <button onClick={() => router.back()} className="mt-8 px-8 py-3 bg-white/5 border border-white/10 rounded-xl text-[10px] font-black uppercase text-white hover:bg-white/10 transition-all">POWRÓT</button>
      </div>
    </DashboardLayout>
  );

  // Map profile to some display fields if names differ
  const model = {
    name: profile.full_name || "Nieznana",
    realName: profile.full_name || "",
    age: profile.age || 21,
    location: profile.location || "Polska",
    bio: profile.bio || "Brak opisu.",
    rating: 4.9,
    followers: "12.4k",
    verified: true,
    online: true,
    tags: profile.interests || ["PREMIUM", "VIP"],
    stats: [
      { label: "WIDZÓW_TOTAL", value: "1.2M" },
      { label: "PREZENTY", value: "45.2k" },
      { label: "REATING", value: "4.9/5" },
      { label: "AWARDED", value: "Top 10" },
    ],
    gallery: profile.photos || [
       profile.avatar_url || "https://picsum.photos/seed/default/800/1200"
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
        <section className="profile-hero relative h-[50vh] sm:h-[60vh] lg:h-[70vh] w-full overflow-hidden">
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
            className="absolute top-4 left-4 sm:top-6 sm:left-6 lg:top-10 lg:left-10 w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-black/40 backdrop-blur-3xl border border-white/10 flex items-center justify-center text-white hover:bg-hexxxo-pink transition-all z-50"
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>

          {/* Model Basic Info Overlay */}
          <div className="absolute bottom-6 left-4 right-4 sm:bottom-12 sm:left-8 sm:right-8 lg:bottom-20 lg:left-16 lg:right-16 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 sm:gap-0 z-10">
            <div className="space-y-3 sm:space-y-4 lg:space-y-6">
              <div className="flex items-center gap-2 sm:gap-3 lg:gap-4 flex-wrap">
                <div className="px-3 sm:px-4 py-1 rounded-full bg-hexxxo-pink text-white text-[8px] sm:text-[10px] font-black uppercase tracking-wider sm:tracking-widest italic flex items-center gap-1.5 sm:gap-2">
                  <Verified className="w-2.5 h-2.5 sm:w-3 sm:h-3" /> WERYFIKACJA_OK
                </div>
                {model.online && (
                  <div className="px-3 sm:px-4 py-1 rounded-full bg-green-500 text-white text-[8px] sm:text-[10px] font-black uppercase tracking-wider sm:tracking-widest italic animate-pulse">
                    LIVE_NOW
                  </div>
                )}
              </div>
              
              <h1 className="text-4xl sm:text-6xl lg:text-8xl font-black italic uppercase tracking-tighter drop-shadow-[0_10px_40px_rgba(0,0,0,0.8)]">
                {model.name}
              </h1>

              <div className="flex items-center gap-3 sm:gap-4 lg:gap-6 flex-wrap">
                <div className="flex items-center gap-1.5 sm:gap-2 text-white/60">
                  <MapPin size={14} className="text-hexxxo-pink sm:w-4 sm:h-4" />
                  <span className="text-[10px] sm:text-xs font-black uppercase tracking-wide sm:tracking-widest">{model.location}</span>
                </div>
                <div className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-white/20" />
                <div className="text-[10px] sm:text-xs font-black text-white/60 uppercase tracking-wide sm:tracking-widest">{model.age} LATA</div>
                <div className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-white/20" />
                <div className="flex items-center gap-1.5 sm:gap-2 text-yellow-400">
                  <Star size={14} fill="currentColor" className="sm:w-4 sm:h-4" />
                  <span className="text-xs sm:text-sm font-black italic">{model.rating}</span>
                </div>
              </div>
            </div>

            <div className="flex gap-2 sm:gap-3 lg:gap-4 w-full sm:w-auto">
              <button className="flex-1 sm:flex-none premium-button text-[9px] sm:text-[10px] lg:text-[11px]">
                SUPER_FOLLOW
              </button>
              <button className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-xl sm:rounded-2xl bg-hexxxo-pink text-white flex items-center justify-center shadow-pink-glow hover:scale-110 transition-all">
                <Heart className="w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7" />
              </button>
            </div>
          </div>
        </section>

        {/* CONTENT GRID */}
        <div className="px-4 sm:px-8 lg:px-16 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 -mt-6 sm:-mt-8 lg:-mt-10 relative z-20 pb-8">
          
          {/* LEFT: Sidebar Stats & Bio */}
          <div className="col-span-1 lg:col-span-4 space-y-6 lg:space-y-10">
            <section className="neon-glass p-6 sm:p-8 lg:p-12">
              <h3 className="text-[10px] sm:text-xs font-black uppercase tracking-[0.3em] sm:tracking-[0.4em] text-white/30 mb-4 sm:mb-6 lg:mb-8 border-b border-white/5 pb-3 sm:pb-4">MODELKA_MANIFESTO</h3>
              <p className="text-sm sm:text-base lg:text-lg font-medium text-white/80 leading-relaxed italic mb-4 sm:mb-6 lg:mb-8">
                &ldquo;{model.bio}&rdquo;
              </p>
              
              <div className="flex flex-wrap gap-1.5 sm:gap-2">
                {model.tags.map((tag: string) => (
                  <span key={tag} className="px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg bg-white/5 border border-white/10 text-[8px] sm:text-[9px] font-black uppercase tracking-wide sm:tracking-widest text-white/40 hover:text-hexxxo-pink hover:border-hexxxo-pink/30 transition-all cursor-default">
                    #{tag}
                  </span>
                ))}
              </div>
            </section>

            <section className="stats-section grid grid-cols-2 gap-3 sm:gap-4">
              {model.stats.map(stat => (
                <div key={stat.label} className="stat-card luxury-card p-4 sm:p-6 lg:p-8 flex flex-col items-center text-center group">
                  <span className="text-[8px] sm:text-[9px] font-black text-white/20 uppercase tracking-wide sm:tracking-widest mb-1 sm:mb-2 group-hover:text-hexxxo-cyan transition-colors">{stat.label}</span>
                  <span className="text-lg sm:text-xl lg:text-2xl font-black italic uppercase tracking-tighter text-white">{stat.value}</span>
                </div>
              ))}
            </section>

            <section className="neon-glass p-6 sm:p-8 lg:p-10 space-y-4 sm:space-y-6 lg:space-y-8">
              <h3 className="text-[10px] sm:text-xs font-black uppercase tracking-[0.3em] sm:tracking-[0.4em] text-white/30">INTERAKCJA_GLOBAL</h3>
              <div className="space-y-3 sm:space-y-4">
                <button className="w-full py-3 sm:py-4 lg:py-5 rounded-xl sm:rounded-2xl bg-white/5 border border-white/10 flex items-center gap-3 sm:gap-4 px-4 sm:px-6 lg:px-8 hover:bg-hexxxo-purple hover:text-white transition-all group">
                  <MessageSquare className="w-4 h-4 sm:w-5 sm:h-5 text-hexxxo-purple group-hover:text-white" />
                  <span className="text-[9px] sm:text-[10px] font-black uppercase tracking-wide sm:tracking-widest">Prywatny Czat (5 Ż / min)</span>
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
          <div className="col-span-1 lg:col-span-8 space-y-6 sm:space-y-8 lg:space-y-12">
            <div className="flex items-center gap-4 sm:gap-6 lg:gap-10 border-b border-white/5 pb-4 sm:pb-6 lg:pb-8 overflow-x-auto no-scrollbar">
              {["GALERIA", "FILMY", "WPISY", "SKLEP"].map(tab => (
                <button 
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`text-[10px] sm:text-xs lg:text-sm font-black uppercase tracking-[0.2em] sm:tracking-[0.3em] lg:tracking-[0.4em] italic relative transition-colors whitespace-nowrap ${activeTab === tab ? "text-white" : "text-white/20"}`}
                >
                  {tab}
                  {activeTab === tab && (
                    <motion.div layoutId="tab-underline" className="absolute -bottom-4 sm:-bottom-6 lg:-bottom-8 left-0 right-0 h-0.5 sm:h-1 bg-hexxxo-pink shadow-pink-glow" />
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
                className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 lg:gap-6"
              >
                {activeTab === "GALERIA" && model.gallery.map((img: string, i: number) => (
                  <motion.div 
                    key={i}
                    whileHover={{ scale: 1.02 }}
                    className={`relative aspect-square rounded-2xl sm:rounded-3xl lg:rounded-4xl overflow-hidden border border-white/5 group cursor-pointer ${i === 2 ? "md:col-span-2 md:row-span-2 aspect-auto" : ""}`}
                  >
                    <Image src={img} alt="Gallery" fill className="object-cover transition-transform duration-1000 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-linear-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-60 transition-opacity" />
                    <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-all translate-y-4 group-hover:translate-y-0">
                      <Camera className="w-5 h-5 text-white" />
                    </div>
                  </motion.div>
                ))}

                {activeTab === "FILMY" && model.videos.map((vid: { title: string; duration: string; views: string }, i: number) => (
                  <div key={i} className="col-span-1 border border-white/5 rounded-2xl sm:rounded-3xl overflow-hidden bg-white/5 group relative cursor-pointer">
                    <div className="aspect-video relative overflow-hidden">
                      <Image src={model.gallery[i % model.gallery.length]} alt="vid" fill className="object-cover blur-xs group-hover:blur-0 transition-all duration-700" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center text-white group-hover:bg-hexxxo-pink transition-all">
                          <Lock className="w-6 h-6" />
                        </div>
                      </div>
                      <div className="absolute bottom-2 right-2 px-2 py-1 bg-black/60 rounded text-[8px] font-mono text-white/60">
                        {vid.duration}
                      </div>
                    </div>
                    <div className="p-4 sm:p-5 lg:p-6">
                      <h4 className="text-white font-black italic uppercase text-[10px] sm:text-xs mb-1.5 sm:mb-2 tracking-wide sm:tracking-widest">{vid.title}</h4>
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
