"use client";

import React from "react";
import {
  Play,
  Heart,
  ChevronRight,
  MapPin,
  Activity,
  Sparkles,
  TrendingUp,
  MessageCircle,
  User,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import DashboardLayout from "@/components/DashboardLayout";
import { useState, useEffect } from "react";
import {
  systemService,
  streamingService,
  classifiedsService,
  billingService,
} from "@/lib/api";
import * as Icons from "lucide-react";
import { MatchOverlay } from "@/components/MatchOverlay";
import { type SwipeCard } from "@/lib/api";
import { NeonGlassCard } from "@/components/NeonGlassCard";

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
    <NeonGlassCard className="rounded-[2.5rem] overflow-hidden cursor-pointer border border-white/5 hover:border-hexxxo-purple/50 transition-all duration-700">
      <div className="relative aspect-16/10">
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
      <div className="p-6 bg-linear-to-b from-white/5 to-transparent border-t border-white/5">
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
    </NeonGlassCard>
  </Link>
);

import { DatingSwipe } from "@/components/DatingSwipe";

// Dashboard Components
const FeaturedBanner = () => (
  <NeonGlassCard className="col-span-12 mb-12 relative h-[450px] rounded-[3.5rem] overflow-hidden group border-none">
    <Image
      src="/baner.webp"
      alt="Premium Banner"
      fill
      className="object-cover object-[50%_15%] transition-transform duration-[20s] group-hover:scale-110"
    />
    <div className="absolute inset-0 bg-linear-to-r from-black via-black/40 to-transparent z-10" />
    <div className="absolute inset-0 bg-linear-to-t from-background via-transparent to-transparent opacity-60 z-10" />

    {/* Banner Content */}
    <div className="absolute inset-x-0 bottom-0 p-16 flex flex-col items-start gap-6 z-20">
      <div className="flex items-center gap-3 bg-hexxxo-pink/20 border border-hexxxo-pink/40 px-4 py-2 rounded-2xl backdrop-blur-xl">
        <Sparkles className="w-4 h-4 text-hexxxo-pink animate-pulse" />
        <span className="text-[10px] font-black text-white uppercase tracking-[0.3em]">
          PREMIUM EVENT LIVE
        </span>
      </div>
      <h2 className="text-7xl font-black text-white italic uppercase tracking-tighter leading-none max-w-2xl drop-shadow-2xl">
        MALWINA <span className="text-hexxxo-pink">VIP</span> <br />
        <span className="text-hexxxo-cyan">EXCLUSIVE</span> SHOW
      </h2>
      <p className="text-white/40 text-sm font-medium uppercase tracking-[0.2em] max-w-md">
        Dołącz do najbardziej wyczekiwanego wydarzenia sezonu. Tylko dla
        posiadaczy karty GOLD VIP.
      </p>
      <div className="flex items-center gap-6 mt-4">
        <button className="bg-white text-black px-10 py-5 rounded-4xl font-black text-[11px] tracking-[0.3em] uppercase hover:scale-105 active:scale-95 transition-all shadow-2xl">
          REZERWUJ MIEJSCE
        </button>
        <div className="flex -space-x-4">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="w-10 h-10 rounded-full border-2 border-background overflow-hidden relative grayscale hover:grayscale-0 transition-all"
            >
              <Image src={`https://i.pravatar.cc/100?u=${i}`} alt="user" fill />
            </div>
          ))}
          <div className="w-10 h-10 rounded-full bg-white/10 border-2 border-background flex items-center justify-center text-[10px] font-bold text-white/40 backdrop-blur-xl">
            +42k
          </div>
        </div>
      </div>
    </div>
  </NeonGlassCard>
);

const defaultStats = [
  {
    label: "MODELKI ONLINE",
    value: "1,240",
    icon: "Activity",
    color: "hexxxo-cyan",
  },
  {
    label: "WIDZÓW LIVE",
    value: "48.2k",
    icon: "Play",
    color: "hexxxo-pink",
  },
  {
    label: "TRANSAKCJE BTC",
    value: "1.24 BTC",
    icon: "Wallet",
    color: "hexxxo-purple",
  },
  {
    label: "ZADOWOLENIE",
    value: "99.8%",
    icon: "Heart",
    color: "emerald-400",
  },
];

const GlobalStats = () => {
  const [stats, setStats] = useState<typeof defaultStats>([]);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await systemService.getStats();
        setStats(data);
      } catch (err) {
        console.warn("Using default stats due to API error", err);
        setStats(defaultStats);
      }
    };
    fetchStats();
  }, []);

  return (
    <div className="grid grid-cols-4 gap-6 mb-12 col-span-12">
      {stats.map((stat, i) => {
        const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[stat.icon] || Icons.Activity;
        return (
          <NeonGlassCard
            key={i}
            className="rounded-4xl p-8 transition-all group overflow-hidden"
          >
            <div
              className="absolute -right-4 -bottom-4 opacity-5 group-hover:opacity-10 transition-opacity z-0"
            >
              <Icon size={120} />
            </div>
            <p className="text-[9px] font-black text-white/30 uppercase tracking-[0.3em] mb-4">
              {stat.label}
            </p>
            <div className="flex items-end gap-3">
              <span className="text-4xl font-black text-white italic tracking-tighter leading-none">
                {stat.value}
              </span>
              <div
                className={`w-1.5 h-1.5 rounded-full mb-1 animate-pulse shadow-[0_0_8px_currentColor]`}
                style={{
                  color: stat.color.startsWith("#")
                    ? stat.color
                    : `var(--color-${stat.color})`,
                  backgroundColor: "currentColor",
                }}
              />
            </div>
          </NeonGlassCard>
        );
      })}
    </div>
  );
};

const LiveStreamsSection = () => {
  interface Stream {
    id: number;
    name: string;
    viewers: string;
    isPrivate?: boolean;
    img: string;
  }
  const [streams, setStreams] = useState<Stream[]>([]);

  useEffect(() => {
    const fetchStreams = async () => {
      try {
        const data = await streamingService.getStreams();
        setStreams(data);
      } catch (err) {
        console.error("Failed to fetch streams", err);
      }
    };
    fetchStreams();
  }, []);

  return (
    <section>
      <div className="flex items-center justify-between mb-8">
        <SectionTitle title="TOP LIVE STREAMS" />
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-hexxxo-purple shadow-[0_0_10px_rgba(188,19,254,0.8)]" />
          <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.8)]" />
          <div className="w-2 h-2 rounded-full bg-hexxxo-pink shadow-[0_0_10px_rgba(255,45,117,0.6)]" />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-8">
        {streams.map((stream) => (
          <StreamCard
            key={stream.id}
            name={stream.name}
            viewers={stream.viewers}
            isPrivate={stream.isPrivate}
            img={stream.img}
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

const WalletSection = () => {
  interface WalletData {
    tokens: number;
    btc: number;
  }
  const [wallet, setWallet] = useState<WalletData | null>(null);

  useEffect(() => {
    const fetchWallet = async () => {
      try {
        const data = await billingService.getWallet();
        setWallet({ tokens: data.tokens || 0, btc: data.btc || 0 });
      } catch (err) {
        console.error("Failed to fetch wallet", err);
      }
    };
    fetchWallet();
  }, []);

  if (!wallet) return null;

  return (
    <section>
      <SectionTitle title="MÓJ PORTFEL" />
      <NeonGlassCard className="rounded-[3rem] p-10 space-y-10 overflow-hidden group">

        <div className="grid grid-cols-1 gap-10 relative z-10">
          <div className="flex items-center justify-between">
            <div className="space-y-2">
              <span className="text-[10px] font-black text-white/30 tracking-widest uppercase block">
                ŻETONY:
              </span>
              <span className="text-5xl font-black text-white italic tracking-tighter block drop-shadow-[0_0_30px_rgba(188,19,254,0.4)] transition-all group-hover:text-hexxxo-purple">
                {wallet.tokens}
              </span>
            </div>
            <Link href="/wallet">
              <button className="bg-linear-to-r from-hexxxo-purple to-green-500 text-white px-8 py-4 rounded-2xl font-black text-[10px] tracking-widest uppercase shadow-[0_10px_30px_rgba(188,19,254,0.3)] hover:scale-105 transition-transform active:scale-95 border border-hexxxo-purple/30">
                DOŁADUJ / WYPŁAĆ
              </button>
            </Link>
          </div>

          <div className="flex items-center justify-between pt-6 border-t border-white/5">
            <div className="space-y-2">
              <span className="text-[10px] font-black text-white/30 tracking-widest uppercase block">
                BTC:
              </span>
              <span className="text-4xl font-black text-white/90 italic tracking-tighter block drop-shadow-[0_0_20px_rgba(0,243,255,0.3)]">
                {wallet.btc}
              </span>
            </div>
            <Link href="/wallet">
              <button className="bg-white/10 hover:bg-green-500 hover:text-black border border-green-500/30 px-8 py-4 rounded-2xl font-black text-[10px] tracking-widest uppercase transition-all shadow-lg text-white">
                BTC EXCHANGE
              </button>
            </Link>
          </div>
        </div>

        <div className="pt-10 flex items-center justify-between relative z-10">
          <span className="text-[10px] font-mono text-white/20 tracking-widest uppercase">
            KRYPTO PŁATNOŚCI:
          </span>
          <div className="flex items-center gap-3 bg-green-500/10 border border-green-500/20 px-4 py-2 rounded-full">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_10px_rgba(34,197,94,1)]" />
            <span className="text-[10px] font-black text-green-500 uppercase tracking-widest">
              BITCOIN
            </span>
          </div>
        </div>
      </NeonGlassCard>
    </section>
  );
};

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

        {/* 3-COLUMN LAYOUT: Main Feed Center */}
        <div className="max-w-[1800px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 px-4 lg:px-8 py-8 relative z-10">
          
          {/* MAIN FEED - CENTER (col-span-6) */}
          <div className="col-span-1 lg:col-span-6 space-y-8">
            
            {/* STORY BAR */}
            <section>
              <div className="flex items-center gap-3 mb-6">
                <Sparkles className="w-5 h-5 text-hexxxo-pink animate-pulse drop-shadow-[0_0_8px_rgba(255,45,117,0.4)]" />
                <h2 className="text-[11px] font-black text-white/60 uppercase tracking-[0.3em] italic">RELACJE NA ŻYWO</h2>
              </div>
              <NeonGlassCard className="flex gap-4 overflow-x-auto pb-4 custom-scrollbar p-4 border-none">
                {[
                  { name: "Anastazja", img: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=200", live: true },
                  { name: "Bella", img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200", live: true },
                  { name: "Kasia", img: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=200", live: false },
                  { name: "Elena", img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200", live: true },
                  { name: "Maja", img: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=200", live: false },
                ].map((story, i) => (
                  <Link key={i} href="/showup" className="flex-shrink-0 group cursor-pointer relative z-10">
                    <div className={`w-20 h-20 rounded-2xl overflow-hidden border-2 transition-all ${
                      story.live ? "border-hexxxo-pink shadow-[0_0_20px_rgba(255,45,117,0.4)] animate-pulse" : "border-white/20"
                    }`}>
                      <Image src={story.img} alt={story.name} width={80} height={80} className="object-cover group-hover:scale-110 transition-transform" />
                    </div>
                    <p className="text-[9px] font-black text-white/60 uppercase text-center mt-2 truncate w-20">{story.name}</p>
                  </Link>
                ))}
              </NeonGlassCard>
            </section>

            {/* POST CARDS - INFINITE SCROLL FEED */}
            <section className="space-y-6">

              {[
                {
                  user: "@anastazja_vip",
                  avatar: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=100",
                  time: "15 min temu",
                  content: "Nowy zestaw zdjęć już dostępny! Sprawdźcie mój profil",
                  image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600",
                  likes: 284,
                  comments: 47,
                },
                {
                  user: "@bella_lux",
                  avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100",
                  time: "1 godz. temu",
                  content: "Dziś wieczorem LIVE stream o 20:00! Nie przegapcie ",
                  image: "https://images.unsplash.com/photo-1496440737103-cd596325d314?w=600",
                  likes: 432,
                  comments: 89,
                },
                {
                  user: "@kasia_gold",
                  avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100",
                  time: "3 godz. temu",
                  content: "Dziękuję za wsparcie! Osiągnęłam 10k obserwujących ",
                  image: null,
                  likes: 891,
                  comments: 156,
                },
              ].map((post, i) => (
                <NeonGlassCard key={i} className="rounded-3xl overflow-hidden transition-all border-none">
                  <div className="p-6 flex items-center gap-4 bg-gradient-to-r from-hexxxo-purple/5 to-transparent">
                    <div className="w-12 h-12 rounded-xl overflow-hidden border border-white/10">
                      <Image src={post.avatar} alt={post.user} width={48} height={48} className="object-cover" />
                    </div>
                    <div className="grow">
                      <h4 className="text-[12px] font-black text-white uppercase italic">{post.user}</h4>
                      <p className="text-[9px] text-white/40 font-mono">{post.time}</p>
                    </div>
                    <button className="p-2 rounded-xl bg-white/5 hover:bg-white/10 transition-all">
                      <ChevronRight className="w-4 h-4 text-white/40" />
                    </button>
                  </div>
                  <div className="px-6 pb-4">
                    <p className="text-[13px] text-white/80 leading-relaxed">{post.content}</p>
                  </div>
                  {post.image && (
                    <div className="relative aspect-video">
                      <Image src={post.image} alt="Post" fill className="object-cover" />
                    </div>
                  )}
                  <div className="p-6 flex items-center gap-6 border-t border-hexxxo-purple/15 bg-gradient-to-r from-hexxxo-purple/3 to-green-500/5">
                    <button className="flex items-center gap-2 group">
                      <Heart className="w-5 h-5 text-white/40 group-hover:text-hexxxo-pink group-hover:fill-hexxxo-pink group-hover:drop-shadow-[0_0_6px_rgba(255,45,117,0.5)] transition-all" />
                      <span className="text-[11px] font-black text-white/60 group-hover:text-hexxxo-pink">{post.likes}</span>
                    </button>
                    <button className="flex items-center gap-2 group">
                      <MessageCircle className="w-5 h-5 text-white/40 group-hover:text-hexxxo-purple group-hover:drop-shadow-[0_0_6px_rgba(188,19,254,0.5)] transition-all" />
                      <span className="text-[11px] font-black text-white/60 group-hover:text-hexxxo-purple">{post.comments}</span>
                    </button>
                  </div>
                </NeonGlassCard>
              ))}
            </section>

            {/* ESKORT ADS */}
            <EskortAdsSection />
          </div>

          {/* RIGHT SIDEBAR - TRENDS & SUGGESTIONS (col-span-3) */}
          <div className="col-span-1 lg:col-span-3 space-y-8">
            
            {/* TOP LIVE NOW */}
            <section>
              <div className="flex items-center gap-3 mb-6">
                <Play className="w-5 h-5 text-hexxxo-purple animate-pulse drop-shadow-[0_0_8px_rgba(188,19,254,0.4)]" />
                <h2 className="text-[11px] font-black text-white/60 uppercase tracking-[0.3em] italic">POPULARNE NA ŻYWO</h2>
              </div>
              <NeonGlassCard className="space-y-4 p-4 border-none">
                {[
                  { name: "@marta_w", viewers: "1,234", img: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=300" },
                  { name: "@ania_stream", viewers: "856", img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300" },
                  { name: "@julia_live", viewers: "432", img: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=300" },
                ].map((live, i) => (
                  <Link key={i} href="/showup" className="block group relative z-10">
                    <div className="glass-card rounded-2xl overflow-hidden transition-all border-white/5 group-hover:border-hexxxo-pink/30">
                      <div className="relative aspect-video">
                        <Image src={live.img} alt={live.name} fill className="object-cover group-hover:scale-105 transition-transform" />
                        <div className="absolute top-3 left-3 px-3 py-1 bg-rose-500/90 rounded-lg flex items-center gap-2 backdrop-blur-md">
                          <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                          <span className="text-[8px] font-black text-white uppercase">LIVE</span>
                        </div>
                        <div className="absolute bottom-3 left-3 px-3 py-1 bg-black/60 rounded-lg backdrop-blur-md">
                          <span className="text-[9px] font-black text-white">{live.viewers} widzów</span>
                        </div>
                      </div>
                      <div className="p-4">
                        <h4 className="text-[11px] font-black text-white uppercase italic">{live.name}</h4>
                      </div>
                    </div>
                  </Link>
                ))}
              </NeonGlassCard>
            </section>

            {/* TRENDING HASHTAGS */}
            <section>
              <div className="flex items-center gap-3 mb-6">
                <TrendingUp className="w-5 h-5 text-green-500 drop-shadow-[0_0_8px_rgba(34,197,94,0.5)]" />
                <h2 className="text-[11px] font-black text-white/60 uppercase tracking-[0.3em] italic">POPULARNE DZIŚ</h2>
              </div>
              <div className="glass-card rounded-2xl p-6 space-y-4">
                {[
                  { tag: "#warszawa", posts: "2,341" },
                  { tag: "#livechat", posts: "1,892" },
                  { tag: "#noweprofile", posts: "987" },
                ].map((trend, i) => (
                  <div key={i} className="flex items-center justify-between py-2 border-b border-green-500/20 last:border-0">
                    <span className="text-[12px] font-black text-hexxxo-pink uppercase italic drop-shadow-[0_0_6px_rgba(255,45,117,0.4)]">{trend.tag}</span>
                    <span className="text-[9px] text-white/40 font-mono">{trend.posts} postów</span>
                  </div>
                ))}
              </div>
            </section>

            {/* SUGGESTED PROFILES */}
            <section>
              <div className="flex items-center gap-3 mb-6">
                <Sparkles className="w-5 h-5 text-hexxxo-purple drop-shadow-[0_0_8px_rgba(188,19,254,0.4)]" />
                <h2 className="text-[11px] font-black text-white/60 uppercase tracking-[0.3em] italic">POLECANE PROFILE</h2>
              </div>
              <div className="space-y-3">
                {[
                  { name: "@kasia_m", followers: "98%", img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100" },
                  { name: "@julia_k", followers: "91%", img: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=100" },
                ].map((profile, i) => (
                  <div key={i} className="glass-card rounded-2xl p-4 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl overflow-hidden border border-white/10">
                      <Image src={profile.img} alt={profile.name} width={48} height={48} className="object-cover" />
                    </div>
                    <div className="grow">
                      <h4 className="text-[11px] font-black text-white uppercase italic">{profile.name}</h4>
                      <p className="text-[9px] text-white/40">{profile.followers} dopasowanie</p>
                    </div>
                    <button className="px-4 py-2 bg-gradient-to-r from-hexxxo-pink to-hexxxo-purple rounded-xl text-[9px] font-black text-white uppercase hover:shadow-[0_0_20px_rgba(255,45,117,0.4)] transition-all">
                      OBSERWUJ
                    </button>
                  </div>
                ))}
              </div>
            </section>

            {/* WALLET QUICK VIEW */}
            <WalletSection />
          </div>

          {/* LEFT SIDEBAR - QUICK ACTIONS (col-span-3, hidden on mobile) */}
          <div className="hidden lg:block lg:col-span-3 space-y-8 lg:order-first">
            
            {/* QUICK DATING */}
            <section>
              <div className="flex items-center gap-3 mb-6">
                <Heart className="w-5 h-5 text-hexxxo-pink animate-pulse drop-shadow-[0_0_8px_rgba(255,45,117,0.4)]" />
                <h2 className="text-[11px] font-black text-white/60 uppercase tracking-[0.3em] italic">SZYBKIE DOPASOWANIA</h2>
              </div>
              <div className="glass-card rounded-3xl p-4">
                <DatingSwipe onMatch={(card) => {
                  if (Math.random() > 0.7) {
                    setMatch({ isOpen: true, card });
                  }
                }} />
              </div>
            </section>

            {/* GLOBAL STATS */}
            <GlobalStats />

            {/* FEATURED BANNER */}
            <FeaturedBanner />

            {/* LIVE STREAMS PREVIEW */}
            <section>
              <div className="flex items-center justify-between mb-6">
                <SectionTitle title="TRANSMISJE NA ŻYWO" />
                <Link 
                  href="/showup"
                  className="text-[9px] font-black text-hexxxo-pink hover:text-white transition-colors uppercase tracking-[0.3em]"
                >
                  ZOBACZ_WSZYSTKIE
                </Link>
              </div>
              <LiveStreamsSection />
            </section>
          </div>

        </div>

        {/* Mobile Bottom Navigation */}
        <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-background/95 backdrop-blur-3xl border-t border-white/10 z-100 px-4 py-3">
          <div className="flex items-center justify-around">
            {[
              { icon: Activity, label: "Strona", href: "/" },
              { icon: Play, label: "Na Żywo", href: "/showup" },
              { icon: Heart, label: "Randki", href: "/erodate" },
              { icon: MessageCircle, label: "Wiadomości", href: "/messages" },
              { icon: User, label: "Profil", href: "/profile" },
            ].map((item) => (
              <Link key={item.href} href={item.href} className="flex flex-col items-center gap-1 group">
                <item.icon className="w-6 h-6 text-white/40 group-hover:text-hexxxo-pink transition-colors" />
                <span className="text-[8px] font-black text-white/40 group-hover:text-hexxxo-pink uppercase">{item.label}</span>
              </Link>
            ))}
          </div>
        </nav>
      </div>
    </DashboardLayout>
  );
}
