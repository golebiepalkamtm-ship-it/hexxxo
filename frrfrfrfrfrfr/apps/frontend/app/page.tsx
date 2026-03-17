"use client";

import React from "react";
import {
  Play,
  Heart,
  ChevronRight,
  MapPin,
  Activity,
  TrendingUp,
  MessageCircle,
  User,
  Wallet,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import DashboardLayout from "@/components/DashboardLayout";
import { useState, useEffect } from "react";
import {
  streamingService,
  classifiedsService,
  type Stream as APIStream,
} from "@/lib/api";

import { MatchOverlay } from "@/components/MatchOverlay";
import { type SwipeCard } from "@/lib/api";
import { HoloCard } from "@/components/ui/HoloCard";

// Dashboard Components
const SectionTitle = ({ title }: { title: string }) => (
  <div className="flex items-center gap-4 mb-6">
    <h2 className="text-transparent bg-clip-text bg-linear-to-r from-white to-white/40 text-sm font-black tracking-[0.2em] uppercase italic drop-shadow-[0_0_15px_rgba(255,255,255,0.4)]"> 
      {title}
    </h2>
    <div className="h-px grow bg-linear-to-r from-white/20 to-transparent" />
  </div>
);

const StreamCard = ({
  name,
  viewers,
  isPrivate = false,
  img,
}: {
  name: string;
  viewers: string;
  isPrivate?: boolean;
  img: string;
}) => (
  <Link href="/showup" className="block group">
    <HoloCard className="rounded-[2.5rem] border border-white/5 hover:border-hexxxo-purple/50">
      <div className="relative aspect-16/10 rounded-[2.2rem] overflow-hidden m-2">
        <Image
          src={img}
          className="object-cover transition-transform duration-1000 group-hover:scale-110 opacity-90 group-hover:opacity-100"
          alt={name}
          fill
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/80 via-hexxxo-purple/10 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

        {/* Live Preview Overlay (Simulated) */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-10">
          <div className="absolute inset-0 bg-hexxxo-pink/5 mix-blend-overlay" />
          <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(0,0,0,0.1)_3px)] bg-size-[100%_4px]" />
          <div className="absolute top-4 right-4 flex items-center gap-2 px-2.5 py-1 bg-rose-500/90 rounded-lg animate-pulse backdrop-blur-md border border-white/20">
            <div className="w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_8px_#fff]" />
            <span className="text-[8px] font-black text-white uppercase tracking-[0.2em]">
              LIVE_FEED
            </span>
          </div>
        </div>

        <div className="absolute top-4 left-4 flex gap-2">
          <span
            className={`px-3 py-1 rounded-xl text-[9px] font-black tracking-widest uppercase backdrop-blur-md border border-white/10 ${isPrivate ? "bg-hexxxo-purple/80 text-white shadow-[0_0_15px_rgba(188,19,254,0.4)]" : "bg-hexxxo-pink/80 text-white shadow-[0_0_15px_rgba(255,45,117,0.4)]"}`}
          >
            {isPrivate ? "PRIVATE" : "LIVE"}
          </span>
        </div>

        <div className="absolute bottom-4 left-4 flex items-center gap-2 bg-black/40 px-3 py-1.5 rounded-xl backdrop-blur-xl border border-white/10">
          <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse shadow-[0_0_8px_#22c55e]" />
          <span className="text-white text-[9px] font-black tracking-widest uppercase">
            {viewers} WIDZÓW
          </span>
        </div>

        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all scale-75 group-hover:scale-100">
          <div className="w-16 h-16 rounded-full bg-hexxxo-pink/90 flex items-center justify-center text-white shadow-[0_0_30px_rgba(255,45,117,0.5)]">
            <Play className="w-6 h-6 fill-current" />
          </div>
        </div>
      </div>
      <div className="p-6 bg-linear-to-b from-white/5 to-transparent border-t border-white/5 relative z-20">
        <div className="flex justify-between items-center">
          <div>
            <h4 className="text-white text-base font-black italic uppercase tracking-tighter mb-1 group-hover:text-hexxxo-pink transition-colors">
              {name}
            </h4>
            <div className="flex items-center gap-2">
              <Activity className="w-3 h-3 text-hexxxo-cyan animate-pulse" />
              <span className="text-hexxxo-cyan text-[9px] font-black tracking-[0.2em] uppercase">
                ULTRA HD STREAMING
              </span>
            </div>
          </div>
        </div>
      </div>
    </HoloCard>
  </Link>
);

import { DatingSwipe } from "@/components/DatingSwipe";

// Dashboard Components
// FeaturedBanner removed as it is no longer used in the new layout.

// GlobalStats removed as it is replaced by more optimized components in the sidebar.

const LiveStreamsSection = ({ 
  limit, 
  gridClasses = "grid-cols-2 md:grid-cols-4 lg:grid-cols-6",
  showTitle = true 
}: { 
  limit?: number; 
  gridClasses?: string;
  showTitle?: boolean;
}) => {
  const [streams, setStreams] = useState<APIStream[]>([]);

  useEffect(() => {
    const fetchStreams = async () => {
      try {
        const data = await streamingService.getStreams();
        setStreams(data || []);
      } catch (err) {
        console.error("Failed to fetch streams", err);
      }
    };
    fetchStreams();
  }, []);

  if (streams.length === 0) return null;

  const displayStreams = limit ? streams.slice(0, limit) : streams;

  return (
    <section className={showTitle ? "mb-12" : ""}>
      {showTitle && (
        <div className="flex items-center justify-between mb-8">
          <SectionTitle title="TOP LIVE STREAMS" />
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-hexxxo-purple shadow-[0_0_10px_rgba(188,19,254,0.8)]" />
            <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.8)]" />
            <div className="w-2 h-2 rounded-full bg-hexxxo-pink shadow-[0_0_10px_rgba(255,45,117,0.6)]" />
          </div>
        </div>
      )}

      <div className={`grid ${gridClasses} gap-6`}>
        {displayStreams.map((stream) => (
          <StreamCard
            key={stream.id}
            name={stream.title}
            viewers={String(stream.currentViewers)}
            isPrivate={stream.isPremium}
            img={stream.thumbnailUrl || ""}
          />
        ))}
      </div>
    </section>
  );
};

const EskortAdsSection = () => {
  interface Ad {
    name: string;
    price: string;
    img: string;
    city: string;
    type: string;
  }
  const [ads, setAds] = useState<Ad[]>([]);

  useEffect(() => {
    const fetchAds = async () => {
      try {
        const data = await classifiedsService.getAds();
        setAds(data);
      } catch (err) {
        console.error("Failed to fetch ads", err);
      }
    };
    fetchAds();
  }, []);

  if (ads.length === 0) return null;

  return (
    <section>
      <SectionTitle title="OSTATNIE OGŁOSZENIA ESKORT" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {ads.map((ad, idx) => (
          <Link
            key={idx}
            href={`/eskort/${ad.name.toLowerCase().replace(/\s+/g, "-")}`}
            className="block group"
          >
            <div className="glass-card rounded-[2.5rem] overflow-hidden relative aspect-16/10 border border-hexxxo-purple/20 hover:border-hexxxo-purple/50 transition-all duration-700">
              <Image
                src={ad.img}
                alt={ad.name}
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-110"
              />

              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-linear-to-t from-background via-background/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />
              <div className="absolute inset-0 shadow-[inset_0_0_60px_rgba(188,19,254,0.15),inset_0_0_80px_rgba(34,197,94,0.08)] pointer-events-none" />

              {/* Price Badge */}
              <div className="absolute top-6 right-6 z-10">
                <div className="bg-black/60 backdrop-blur-xl border border-white/20 px-4 py-2 rounded-2xl">
                  <span className="text-xl font-black text-white italic tracking-tighter block leading-none">
                    {ad.price}
                  </span>
                </div>
              </div>

              {/* Info Overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-2 group-hover:translate-y-0 transition-transform">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_10px_#22c55e]" />
                  <span className="text-[10px] font-black text-green-500 uppercase tracking-widest">
                    DOSTĘPNA TERAZ
                  </span>
                </div>
                <h4 className="text-2xl font-black text-white italic uppercase tracking-tighter mb-1 drop-shadow-lg group-hover:text-hexxxo-pink transition-colors">
                  {ad.name}
                </h4>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3 h-3 text-hexxxo-pink" />
                    <span className="text-[10px] font-black text-white/60 tracking-widest uppercase">
                      {ad.city}
                    </span>
                  </div>
                  <div className="w-px h-3 bg-white/20" />
                  <span className="text-[10px] font-mono text-hexxxo-cyan tracking-widest uppercase">
                    {ad.type}
                  </span>
                </div>
              </div>

              {/* Hover Arrow */}
              <div className="absolute bottom-8 right-8 w-12 h-12 rounded-2xl bg-hexxxo-pink flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all translate-x-4 group-hover:translate-x-0 shadow-[0_10px_20px_rgba(255,45,117,0.4)]">
                <ChevronRight className="w-6 h-6" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

// WalletSection removed as it is replaced by the Wallet Hub in the right sidebar.


const Footer = () => (
  <footer className="mt-40 border-t border-white/5 bg-black/40 backdrop-blur-3xl relative z-10">
    <div className="max-w-[1800px] mx-auto px-8 py-20">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-20">
        <div className="space-y-8">
          <div className="flex flex-col gap-6">
            <Image
              src="/logo-removebg-preview.png"
              alt="HEXXXO"
              width={200}
              height={60}
              className="object-contain transition-all duration-700 hover:drop-shadow-[0_0_30px_rgba(157,0,255,0.8)]"
              unoptimized
            />
            <p className="text-white/40 text-[12px] leading-relaxed max-w-xs uppercase tracking-widest font-bold">
              Najnowocześniejsza platforma rozrywkowa. Premium streaming, bezpieczne płatności i pełna anonimowość użytkowników szukających najwyższej jakości.
            </p>
          </div>
        </div>
        <div className="space-y-8">
          <h4 className="text-xs font-black text-white uppercase tracking-[0.5em] italic">PLATFORMA</h4>
          <ul className="space-y-4">
            {['ShowUp Live', 'EroDate Match', 'Eskort Classifieds', 'VIP Events'].map(link => (
              <li key={link}><Link href="#" className="text-[13px] font-black text-white/30 hover:text-hexxxo-pink uppercase tracking-tighter italic transition-all hover:translate-x-2 inline-block">{link}</Link></li>
            ))}
          </ul>
        </div>
        <div className="space-y-8">
          <h4 className="text-xs font-black text-white uppercase tracking-[0.5em] italic">SUPPORT</h4>
          <ul className="space-y-4">
            {['Privacy Policy', 'Terms of Service', 'Crypto Guide', 'Safety Center'].map(link => (
              <li key={link}><Link href="#" className="text-[13px] font-black text-white/30 hover:text-hexxxo-cyan uppercase tracking-tighter italic transition-all hover:translate-x-2 inline-block">{link}</Link></li>
            ))}
          </ul>
        </div>
        <div className="space-y-8">
          <h4 className="text-xs font-black text-white uppercase tracking-[0.5em] italic">NODES_STATUS</h4>
          <div className="p-8 rounded-4xl bg-white/5 border border-white/10 backdrop-blur-2xl space-y-6 group hover:border-green-500/30 transition-all duration-500">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-black text-white/40 uppercase tracking-widest">Network_Core</span>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_12px_#22c55e]" />
                <span className="text-[10px] font-black text-green-500 uppercase tracking-tighter">ONLINE</span>
              </div>
            </div>
            <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
              <div className="h-full w-[99%] bg-linear-to-r from-hexxxo-pink to-hexxxo-purple animate-pulse" />
            </div>
            <p className="text-[9px] font-mono text-white/20 uppercase tracking-[0.2em]">P2P_ENCRYPTION: ACTIVE</p>
          </div>
        </div>
      </div>
      <div className="mt-32 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-10">
        <span className="text-[11px] font-mono text-white/10 uppercase tracking-[1em]">© 2026 HEXXXO_ENTERPRISE_SYSTEM_V4.0. ALL_RIGHTS_RESERVED.</span>
        <div className="flex items-center gap-16">
          {['TELEGRAM', 'X_CORP', 'DISCORD'].map(social => (
            <span key={social} className="text-[12px] font-black text-white/20 hover:text-white cursor-pointer transition-colors font-mono tracking-[0.2em]">{social}</span>
          ))}
        </div>
      </div>
    </div>
  </footer>
);

export default function Home() {
  const [match, setMatch] = useState<{ isOpen: boolean; card: SwipeCard | null }>({
    isOpen: false,
    card: null,
  });

  return (
    <DashboardLayout>
      <MatchOverlay
        isOpen={match.isOpen}
        onClose={() => setMatch({ ...match, isOpen: false })}
        matchName={match.card?.name || ""}
        matchImg={match.card?.img || ""}
        userName="Ty"
        userImg="https://i.pravatar.cc/150?u=myuser"
      />
      
      <div className="relative min-h-full">
        <div className="max-w-[1800px] mx-auto px-4 lg:px-8 py-8 lg:py-20">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 relative z-10">
            
            {/* LEFT COLUMN - MASSIVE STATS & MATCH (col-span-3) */}
            <aside className="hidden lg:block lg:col-span-3 space-y-12">
              <section>
                <div className="flex items-center gap-4 mb-10">
                  <Activity className="w-6 h-6 text-hexxxo-cyan animate-pulse drop-shadow-[0_0_10px_#22d3ee]" />
                  <h2 className="text-sm font-black text-white uppercase tracking-[0.5em] italic drop-shadow-[0_0_20px_rgba(34,211,238,0.3)]">NETWORK_STATS</h2>
                </div>
                {/* GIGANTIC STATS */}
                <div className="grid grid-cols-1 gap-8">
                  {[
                    { label: "MODELKI ONLINE", value: "1,240", icon: Activity, color: "text-hexxxo-cyan", bg: "bg-hexxxo-cyan/10" },
                    { label: "WIDZÓW LIVE", value: "48.2k", icon: Play, color: "text-hexxxo-pink", bg: "bg-hexxxo-pink/10" },
                    { label: "TRANSAKCJE", value: "1.24 BTC", icon: Wallet, color: "text-hexxxo-purple", bg: "bg-hexxxo-purple/10" }
                  ].map((stat, i) => (
                    <HoloCard key={i} className="p-10 border-none bg-white/3 group hover:bg-white/5 transition-all duration-500 overflow-hidden rounded-4xl relative shadow-2xl">
                      <div className="luxury-card-glow opacity-20 group-hover:opacity-40 transition-opacity" />
                      <div className="relative z-10 flex flex-col gap-6">
                        <div className={`w-14 h-14 rounded-2xl ${stat.bg} ${stat.color} flex items-center justify-center border border-white/5 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-xl`}>
                          <stat.icon size={28} className="drop-shadow-[0_0_15px_currentColor]" />
                        </div>
                        <div>
                          <p className="text-[11px] font-black text-white/30 uppercase tracking-[0.4em] mb-2 group-hover:text-white/50 transition-colors">{stat.label}</p>
                          <p className="text-5xl font-black text-white italic tracking-tighter drop-shadow-sm group-hover:translate-x-1 transition-transform">{stat.value}</p>
                        </div>
                      </div>
                    </HoloCard>
                  ))}
                </div>
              </section>

              <section>
                <div className="flex items-center gap-4 mb-8">
                  <Heart className="w-6 h-6 text-hexxxo-pink animate-pulse" />
                  <h2 className="text-sm font-black text-white/40 uppercase tracking-[0.5em] italic">MATCHING_HUB</h2>
                </div>
                <HoloCard className="p-2 h-[500px] border-none rounded-4xl overflow-hidden shadow-2xl">
                  <DatingSwipe onMatch={(card) => {
                    if (Math.random() > 0.7) setMatch({ isOpen: true, card });
                  }} />
                </HoloCard>
              </section>
            </aside>

            {/* CENTER COLUMN - FEED & ADS (col-span-6) */}
            <main className="col-span-1 lg:col-span-6 space-y-16">
              
              {/* COMPACT STORIES IN FEED */}
              <section className="relative group/stories">
                <div className="flex items-center gap-5 pb-4 overflow-x-auto scrollbar-hide">
                  {[
                    { name: "Anastazja", img: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400", live: true },
                    { name: "Bella", img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400", live: true },
                    { name: "Kasia", img: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400", live: false },
                    { name: "Elena", img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400", live: true },
                    { name: "Maja", img: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400", live: false },
                    { name: "Zuzanna", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400", live: true },
                  ].map((story, i) => (
                    <Link key={i} href="/showup" className="group/reel shrink-0">
                      <div className="relative w-24 h-36 md:w-28 md:h-44 rounded-4xl overflow-hidden border border-white/10 transition-all duration-700 bg-white/5 shadow-lg group-hover/reel:border-hexxxo-pink/50">
                        <Image src={story.img} alt={story.name} fill className="object-cover transition-transform duration-1000 group-hover/reel:scale-110 opacity-70 group-hover/reel:opacity-100" />
                        <div className="absolute inset-0 bg-linear-to-t from-black/90 via-transparent to-transparent" />
                        {story.live && (
                          <div className="absolute top-3 left-3 px-2.5 py-1 bg-hexxxo-pink rounded-full border border-white/20 shadow-[0_0_15px_rgba(255,45,117,0.6)]">
                            <span className="text-[8px] font-black text-white uppercase leading-none tracking-tighter">LIVE</span>
                          </div>
                        )}
                        <p className="absolute bottom-4 left-4 right-4 text-[10px] font-black text-white uppercase italic truncate z-20 transition-all group-hover/reel:text-hexxxo-pink">{story.name}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>

              <EskortAdsSection />
              
              <section className="space-y-12">
                {[
                  {
                    user: "@anastazja_vip",
                    avatar: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=100",
                    time: "15 min temu",
                    content: "Nowy zestaw zdjęć już dostępny! Sprawdźcie mój profil dla pełnej galerii. Dziś wyjątkowa promocja na dostęp VIP! 💎 Poczuj luksus w najwyższej jakości.",
                    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600",
                    likes: 284,
                    comments: 47,
                  },
                  {
                    user: "@bella_lux",
                    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100",
                    time: "1 godz. temu",
                    content: "Dziś wieczorem największy LIVE tego miesiąca! Startujemy o 22:00. Będą niespodzianki, których nikt się nie spodziewa... 🔥 Rezerwuj żetony już teraz!",
                    image: "https://images.unsplash.com/photo-1496440737103-cd596325d314?w=600",
                    likes: 432,
                    comments: 89,
                  },
                ].map((post, i) => (
                  <HoloCard key={i} className="rounded-4xl overflow-hidden border-white/5 bg-white/2 shadow-2xl group/post">
                    <div className="p-8 flex items-center justify-between border-b border-white/5 bg-white/2">
                      <div className="flex items-center gap-5">
                        <div className="w-14 h-14 rounded-2xl overflow-hidden border-2 border-hexxxo-pink/30 group-hover/post:border-hexxxo-pink transition-colors">
                          <Image src={post.avatar} alt={post.user} width={56} height={56} className="object-cover" />
                        </div>
                        <div>
                          <h4 className="text-[14px] font-black text-white uppercase italic tracking-tighter leading-none transition-colors group-hover/post:text-hexxxo-pink">{post.user}</h4>
                          <p className="text-[11px] text-white/30 uppercase tracking-[0.2em] mt-2">{post.time}</p>
                        </div>
                      </div>
                      <button className="w-12 h-12 rounded-2xl bg-white/5 hover:bg-white/10 flex items-center justify-center transition-all group-hover/post:bg-hexxxo-pink/20">
                        <ChevronRight className="w-6 h-6 text-white/20 group-hover/post:text-white" />
                      </button>
                    </div>
                    <div className="px-10 py-8">
                      <p className="text-[15px] text-white/90 leading-relaxed font-medium">{post.content}</p>
                    </div>
                    {post.image && (
                      <div className="relative aspect-16/10 mx-8 mb-8 rounded-4xl overflow-hidden border border-white/5 shadow-2xl">
                        <div className="absolute inset-0 bg-linear-to-tr from-hexxxo-pink/10 via-transparent to-hexxxo-purple/10 pointer-events-none z-10" />
                        <Image src={post.image} alt="Post" fill className="object-cover transition-transform duration-[10s] group-hover/post:scale-105" />
                      </div>
                    )}
                    <div className="p-8 flex items-center gap-12 border-t border-white/5 bg-white/2">
                      <button className="flex items-center gap-4 group/action">
                        <Heart className="w-6 h-6 text-white/30 group-hover/action:text-hexxxo-pink group-hover/action:fill-hexxxo-pink transition-all duration-300" />
                        <span className="text-[13px] font-black text-white/30 group-hover/action:text-white uppercase tracking-widest">{post.likes}</span>
                      </button>
                      <button className="flex items-center gap-4 group/action">
                        <MessageCircle className="w-6 h-6 text-white/30 group-hover/action:text-hexxxo-purple transition-all duration-300" />
                        <span className="text-[13px] font-black text-white/30 group-hover/action:text-white uppercase tracking-widest">{post.comments}</span>
                      </button>
                    </div>
                  </HoloCard>
                ))}
              </section>
            </main>

            {/* RIGHT COLUMN - WALLET & UTILS (col-span-3) */}
            <aside className="hidden lg:block lg:col-span-3 space-y-12">
              <section>
                <div className="flex items-center gap-4 mb-8">
                  <Wallet className="w-6 h-6 text-hexxxo-purple animate-pulse drop-shadow-[0_0_10px_#bc13fe]" />
                  <h2 className="text-sm font-black text-white uppercase tracking-[0.5em] italic drop-shadow-[0_0_20px_rgba(188,19,254,0.3)]">USER_WALLET</h2>
                </div>
                <HoloCard className="p-10 border-none bg-linear-to-br from-hexxxo-purple/10 via-white/2 to-transparent rounded-4xl relative overflow-hidden group shadow-2xl">
                  <div className="luxury-card-glow opacity-30 group-hover:opacity-50 transition-opacity" />
                  <div className="relative z-10 space-y-10">
                    <div>
                      <span className="text-[11px] font-black text-white/20 uppercase tracking-[0.4em]">AVAILABLE_TOKENS</span>
                      <p className="text-6xl font-black text-white italic tracking-tighter mt-2 group-hover:text-hexxxo-purple transition-all duration-500">12,450</p>
                      <p className="text-[10px] font-mono text-white/10 mt-3 uppercase tracking-widest">ENCRYPTED_ASSETS_SECURED</p>
                    </div>
                    <button className="w-full py-6 bg-linear-to-r from-hexxxo-purple to-green-500 rounded-2xl text-[11px] font-black text-white uppercase tracking-[0.4em] shadow-[0_20px_40px_rgba(188,19,254,0.3)] hover:scale-[1.05] active:scale-95 transition-all duration-500 hover:shadow-hexxxo-purple/50">DEPOSIT_ASSETS</button>
                  </div>
                </HoloCard>
              </section>

              <section>
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-4">
                    <Play className="w-6 h-6 text-hexxxo-pink animate-pulse" />
                    <h2 className="text-sm font-black text-white uppercase tracking-[0.5em] italic">STREAMING_PROFILES</h2>
                  </div>
                  <Link href="/showup" className="text-[11px] font-black text-hexxxo-pink uppercase tracking-widest hover:text-white transition-colors">VIEW_ALL</Link>
                </div>
                <HoloCard className="p-8 space-y-8 border-none bg-white/3 rounded-4xl shadow-2xl">
                  <LiveStreamsSection showTitle={false} gridClasses="grid-cols-1 gap-8" limit={3} />
                </HoloCard>
              </section>

              <section>
                <div className="flex items-center gap-4 mb-8">
                  <TrendingUp className="w-6 h-6 text-green-500 animate-pulse" />
                  <h2 className="text-sm font-black text-white/40 uppercase tracking-[0.5em] italic">TRENDING_NOW</h2>
                </div>
                <HoloCard className="p-12 space-y-8 border-none bg-white/3 rounded-4xl overflow-hidden shadow-2xl">
                  <div className="luxury-card-glow opacity-5" />
                  {[
                    { tag: "#warszawa_vip", count: "2.4k", color: "text-hexxxo-pink" },
                    { tag: "#crypto_exclusive", count: "1.8k", color: "text-hexxxo-purple" },
                    { tag: "#hexxxo_live", count: "1.2k", color: "text-hexxxo-cyan" },
                  ].map((trend, i) => (
                    <div key={i} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0 hover:translate-x-3 transition-all duration-500 cursor-pointer group">
                      <span className={`text-[14px] font-black ${trend.color} uppercase italic group-hover:text-white transition-colors`}>{trend.tag}</span>
                      <span className="text-[11px] font-mono text-white/10 tracking-widest">{trend.count}</span>
                    </div>
                  ))}
                </HoloCard>
              </section>
            </aside>

          </div>
        </div>

        <Footer />

        {/* MOBILE NAVIGATION */}
        <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-background/95 backdrop-blur-3xl border-t border-white/10 z-100 px-4 py-5 shadow-[0_-20px_40px_rgba(0,0,0,0.5)]">
          <div className="flex items-center justify-around">
            {[
              { icon: Activity, label: "Home", href: "/" },
              { icon: Play, label: "Live", href: "/showup" },
              { icon: Heart, label: "Match", href: "/erodate" },
              { icon: MessageCircle, label: "Chat", href: "/messages" },
              { icon: User, label: "Me", href: "/profile" },
            ].map((item) => (
              <Link key={item.href} href={item.href} className="flex flex-col items-center gap-2 group">
                <item.icon className="w-7 h-7 text-white/40 group-hover:text-hexxxo-pink transition-all duration-300 group-active:scale-90" />
                <span className="text-[9px] font-black text-white/40 uppercase tracking-widest leading-none">{item.label}</span>
              </Link>
            ))}
          </div>
        </nav>
      </div>
    </DashboardLayout>
  );
}


