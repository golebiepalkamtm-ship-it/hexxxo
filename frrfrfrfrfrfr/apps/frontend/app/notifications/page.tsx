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
  DollarSign,
  UserPlus,
  MessageCircle,
  Video
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import { useAuth } from "@/context/AuthContext";
import { useNotifications } from "@/hooks/useNotifications";
import { formatDistanceToNow } from "date-fns";
import { pl } from "date-fns/locale";

const typeToIcon = (type?: string) => {
  switch (type) {
    case "billing.tip": return DollarSign;
    case "dating.match": return Heart;
    case "messaging.message_sent": return MessageCircle;
    case "streaming.live_started": return Video;
    case "user.kyc.status_updated": return CheckCircle2;
    case "social.follow": return UserPlus;
    default: return ShieldAlert;
  }
};

const typeToColor = (type?: string) => {
  switch (type) {
    case "billing.tip": return "emerald-400";
    case "dating.match": return "hexxxo-pink";
    case "messaging.message_sent": return "hexxxo-cyan";
    case "streaming.live_started": return "rose-500";
    case "user.kyc.status_updated": return "green-500";
    default: return "amber-400";
  }
};

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <div className="flex items-center gap-4 mb-8">
    <h2 className="text-white text-xs font-black tracking-[0.4em] uppercase italic opacity-30">
      {children}
    </h2>
    <div className="h-px grow bg-white/5" />
  </div>
);

export default function NotificationsPage() {
  const { user } = useAuth();
  const { notifications: liveNotifications, markAllAsRead } = useNotifications(user?.id);
  const [filter, setFilter] = useState("ALL");

  const todayNotifs = liveNotifications.filter(n => {
    if (filter === "ALL") return true;
    if (filter === "PAYMENT") return n.type?.startsWith("billing");
    if (filter === "SOCIAL") return n.type?.startsWith("social") || n.type?.startsWith("dating");
    return true;
  });

  const olderNotifs: Notification[] = []; // History not implemented yet in backend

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
              {["ALL", "PAYMENT", "SOCIAL"].map((f) => (
                <button 
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${filter === f ? "bg-hexxxo-pink text-white shadow-lg shadow-hexxxo-pink/20" : "text-white/40 hover:text-white"}`}
                >
                  {f === "ALL" ? "WSZYSTKIE" : f === "PAYMENT" ? "PŁATNOŚCI" : "SPOŁECZNOŚĆ"}
                </button>
              ))}
            </div>
            <button 
              onClick={markAllAsRead}
              className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-white/5 border border-white/10 text-[9px] font-black text-white hover:bg-white/10 transition-all uppercase tracking-widest active:scale-95"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-hexxxo-cyan" />
              OZNACZ_WSZYSTKO_JAKO_PRZECZYTANE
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
                    {todayNotifs.map((notif) => {
                      const Icon = typeToIcon(notif.type);
                      const color = typeToColor(notif.type);
                      return (
                        <motion.div 
                          key={notif.id}
                          layout
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 50, scale: 0.9 }}
                          className="glass-card rounded-[2.5rem] p-8 border border-white/5 bg-linear-to-r from-white/2 to-transparent group hover:border-white/10 transition-all relative overflow-hidden"
                        >
                          <div className={`absolute top-0 right-0 w-32 h-32 blur-[60px] opacity-10 bg-hexxxo-purple`} />
                          
                          <div className="flex items-center gap-8 relative z-10">
                            <div className="relative group">
                              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-white border-2 border-white/10 shadow-2xl transition-all group-hover:scale-110 group-hover:rotate-3 bg-white/5`}>
                                <Icon className="w-7 h-7" style={{ color: color === 'hexxxo-pink' ? 'rgb(255,45,117)' : color === 'hexxxo-cyan' ? 'rgb(0,255,255)' : color }} />
                              </div>
                              {!notif.read && <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-hexxxo-pink shadow-[0_0_10px_#ff2d75] animate-pulse" />}
                            </div>

                            <div className="grow">
                              <div className="flex items-center gap-3 mb-1">
                                <h4 className="text-white text-base font-black italic uppercase tracking-tighter">
                                  {notif.title}
                                </h4>
                                <span className="w-1 h-1 rounded-full bg-white/20" />
                                <span className="text-[9px] font-mono text-white/30 uppercase tracking-widest flex items-center gap-1.5">
                                  <Clock className="w-3 h-3" /> {notif.timestamp ? formatDistanceToNow(new Date(notif.timestamp), { locale: pl, addSuffix: true }) : "Niedawno"}
                                </span>
                              </div>
                              <p className="text-white/60 text-sm font-medium">
                                {notif.message}
                              </p>
                            </div>

                            <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all">
                              <button className="bg-white/5 hover:bg-white/10 p-3 rounded-xl border border-white/10 text-white/40 hover:text-white transition-all">
                                <MoreHorizontal className="w-5 h-5" />
                              </button>
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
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
                    {olderNotifs.map((notif: any) => {
                      const Icon = typeToIcon(notif.type);
                      return (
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
                              <Icon className="w-6 h-6" />
                            </div>

                            <div className="grow">
                              <div className="flex items-center gap-3 mb-1">
                                <h4 className="text-white/80 text-sm font-black italic uppercase tracking-tighter">
                                  {notif.title}
                                </h4>
                                <span className="w-1 h-1 rounded-full bg-white/10" />
                                <span className="text-[9px] font-mono text-white/20 uppercase tracking-widest flex items-center gap-1.5">
                                  <Clock className="w-3 h-3" /> {notif.timestamp ? formatDistanceToNow(new Date(notif.timestamp), { locale: pl, addSuffix: true }) : "Niedawno"}
                                </span>
                              </div>
                              <p className="text-white/40 text-[13px] font-medium">
                                {notif.message}
                              </p>
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </AnimatePresence>
                </div>
              </motion.section>
            )}

            {todayNotifs.length === 0 && (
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
