"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Trophy,
  Crown,
  Medal,
  TrendingUp,
  Flame,
  Star,
  Search,
} from "lucide-react";
import Image from "next/image";
import DashboardLayout from "@/components/DashboardLayout";

interface RankingModel {
  id: number;
  name: string;
  points: number;
  gifts: number;
  trend: string;
  img: string;
  level: number;
}

const RANKINGS: RankingModel[] = [
  { id: 1, name: "Malwina_VIP", points: 124500, gifts: 420, trend: "UP", img: "https://i.pravatar.cc/300?u=1", level: 85 },
  { id: 2, name: "Anastazja_Lux", points: 98200, gifts: 310, trend: "UP", img: "https://i.pravatar.cc/300?u=2", level: 72 },
  { id: 3, name: "Kasia_Gold", points: 85400, gifts: 280, trend: "DOWN", img: "https://i.pravatar.cc/300?u=3", level: 68 },
  { id: 4, name: "Elena_Private", points: 72000, gifts: 150, trend: "STABLE", img: "https://i.pravatar.cc/300?u=4", level: 60 },
  { id: 5, name: "Julia_Diamond", points: 68500, gifts: 120, trend: "UP", img: "https://i.pravatar.cc/300?u=5", level: 55 },
  { id: 6, name: "Bella_Rose", points: 54000, gifts: 95, trend: "STABLE", img: "https://i.pravatar.cc/300?u=6", level: 48 },
  { id: 7, name: "Sonia_V", points: 42000, gifts: 80, trend: "DOWN", img: "https://i.pravatar.cc/300?u=7", level: 42 },
];

export default function RankingPage() {
  const [tab, setTab] = useState("WEEKLY");

  const top3 = RANKINGS.slice(0, 3);
  const others = RANKINGS.slice(3);

  return (
    <DashboardLayout>
      <div className="p-12 min-h-screen relative overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-[-10%] right-[-5%] w-[800px] h-[800px] bg-hexxxo-pink/10 blur-[150px] rounded-full pointer-events-none" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[600px] h-[600px] bg-hexxxo-cyan/10 blur-[150px] rounded-full pointer-events-none" />

        <header className="mb-20">
          <div className="flex items-center gap-4 mb-6">
            <Trophy className="text-amber-500 w-8 h-8 drop-shadow-glow-amber" />
            <span className="text-amber-500 text-[10px] font-black uppercase tracking-[0.6em] italic">Hexxxo_Hall_Of_Fame_2026</span>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10">
            <div>
              <h1 className="text-8xl font-black text-white italic tracking-tighter uppercase leading-none mb-4">
                RANKING <span className="text-transparent bg-clip-text bg-linear-to-r from-amber-400 to-amber-600">ELITY</span>
              </h1>
              <p className="text-white/30 text-xs font-black uppercase tracking-[0.4em]">ZYSKAJ_PRESTIŻ_I_WYJĄTKOWE_NAGRODY</p>
            </div>

            <div className="flex p-1.5 bg-white/5 rounded-3xl border border-white/5 backdrop-blur-xl">
              {["DAILY", "WEEKLY", "MONTHLY", "ALL_TIME"].map((t) => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  className={`px-8 py-4 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${tab === t ? "bg-amber-500 text-black shadow-amber-glow" : "text-white/30 hover:text-white"}`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        </header>

        {/* Podium Top 3 */}
        <div className="grid grid-cols-3 gap-8 mb-24 items-end max-w-6xl mx-auto">
          {/* 2nd Place */}
          <div className="order-1">
            <PodiumCard model={top3[1]} rank={2} color="silver" />
          </div>
          {/* 1st Place */}
          <div className="order-2 transform -translate-y-12">
            <PodiumCard model={top3[0]} rank={1} color="gold" />
          </div>
          {/* 3rd Place */}
          <div className="order-3">
            <PodiumCard model={top3[2]} rank={3} color="bronze" />
          </div>
        </div>

        {/* List for the rest */}
        <div className="max-w-6xl mx-auto">
          <div className="glass-card rounded-[3rem] border-white/5 overflow-hidden">
            <div className="p-10 border-b border-white/5 bg-white/2 flex items-center justify-between">
              <div className="flex items-center gap-6">
                <h3 className="text-white text-xs font-black uppercase tracking-widest italic font-mono">POZOSTALI_PRETENDENCI</h3>
                <div className="flex items-center gap-2 bg-white/5 px-4 py-2 rounded-xl border border-white/5">
                  <Search className="w-4 h-4 text-white/20" />
                  <input type="text" placeholder="SZUKAJ..." className="bg-transparent border-none outline-none text-[9px] font-black text-white uppercase tracking-widest w-40" />
                </div>
              </div>
              <div className="flex gap-10 text-[9px] font-black text-white/20 uppercase tracking-widest">
                <span className="w-32 text-center">POZIOM</span>
                <span className="w-32 text-center">PUNKTY_XP</span>
                <span className="w-32 text-center">PREZENTY</span>
              </div>
            </div>

            <div className="divide-y divide-white/5">
              {others.map((m, i) => (
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  key={m.id} 
                  className="flex items-center justify-between p-8 hover:bg-white/5 transition-all group pointer-events-auto"
                >
                  <div className="flex items-center gap-6 grow">
                    <span className="text-lg font-black italic text-white/10 group-hover:text-amber-500/40 w-8 transition-colors">0{i + 4}</span>
                    <div className="relative w-14 h-14 rounded-2xl overflow-hidden border border-white/10 group-hover:border-amber-500/50 transition-all">
                      <Image src={m.img} alt={m.name} fill className="object-cover grayscale group-hover:grayscale-0" />
                    </div>
                    <div>
                      <h4 className="text-lg font-black italic uppercase tracking-tighter text-white group-hover:text-amber-500 transition-colors">{m.name}</h4>
                      <div className="flex items-center gap-2">
                        {m.trend === "UP" && <TrendingUp className="w-3 h-3 text-green-500" />}
                        {m.trend === "DOWN" && <TrendingUp className="w-3 h-3 text-rose-500 rotate-180" />}
                        <span className={`text-[9px] font-black uppercase ${m.trend === "UP" ? "text-green-500" : m.trend === "DOWN" ? "text-rose-500" : "text-white/20"}`}>{m.trend}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-10 items-center">
                    <div className="w-32 flex flex-col items-center">
                      <span className="text-white text-sm font-black italic mb-1">LVL {m.level}</span>
                      <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          whileInView={{ width: `${m.level}%` }}
                          className="h-full bg-amber-500"
                        />
                      </div>
                    </div>
                    <span className="w-32 text-center text-sm font-black text-white italic tabular-nums">{m.points.toLocaleString()}</span>
                    <div className="w-32 flex items-center justify-center gap-2">
                      <Flame className="w-3 h-3 text-hexxxo-pink" />
                      <span className="text-sm font-black text-white italic tabular-nums">{m.gifts}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

function PodiumCard({ model, rank, color }: { model: RankingModel; rank: number; color: "gold" | "silver" | "bronze" }) {
  const colors = {
    gold: "from-amber-400 to-amber-600 border-amber-500 shadow-amber-glow",
    silver: "from-slate-400 to-slate-600 border-slate-500 shadow-slate-200/20",
    bronze: "from-orange-500 to-orange-700 border-orange-600 shadow-orange-500/20",
  };

  const Icon = rank === 1 ? Crown : rank === 2 ? Medal : Star;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center"
    >
      <div className="relative mb-8 group">
        <div className={`absolute -inset-4 bg-linear-to-br transition-all duration-700 blur-2xl opacity-20 group-hover:opacity-40 animate-pulse ${colors[color]}`} />
        <div className={`relative w-48 h-48 rounded-[3rem] overflow-hidden border-2 transition-transform duration-700 group-hover:scale-105 ${colors[color]}`}>
          <Image src={model.img} alt={model.name} fill className="object-cover" />
          <div className="absolute inset-0 bg-linear-to-t from-black via-transparent to-transparent opacity-60" />
        </div>
        <div className={`absolute -bottom-4 left-1/2 -translate-x-1/2 w-12 h-12 rounded-2xl flex items-center justify-center text-black font-black bg-linear-to-br z-10 shadow-2xl ${colors[color]}`}>
          {rank}
        </div>
      </div>

      <div className="text-center">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Icon className={`w-4 h-4 ${rank === 1 ? "text-amber-500" : "text-white/40"}`} />
          <h3 className="text-2xl font-black italic uppercase tracking-tighter text-white">{model.name}</h3>
        </div>
        <div className="flex flex-col gap-1">
          <span className="text-amber-500 text-sm font-black italic tracking-tighter">{model.points.toLocaleString()} PTS</span>
          <span className="text-white/20 text-[9px] font-black uppercase tracking-[0.2em]">LVL_EXPERIENCE: {model.level}</span>
        </div>
      </div>
    </motion.div>
  );
}
