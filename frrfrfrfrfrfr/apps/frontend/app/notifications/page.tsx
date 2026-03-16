"use client";

import React, { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { 
  Heart, 
  ShieldAlert, 
  CheckCircle2,
  MoreHorizontal,
  Clock,
  Trash2,
  Gift,
  DollarSign,
  UserPlus
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const initialNotifications = [
  {
    id: 1,
    type: "PAYMENT",
    title: "Nowy Prezent!",
    desc: "Otrzymałaś \"Złoty Szampan\" od Marcina",
    time: "Nowe",
    icon: Gift,
    color: "amber-400",
    isNew: true
  },
  {
    id: 5,
    type: "PAYMENT",
    title: "DOŁADOWANIE PORTFELA",
    desc: "Twoje konto zostało zasilone kwotą 2500 Ż.",
    time: "2m",
    icon: DollarSign,
    color: "emerald-400",
    isNew: true
  },
  {
    id: 2,
    type: "SYSTEM",
    title: "Weryfikacja OK",
    desc: "Twój profil został pomyślnie zweryfikowany",
    time: "5m",
    icon: CheckCircle2,
    color: "green-500",
    isNew: true
  },
  {
    id: 3,
    type: "SOCIAL",
    title: "Ktoś Cię polubił",
    desc: "Julia dodała Cię do ulubionych",
    time: "12m",
    icon: Heart,
    color: "hexxxo-pink",
    isNew: true
  },
  {
    id: 6,
    type: "SOCIAL",
    title: "NOWA FANKA!",
    desc: "Użytkownik Elena_Premium dołączyła do Twoich subskrybentów.",
    time: "25m",
    icon: UserPlus,
    color: "hexxxo-cyan",
    isNew: true
  },
  {
    id: 4,
    type: "SYSTEM",
    title: "Security Alert",
    desc: "Nowe logowanie z adresu IP: 192.168.x.x",
    time: "1h",
    icon: ShieldAlert,
    color: "hexxxo-cyan",
    isNew: false
  }
];

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <div className="flex items-center gap-4 mb-8">
    <h2 className="text-white text-xs font-black tracking-[0.4em] uppercase italic opacity-30">
      {children}
    </h2>
    <div className="h-px grow bg-white/5" />
  </div>
);

export default function NotificationsPage() {
  const [notifs, setNotifs] = useState(initialNotifications);
  const [filter, setFilter] = useState("ALL");

  const markAllRead = () => {
    setNotifs(notifs.map(n => ({ ...n, isNew: false })));
  };

  const deleteNotif = (id: number) => {
    setNotifs(notifs.filter(n => n.id !== id));
  };

  const clearAll = () => {
    setNotifs([]);
  };

  const filteredNotifs = notifs.filter(n => {
    if (filter === "ALL") return true;
    return n.type === filter;
  });

  const todayNotifs = filteredNotifs.filter(n => n.isNew);
  const olderNotifs = filteredNotifs.filter(n => !n.isNew);

  return (
    <DashboardLayout>
      <div className="p-12 relative min-h-full max-w-5xl mx-auto">
        {/* Decorative Background */}
        <div className="erotic-glow top-0 right-1/4 w-[600px] h-[600px] bg-hexxxo-pink/5 blur-[150px] pointer-events-none" />
        <div className="erotic-glow bottom-0 left-1/4 w-[600px] h-[600px] bg-hexxxo-purple/5 blur-[150px] pointer-events-none" />

        <div className="flex items-center justify-between mb-16 relative z-10">
          <div>
            <h1 className="text-6xl font-black text-white italic tracking-tighter uppercase drop-shadow-2xl mb-2">
              CENTRUM <span className="text-hexxxo-cyan">POWIADOMIEŃ</span>
            </h1>
            <p className="text-white/40 text-[11px] font-medium uppercase tracking-[0.3em]">
              BĄDŹ NA BIEŻĄCO Z KAŻDYM RUCHEM W TWOIM UNIWERSUM
            </p>
          </div>
          
          <div className="flex gap-4">
            <div className="flex bg-white/5 p-1 rounded-2xl border border-white/10">
              <button 
                onClick={() => setFilter("ALL")}
                className={`px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${filter === "ALL" ? "bg-hexxxo-pink text-white shadow-lg shadow-hexxxo-pink/20" : "text-white/40 hover:text-white"}`}
              >
                WSZYSTKIE
              </button>
              <button 
                onClick={() => setFilter("PAYMENT")}
                className={`px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${filter === "PAYMENT" ? "bg-hexxxo-pink text-white shadow-lg shadow-hexxxo-pink/20" : "text-white/40 hover:text-white"}`}
              >
                PŁATNOŚCI
              </button>
              <button 
                onClick={() => setFilter("SOCIAL")}
                className={`px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${filter === "SOCIAL" ? "bg-hexxxo-pink text-white shadow-lg shadow-hexxxo-pink/20" : "text-white/40 hover:text-white"}`}
              >
                SPOŁECZNOŚĆ
              </button>
            </div>
            <button 
              onClick={markAllRead}
              className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-white/5 border border-white/10 text-[9px] font-black text-white hover:bg-white/10 transition-all uppercase tracking-widest active:scale-95"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-hexxxo-cyan" />
              OZNACZ_WSZYSTKO_JAKO_PRZECZYTANE
            </button>
            <button 
              onClick={clearAll}
              className="p-3 rounded-2xl bg-white/5 border border-white/10 text-white/40 hover:text-rose-500 hover:bg-rose-500/10 transition-all active:scale-95"
            >
              <Trash2 className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="relative z-10 space-y-12">
          <AnimatePresence mode="popLayout">
            {todayNotifs.length > 0 && (
              <motion.section 
                key="today"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
              >
                <SectionTitle>DZISIAJ (NOWE)</SectionTitle>
                <div className="space-y-4">
                  <AnimatePresence>
                    {todayNotifs.map((notif) => (
                      <motion.div 
                        key={notif.id}
                        layout
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 50, scale: 0.9 }}
                        className="glass-card rounded-[2.5rem] p-8 border border-white/5 bg-linear-to-r from-white/2 to-transparent group hover:border-white/10 transition-all relative overflow-hidden"
                      >
                        <div className={`absolute top-0 right-0 w-32 h-32 blur-[60px] opacity-10`} style={{ backgroundColor: notif.color.includes('hexxxo') ? 'rgb(188,19,254)' : notif.color }} />
                        
                        <div className="flex items-center gap-8 relative z-10">
                          <div className="relative group">
                            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-white border-2 border-white/10 shadow-2xl transition-all group-hover:scale-110 group-hover:rotate-3 bg-white/5`}>
                              <notif.icon className="w-7 h-7" style={{ color: notif.color.includes('hexxxo') ? 'rgb(255,45,117)' : notif.color }} />
                            </div>
                            <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-hexxxo-pink shadow-[0_0_10px_#ff2d75] animate-pulse" />
                          </div>

                          <div className="grow">
                            <div className="flex items-center gap-3 mb-1">
                              <h4 className="text-white text-base font-black italic uppercase tracking-tighter">
                                {notif.title}
                              </h4>
                              <span className="w-1 h-1 rounded-full bg-white/20" />
                              <span className="text-[9px] font-mono text-white/30 uppercase tracking-widest flex items-center gap-1.5">
                                <Clock className="w-3 h-3" /> {notif.time}
                              </span>
                            </div>
                            <p className="text-white/60 text-sm font-medium">
                              {notif.desc}
                            </p>
                          </div>

                          <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all">
                            <button 
                              onClick={() => deleteNotif(notif.id)}
                              className="bg-white/5 hover:bg-rose-500/20 p-3 rounded-xl border border-white/10 text-white/40 hover:text-rose-500 transition-all"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                            <button className="bg-white/5 hover:bg-white/10 p-3 rounded-xl border border-white/10 text-white/40 hover:text-white transition-all">
                              <MoreHorizontal className="w-5 h-5" />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </motion.section>
            )}

            {olderNotifs.length > 0 && (
              <motion.section 
                key="older"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="pb-20"
              >
                <SectionTitle>WCZEŚNIEJSZE</SectionTitle>
                <div className="space-y-4">
                  <AnimatePresence>
                    {olderNotifs.map((notif) => (
                      <motion.div 
                        key={notif.id}
                        layout
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="glass-card rounded-[2.5rem] p-8 border border-white/5 bg-transparent opacity-60 hover:opacity-100 group hover:border-white/10 transition-all relative overflow-hidden"
                      >
                        <div className="flex items-center gap-8 relative z-10">
                          <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-white/30 border border-white/10 bg-white/2`}>
                            <notif.icon className="w-6 h-6" />
                          </div>

                          <div className="grow">
                            <div className="flex items-center gap-3 mb-1">
                              <h4 className="text-white/80 text-sm font-black italic uppercase tracking-tighter">
                                {notif.title}
                              </h4>
                              <span className="w-1 h-1 rounded-full bg-white/10" />
                              <span className="text-[9px] font-mono text-white/20 uppercase tracking-widest flex items-center gap-1.5">
                                <Clock className="w-3 h-3" /> {notif.time}
                              </span>
                            </div>
                            <p className="text-white/40 text-[13px] font-medium">
                              {notif.desc}
                            </p>
                          </div>

                          <button 
                            onClick={() => deleteNotif(notif.id)}
                            className="opacity-0 group-hover:opacity-100 bg-white/5 hover:bg-rose-500/20 p-3 rounded-xl border border-white/10 text-white/40 hover:text-rose-500 transition-all"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </motion.section>
            )}

            {filteredNotifs.length === 0 && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-40 bg-white/2 rounded-[4rem] border border-white/5 border-dashed"
              >
                <CheckCircle2 className="w-16 h-16 text-white/10 mb-6" />
                <h3 className="text-xl font-black text-white/20 uppercase italic tracking-widest">Wszystko_Przeczytane</h3>
                <p className="text-white/10 text-[10px] font-mono mt-2 uppercase tracking-[0.4em]">BRAK_POWIADOMIEŃ_W_TEJ_KATEGORII</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </DashboardLayout>
  );
}
