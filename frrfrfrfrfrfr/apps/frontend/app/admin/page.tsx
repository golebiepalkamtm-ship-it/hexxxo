"use client";

import React, { useState, useEffect, useMemo } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import {
  Users,
  ShieldCheck,
  TrendingUp,
  Activity,
  DollarSign,
  Settings,
  MoreVertical,
  Search,
  Filter,
  AlertTriangle,
  type LucideIcon,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { motion } from "framer-motion";
import Image from "next/image";
import { PageHeader } from "@/components/ui/PageHeader";
import { LuxuryCard } from "@/components/ui/LuxuryCard";

interface Profile {
  id: string;
  username: string;
  full_name: string;
  avatar_url: string;
  role: string;
  updated_at: string;
}

/** Static Tailwind class map — dynamic `text-${color}` / `bg-${color}` breaks JIT purge */
const COLOR_STYLES: Record<string, { text: string; bg: string }> = {
  "hexxxo-cyan":   { text: "text-hexxxo-cyan",   bg: "bg-hexxxo-cyan" },
  "hexxxo-pink":   { text: "text-hexxxo-pink",   bg: "bg-hexxxo-pink" },
  "hexxxo-purple": { text: "text-hexxxo-purple", bg: "bg-hexxxo-purple" },
  "emerald-400":   { text: "text-emerald-400",   bg: "bg-emerald-400" },
  "green-500":     { text: "text-green-500",     bg: "bg-green-500" },
  "amber-500":     { text: "text-amber-500",     bg: "bg-amber-500" },
};

const AdminDashboard = () => {
  const supabase = useMemo(() => createClient(), []);
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalModels: 0,
    totalRevenue: "42.5k Ż",
    activeStreams: 12,
  });
  const [, setLoading] = useState(true);

  useEffect(() => {
    const fetchAdminData = async () => {
      setLoading(true);
      try {
        // Fetch users from profiles
        const { data: profilesData } = await supabase
          .from("profiles")
          .select("*")
          .order("updated_at", { ascending: false });

        if (profilesData) setProfiles(profilesData);

        // Fetch stats (using our view if possible, or manual count)
        const { data: statsData } = await supabase
          .from("admin_stats")
          .select("*")
          .single();

        if (statsData) {
          setStats((prev) => ({
            ...prev,
            totalUsers: statsData.total_users,
            totalModels: statsData.total_models,
          }));
        }
      } catch (err) {
        console.error("Admin fetch error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchAdminData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const StatCard = ({
    label,
    value,
    icon: Icon,
    color,
  }: {
    label: string;
    value: string | number;
    icon: LucideIcon;
    color: string;
  }) => {
    const styles = COLOR_STYLES[color] ?? COLOR_STYLES["hexxxo-pink"];
    return (
      <LuxuryCard className="p-8 group relative overflow-hidden" glow glowColor={color as "pink" | "cyan" | "purple" | "amber" | "emerald" | undefined}>
        <div
          className={`absolute -right-4 -bottom-4 opacity-5 group-hover:opacity-10 transition-opacity ${styles.text}`}
        >
          <Icon size={120} />
        </div>
        <p className="text-[9px] font-black text-white/30 uppercase tracking-[0.3em] mb-4 font-mono">
          {label}
        </p>
        <div className="flex items-end gap-3">
          <span className="text-4xl font-black text-white italic tracking-tighter leading-none font-mono">
            {value}
          </span>
          <div
            className={`w-1.5 h-1.5 rounded-full mb-1 animate-pulse ${styles.bg} shadow-[0_0_8px_currentColor]`}
          />
        </div>
      </LuxuryCard>
    );
  };

  return (
    <DashboardLayout>
      <div className="p-12 space-y-12">
        {/* Unified Header Section */}
        <PageHeader 
          title="ADMIN COMMAND CENTER"
          subtitle="ZARZĄDZANIE_SYSTEMEM_HEXXXO_GLOBAL"
          badge="System_Administrator_Access"
          badgeIcon={ShieldCheck}
          actions={
            <div className="flex gap-4 font-mono">
              <button className="bg-white/5 hover:bg-white/10 border border-white/10 px-6 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest text-white transition-all">
                EXPORT_LOGS
              </button>
              <button className="bg-hexxxo-pink text-white px-8 py-4 rounded-2xl font-black text-[10px] tracking-widest uppercase shadow-glow-pink hover:scale-105 active:scale-95 transition-all">
                GENERATE_REPORT
              </button>
            </div>
          }
        />

        {/* Stats Grid */}
        <div className="grid grid-cols-4 gap-6">
          <StatCard
            label="TOTAL_USERS"
            value={stats.totalUsers}
            icon={Users}
            color="hexxxo-cyan"
          />
          <StatCard
            label="MODELS_ACTIVE"
            value={stats.totalModels}
            icon={Activity}
            color="hexxxo-pink"
          />
          <StatCard
            label="MONTHLY_REVENUE"
            value={stats.totalRevenue}
            icon={DollarSign}
            color="emerald-400"
          />
          <StatCard
            label="LIVE_SESSIONS"
            value={stats.activeStreams}
            icon={TrendingUp}
            color="hexxxo-purple"
          />
        </div>

        {/* User Management Section */}
        <LuxuryCard className="p-0 overflow-hidden" glow>
          <div className="p-8 border-b border-white/5 flex items-center justify-between bg-white/1">
            <div className="flex items-center gap-6">
              <h3 className="text-white text-sm font-black uppercase tracking-[0.3em] italic font-mono">
                ZARZĄDZANIE_UŻYTKOWNIKAMI
              </h3>
              <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-xl">
                <Search className="w-3.5 h-3.5 text-white/20" />
                <input
                  type="text"
                  placeholder="SZUKAJ_ID_LUB_EMAIL..."
                  className="bg-transparent border-none focus:outline-none text-[10px] font-black text-white uppercase tracking-widest w-64 placeholder:text-white/10 font-mono"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <button aria-label="Filtruj" className="p-2.5 rounded-xl bg-white/5 border border-white/5 text-white/40 hover:text-white transition-colors">
                <Filter size={18} />
              </button>
              <button aria-label="Ustawienia" className="p-2.5 rounded-xl bg-white/5 border border-white/5 text-white/40 hover:text-white transition-colors">
                <Settings size={18} />
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left font-mono">
              <thead>
                <tr className="border-b border-white/5 text-[9px] font-black text-white/20 uppercase tracking-[0.4em]">
                  <th className="px-8 py-6">Użytkownik</th>
                  <th className="px-8 py-6">Rola</th>
                  <th className="px-8 py-6">Status</th>
                  <th className="px-8 py-6">Ostatnia_Aktywność</th>
                  <th className="px-8 py-6 text-right">Akcje</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {profiles.map((profile, i) => (
                  <motion.tr
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    key={profile.id}
                    className="hover:bg-white/2 transition-colors group"
                  >
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-4">
                        <div className="relative w-10 h-10 rounded-xl overflow-hidden border border-white/10">
                          <Image
                            src={
                              profile.avatar_url ||
                              `https://ui-avatars.com/api/?name=${profile.username}&background=ff2d75&color=fff`
                            }
                            alt={profile.username}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div>
                          <p className="text-white text-[11px] font-black uppercase italic tracking-tight font-serif">
                            {profile.full_name || "ANONYMOUS"}
                          </p>
                          <p className="text-white/20 text-[9px] font-mono lowercase">
                            @{profile.username}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <span
                        className={`text-[9px] font-black px-3 py-1 rounded-lg border tracking-widest uppercase ${
                          profile.role === "admin"
                            ? "bg-amber-500/10 border-amber-500/20 text-amber-500"
                            : profile.role === "model"
                              ? "bg-hexxxo-pink/10 border-hexxxo-pink/20 text-hexxxo-pink"
                              : "bg-white/5 border-white/10 text-white/40"
                        }`}
                      >
                        {profile.role}
                      </span>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_8px_#22c55e]" />
                        <span className="text-[9px] font-black text-green-500 uppercase tracking-widest">
                          ACTIVE
                        </span>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <span className="text-[10px] font-mono text-white/20">
                        {new Date(profile.updated_at).toLocaleString("pl-PL", {
                          hour: "2-digit",
                          minute: "2-digit",
                          day: "2-digit",
                          month: "2-digit",
                        })}
                      </span>
                    </td>
                    <td className="px-8 py-6 text-right">
                      <button aria-label="Więcej opcji" className="text-white/20 hover:text-white transition-colors">
                        <MoreVertical size={16} />
                      </button>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="p-8 border-t border-white/5 flex items-center justify-between text-[9px] font-black text-white/20 uppercase tracking-[0.2em] font-mono">
            <span>Pokazywanie {profiles.length} użytkowników</span>
            <div className="flex gap-4">
              <button className="hover:text-white transition-colors font-mono">
                POPRZEDNIA
              </button>
              <button className="hover:text-white transition-colors font-mono">
                NASTĘPNA
              </button>
            </div>
          </div>
        </LuxuryCard>

        {/* System Health Section */}
        <div className="grid grid-cols-3 gap-6">
          <LuxuryCard className="col-span-1 p-8" variant="glass">
            <h4 className="text-white text-[10px] font-black uppercase tracking-[0.3em] mb-6 flex items-center gap-2 font-mono">
              <Activity className="w-4 h-4 text-hexxxo-cyan" />
              STATUS_SERWERA
            </h4>
            <div className="space-y-4 font-mono">
              {[
                { name: "API_GATEWAY", status: "OK", color: "green-500" },
                { name: "AUTH_SERVICE", status: "OK", color: "green-500" },
                { name: "DATABASE_CLUSTER", status: "OK", color: "green-500" },
                { name: "REDIS_CACHE", status: "DEGRADED", color: "amber-500" },
                { name: "KAFKA_BROKER", status: "OK", color: "green-500" },
              ].map((s, i) => {
                const sStyles = COLOR_STYLES[s.color] ?? COLOR_STYLES["green-500"];
                return (
                  <div
                    key={i}
                    className="flex justify-between items-center bg-white/5 p-4 rounded-2xl border border-white/5"
                  >
                    <span className="text-[10px] font-black text-white/60 italic uppercase">
                      {s.name}
                    </span>
                    <div className="flex items-center gap-2">
                      <div
                        className={`w-1.5 h-1.5 rounded-full ${sStyles.bg} animate-pulse shadow-[0_0_8px_currentColor]`}
                      />
                      <span
                        className={`text-[9px] font-black ${sStyles.text} uppercase`}
                      >
                        {s.status}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </LuxuryCard>

          <LuxuryCard className="col-span-2 p-8" variant="solid" glow glowColor="amber">
            <h4 className="text-white text-[10px] font-black uppercase tracking-[0.3em] mb-6 flex items-center gap-2 font-mono">
              <AlertTriangle className="w-4 h-4 text-amber-500" />
              LOGI_SYSTEMOWE_CRITICAL
            </h4>
            <div className="space-y-3 font-mono text-[10px]">
              {[
                {
                  t: "12:44:02",
                  msg: "Failed authentication attempt: user_id: unknown, ip: 184.22.x.x",
                  type: "warn",
                },
                {
                  t: "12:43:15",
                  msg: "Database connection pool reaching limit (85%)",
                  type: "warn",
                },
                {
                  t: "12:40:01",
                  msg: 'Kafka Consumer Group "billing" rebalanced successfully',
                  type: "info",
                },
                {
                  t: "12:38:22",
                  msg: "KycVerification: user_id: 842..1b rejected (Selfie mismatch)",
                  type: "error",
                },
              ].map((l, i) => (
                <div
                  key={i}
                  className="flex gap-4 p-3 rounded-xl border border-white/5 bg-black/20"
                >
                  <span className="text-white/20 whitespace-nowrap">{l.t}</span>
                  <span
                    className={
                      l.type === "error"
                        ? "text-rose-500"
                        : l.type === "warn"
                          ? "text-amber-500"
                          : "text-hexxxo-cyan opacity-60"
                    }
                  >
                    [{l.type.toUpperCase()}] {l.msg}
                  </span>
                </div>
              ))}
            </div>
            <button className="w-full mt-6 py-4 rounded-2xl border border-dashed border-white/10 text-[9px] font-black text-white/20 uppercase tracking-[0.3em] hover:border-white/20 hover:text-white transition-all font-mono">
              VIEW_ALL_LOGS_STREAM
            </button>
          </LuxuryCard>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AdminDashboard;
