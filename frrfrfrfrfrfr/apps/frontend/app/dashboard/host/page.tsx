"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  DollarSign,
  TrendingUp,
  Clock,
  Zap,
  Star,
  Activity,
  Calendar,
  ChevronRight,
  Video,
  Settings,
  Shield,
} from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";
import { PerspectiveCard } from "@/components/PerspectiveCard";
import { useAuth } from "@/context/AuthContext";
import { billingService, type ModelEarnings } from "@/lib/api";
export default function HostDashboard() {
  const { user } = useAuth();
  const [earnings, setEarnings] = useState<ModelEarnings>({
    total: 0,
    today: 0,
    history: [],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchEarnings();
      const interval = setInterval(fetchEarnings, 30000); // Polling every 30s
      return () => clearInterval(interval);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  const fetchEarnings = async () => {
    if (!user) return;
    try {
      const data = await billingService.getModelEarnings(user.id);
      setEarnings(data);
    } catch (err) {
      console.error("Failed to fetch earnings", err);
    } finally {
      setLoading(false);
    }
  };

  const stats = [
    {
      label: "ŁĄCZNE ZYSKI",
      value: `${earnings.total.toFixed(0)} Ż`,
      sub: "+12% vs zeszły miesiac",
      icon: DollarSign,
      color: "text-hexxxo-cyan",
    },
    {
      label: "DZISIEJSZY UTARG",
      value: `${earnings.today.toFixed(0)} Ż`,
      sub: "8 sesji prywatnych",
      icon: TrendingUp,
      color: "text-neon-pink",
    },
    {
      label: "POPULARNOŚĆ",
      value: "4.9/5",
      sub: "Ranking: TOP 100",
      icon: Star,
      color: "text-amber-400",
    },
    {
      label: "CZAS TRANSMISJI",
      value: "142h",
      sub: "W tym miesiącu",
      icon: Clock,
      color: "text-hexxxo-purple",
    },
  ];

  return (
    <DashboardLayout>
      <div className="p-10 lg:p-20 max-w-7xl mx-auto min-h-screen">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-neon-pink animate-pulse" />
              <span className="text-[10px] font-black text-neon-pink tracking-[0.4em] uppercase">
                PANEL_ZARZĄDZANIA_MODELKI
              </span>
            </div>
            <h1 className="text-6xl font-black text-white italic tracking-tighter uppercase leading-none">
              DASHBOARD <br /> <span className="text-white/20">FINANSOWY</span>
            </h1>
          </div>
          
          <div className="flex gap-4">
             <button className="px-10 py-5 rounded-2xl bg-white text-black font-black uppercase italic text-xs tracking-widest shadow-2xl hover:scale-105 transition-all flex items-center gap-3">
                <Video className="w-4 h-4" /> ROZPOCZNIJ_LIVE
             </button>
             <button className="p-5 rounded-2xl bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-all">
                <Settings className="w-5 h-5" />
             </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, i) => (
            <PerspectiveCard key={i}>
              <div className="luxury-card p-10 rounded-4xl border-white/5 h-full flex flex-col justify-between overflow-hidden group">
                <div className="flex justify-between items-start mb-8">
                  <div className={`p-4 rounded-2xl bg-white/5 ${stat.color}`}>
                    <stat.icon className="w-6 h-6" />
                  </div>
                  <Activity className="w-4 h-4 text-white/5 group-hover:text-white/20 transition-colors" />
                </div>
                <div>
                  <span className="text-[9px] font-black text-white/20 uppercase tracking-widest block mb-2">
                    {stat.label}
                  </span>
                  <div className="text-4xl font-black italic text-white tracking-tighter mb-2">
                    {loading ? "..." : stat.value}
                  </div>
                  <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">
                    {stat.sub}
                  </span>
                </div>
              </div>
            </PerspectiveCard>
          ))}
        </div>

        <div className="grid grid-cols-12 gap-8">
          {/* Main Content: Performance Chart & History */}
          <div className="col-span-12 lg:col-span-8 space-y-8">
            <div className="luxury-card rounded-[3rem] p-12 border-white/5 bg-linear-to-br from-white/2 to-transparent">
              <div className="flex items-center justify-between mb-12">
                <div className="flex items-center gap-4">
                   <Calendar className="w-5 h-5 text-hexxxo-pink" />
                   <h3 className="text-xl font-black italic uppercase tracking-tight text-white">HISTORIA_SESJI_I_TIPÓW</h3>
                </div>
                <div className="flex gap-2">
                   {['7D', '30D', 'ALL'].map(t => (
                     <button key={t} className="px-4 py-2 rounded-lg bg-white/5 text-[9px] font-black hover:bg-white/10 transition-all">{t}</button>
                   ))}
                </div>
              </div>

              <div className="space-y-4">
                {loading ? (
                  <div className="p-20 text-center text-white/10 animate-pulse font-black italic">PROBING_DATA...</div>
                ) : earnings.history.length > 0 ? (
                  earnings.history.map((tx, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="group p-6 rounded-2xl bg-white/2 border border-white/5 hover:border-white/10 hover:bg-white/4 transition-all flex items-center justify-between"
                    >
                      <div className="flex items-center gap-6">
                         <div className="w-12 h-12 rounded-xl bg-neon-pink/10 flex items-center justify-center text-neon-pink font-black italic shadow-pink-glow-sm">
                            <Zap className="w-5 h-5 fill-current" />
                         </div>
                         <div>
                            <div className="text-sm font-black italic uppercase text-white tracking-tight flex items-center gap-3">
                               SESJA: {tx.type || "PRIVATE"}
                               <span className="text-[10px] text-white/20 font-mono normal-case">#{tx.id?.substring(0,6) || "---"}</span>
                            </div>
                            <div className="text-[10px] font-bold text-white/30 uppercase tracking-[0.2em] mt-1">
                               {new Date(tx.date).toLocaleString()}
                            </div>
                         </div>
                      </div>
                      <div className="text-right">
                         <div className="text-lg font-black italic text-emerald-400">+{tx.amount.toFixed(0)} Ż</div>
                         <div className="text-[9px] font-black text-white/20 uppercase tracking-widest mt-1">ROZLICZONO</div>
                      </div>
                    </motion.div>
                  ))
                ) : (
                  <div className="p-20 text-center border-2 border-dashed border-white/5 rounded-4xl text-white/10 font-black italic uppercase tracking-[0.5em]">
                    BRAK_OPERACJI_W_REJESTRZE
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar: Insights & Actions */}
          <div className="col-span-12 lg:col-span-4 space-y-8">
            <div className="luxury-card rounded-[3rem] p-10 border-hexxxo-cyan/20 bg-hexxxo-cyan/5">
               <Shield className="w-8 h-8 text-hexxxo-cyan mb-6" />
               <h4 className="text-lg font-black italic uppercase text-white mb-4">OCHRONA_DANYCH</h4>
               <p className="text-[10px] font-medium text-white/40 leading-relaxed uppercase tracking-widest">
                  Wszystkie zyski są wypłacane automatycznie w każdy poniedziałek. Upewnij się, że Twój portfel Bitcoin jest zweryfikowany.
               </p>
               <button className="mt-8 w-full py-4 rounded-xl bg-hexxxo-cyan text-black font-black uppercase text-[10px] tracking-widest hover:scale-105 transition-all cursor-pointer">
                  USTAWIENIA_WYPŁAT
               </button>
            </div>

            <div className="luxury-card rounded-[3rem] p-10 border-white/5 flex flex-col items-center text-center">
               <TrendingUp className="w-12 h-12 text-neon-pink mb-6" />
               <h4 className="text-white text-lg font-black uppercase italic mb-2">OPTYMALIZACJA_ZYSKÓW</h4>
               <p className="text-[9px] text-white/20 uppercase tracking-widest leading-loose">
                  Użytkownicy w Twoim regionie są najbardziej aktywni między 22:00 a 02:00. Zaplanuj stream, aby zwiększyć zasięgi.
               </p>
               <div className="mt-8 pt-8 border-t border-white/5 w-full flex justify-between items-center group cursor-pointer hover:text-white transition-colors">
                  <span className="text-[10px] font-black uppercase tracking-widest text-white/40">ZOBACZ ANALITYKĘ</span>
                  <ChevronRight className="w-4 h-4 text-white/20 group-hover:translate-x-1 transition-transform" />
               </div>
            </div>

            <div className="luxury-card rounded-[3rem] p-10 border-amber-500/20 bg-amber-500/5 flex flex-col items-center text-center">
               <Star className="w-12 h-12 text-amber-500 mb-6 animate-pulse" />
               <h4 className="text-white text-lg font-black uppercase italic mb-2">STATUS_VIP</h4>
               <p className="text-[9px] text-white/20 uppercase tracking-widest leading-loose">
                  Brakuje Ci 1,200 Żetonów do odblokowania poziomu PLATINUM, który daje +5% prowizji.
               </p>
               <div className="w-full h-1.5 bg-white/5 rounded-full mt-6 overflow-hidden">
                  <div className="h-full bg-amber-500 w-[85%] shadow-[0_0_10px_rgba(245,158,11,0.5)]" />
               </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
