"use client";

import React, { useState, useEffect } from "react";
import {
  Activity,
  User,
  MapPin,
  Shield,
  Search,
  Filter,
  ChevronRight,
  TrendingUp,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import DashboardLayout from "@/components/DashboardLayout";
import { PerspectiveCard } from "@/components/PerspectiveCard";

import { classifiedsService, type Ad } from "@/lib/api";

export default function EskortPage() {
  const [ads, setAds] = useState<Ad[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState<string | undefined>(undefined);

  useEffect(() => {
    const fetchAds = async () => {
      setLoading(true);
      try {
        const data = await classifiedsService.getAds(activeCategory);
        setAds(data || []);
      } catch (err) {
        console.error("Failed to fetch ads", err);
      } finally {
        setLoading(false);
      }
    };
    fetchAds();
  }, [activeCategory]);

  if (loading) return (
    <DashboardLayout>
      <div className="flex flex-col items-center justify-center min-h-screen">
         <div className="w-16 h-16 border-t-2 border-r-2 border-hexxxo-pink rounded-full animate-spin" />
         <p className="mt-8 text-white/20 font-black uppercase tracking-[0.5em] italic">Accessing_Selective_Directory...</p>
      </div>
    </DashboardLayout>
  );

  return (
    <DashboardLayout>
      <div className="px-6 py-12 md:px-12 md:py-16 space-y-20">
        {/* HEADER SECTION */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12">
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-px bg-hexxxo-pink shadow-pink-glow" />
              <span className="text-[10px] font-black uppercase tracking-[0.8em] text-hexxxo-pink-bright">
                Elite Directory
              </span>
            </div>
            <h1 className="text-5xl md:text-7xl font-serif italic text-ivory tracking-tighter">
              The{" "}
              <span className="erotic-gradient-text text-glow-pink">
                Escort
              </span>{" "}
              Journal
            </h1>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-6 w-full lg:w-auto">
            <div className="relative group flex-1 sm:w-80">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20 group-focus-within:text-hexxxo-pink transition-colors" />
              <input
                type="text"
                placeholder="SCAN BY LOCATION..."
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 pl-14 pr-6 text-[9px] uppercase font-black tracking-widest text-ivory focus:outline-none focus:border-hexxxo-pink/50 transition-all"
              />
            </div>
            <div className="flex items-center justify-between p-6 rounded-3xl bg-white/5 hover:bg-white/8 border border-transparent hover:border-white/5 group transition-all cursor-pointer shrink-0">
              <Filter className="w-5 h-5 text-ivory/20 group-hover:text-hexxxo-pink transition-colors" />
            </div>
          </div>
        </div>

        {/* MAIN DIRECTORY GRID */}
        <div className="grid grid-cols-12 gap-10">
          {/* ADS STREAM */}
          <div className="col-span-12 xl:col-span-9 space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {ads.map((ad: Ad, i: number) => (
                <PerspectiveCard key={i} className="h-full">
                  <Link
                    href={`/eskort/${ad.name.toLowerCase()}`}
                    className="block group h-full"
                  >
                    <div className="bento-card relative aspect-16/11 overflow-hidden group">
                      <Image
                        src={ad.img}
                        alt={ad.name}
                        fill
                        className="object-cover transition-transform duration-[20s] group-hover:scale-110 grayscale-[0.2] group-hover:grayscale-0"
                      />
                      <div className="absolute inset-0 bg-linear-to-t from-background via-black/10 to-transparent" />
                      <div className="absolute inset-0 bg-linear-to-br from-hexxxo-pink/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                      {/* Badges */}
                      <div className="absolute top-8 left-8 flex flex-col gap-3">
                        <span className="px-4 py-1.5 rounded-full bg-linear-to-r from-hexxxo-pink to-hexxxo-purple text-[8px] font-black uppercase tracking-widest text-white shadow-pink-glow">
                          Verified
                        </span>
                        <span className="px-4 py-1.5 rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-[8px] font-black uppercase tracking-widest text-white/60">
                          {ad.type}
                        </span>
                      </div>

                      <div className="absolute top-8 right-8 bg-background/60 backdrop-blur-3xl border border-white/10 p-5 rounded-3xl text-right">
                        <div className="text-2xl font-serif italic text-gold text-glow-gold leading-none">
                          {ad.price}
                        </div>
                        <span className="text-[7px] font-black uppercase tracking-widest text-ivory/20 mt-2 block">
                          Hourly Rate
                        </span>
                      </div>

                      {/* Info */}
                      <div className="absolute bottom-0 left-0 p-10 w-full transform translate-y-6 group-hover:translate-y-0 transition-transform duration-700">
                        <div className="flex items-center gap-3 mb-4">
                          <div className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_10px_#22c55e] animate-pulse" />
                          <span className="text-[9px] font-black uppercase tracking-widest text-green-500">
                            Available Now
                          </span>
                        </div>
                        <h4 className="text-4xl font-serif italic text-ivory mb-4 group-hover:text-hexxxo-pink transition-colors">
                          {ad.name}, {ad.age}
                        </h4>
                        <div className="flex items-center gap-8 text-[10px] font-black uppercase tracking-[0.2em] text-ivory/30">
                          <div className="flex items-center gap-2">
                            <MapPin size={12} className="text-hexxxo-pink" />{" "}
                            {ad.city}
                          </div>
                          <div className="flex gap-4 opacity-50 group-hover:opacity-100 transition-opacity">
                            <User size={14} /> <Activity size={14} />{" "}
                            <Shield size={14} />
                          </div>
                        </div>
                      </div>

                      <div className="absolute bottom-10 right-10 w-16 h-16 rounded-3xl bg-ivory text-black flex items-center justify-center opacity-0 group-hover:opacity-100 translate-x-10 group-hover:translate-x-0 transition-all duration-700 shadow-3xl">
                        <ChevronRight size={32} />
                      </div>
                    </div>
                  </Link>
                </PerspectiveCard>
              ))}
            </div>

            <button className="w-full py-8 rounded-[3rem] bg-white/3 border border-white/5 text-[10px] font-black uppercase tracking-[0.6em] text-ivory/20 hover:text-white hover:border-ivory/20 hover:bg-white/5 transition-all">
              Synchronize New Submissions →
            </button>
          </div>

          {/* FILTER SIDEBAR BENTO */}
          <div className="col-span-12 xl:col-span-3 space-y-10">
            <div className="bento-card p-12 space-y-12">
              <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-ivory/40 italic border-b border-white/5 pb-8">
                Selective filtering
              </h3>
              <div className="space-y-4">
                {[
                  { id: undefined, label: "All Entries" },
                  { id: "ELITE", label: "Elite Models" },
                  { id: "VIP", label: "VIP Private" },
                  { id: "THERAPY", label: "Therapeutic" },
                  { id: "SOCIAL", label: "Social" },
                ].map((tag, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveCategory(tag.id)}
                    className={`w-full flex justify-between items-center p-5 rounded-2xl border transition-all ${(activeCategory === tag.id || (activeCategory === undefined && tag.id === undefined)) ? "bg-hexxxo-pink border-hexxxo-pink text-white shadow-pink-glow" : "bg-white/5 border-transparent text-ivory/40 hover:bg-white/8 hover:text-ivory"}`}
                  >
                    <span className="text-[10px] font-black uppercase tracking-widest">
                      {tag.label}
                    </span>
                    <span className="text-[8px] opacity-30 italic">
                      {24 + i * 11}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="bento-card p-12 space-y-8 bg-linear-to-br from-gold/5 via-transparent to-transparent">
              <h3 className="text-xl font-serif italic text-ivory">
                Popular Hubs
              </h3>
              <div className="flex flex-wrap gap-3">
                {[
                  "Warszawa",
                  "Kraków",
                  "Poznań",
                  "Wrocław",
                  "Łódź",
                  "Gdańśk",
                ].map((city, i) => (
                  <span
                    key={i}
                    className="px-5 py-2 rounded-full border border-white/5 bg-white/5 text-[8px] font-black uppercase tracking-widest text-ivory/30 hover:border-hexxxo-pink hover:text-hexxxo-pink transition-all cursor-pointer"
                  >
                    {city}
                  </span>
                ))}
              </div>
            </div>

            <div className="bento-card p-12 flex flex-col items-center justify-center text-center space-y-6">
              <TrendingUp size={40} className="text-hexxxo-pink opacity-20" />
              <p className="text-[9px] font-black uppercase tracking-[0.4em] text-ivory/20 max-w-[150px] leading-relaxed">
                Boost your listing to the apex of the directory.
              </p>
              <button className="text-[10px] font-black uppercase tracking-widest text-gold text-glow-gold hover:scale-110 transition-transform italic">
                Promote Entry →
              </button>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
