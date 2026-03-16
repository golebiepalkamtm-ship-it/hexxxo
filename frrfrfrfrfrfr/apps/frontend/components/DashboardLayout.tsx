"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { LucideIcon } from "lucide-react";
import {
  Play,
  Heart,
  Megaphone,
  MessageCircle,
  Wallet as WalletIcon,
  Bell,
  User,
  Shield,
  Search,
  Settings,
  LogOut,
  CreditCard,
  Moon,
  Volume2,
  Lock,
  ChevronRight,
  ExternalLink,
  Database,
  Activity,
  Menu,
  X,
  HelpCircle,
  TrendingUp,
  Video,
  Users,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { systemService } from "@/lib/api";
import { useRouter } from "next/navigation";
import { io } from "socket.io-client";
import { searchService, type Notification, type SearchResult } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
import { NeonColorPicker } from "@/components/NeonColorPicker";

const NavItem = ({
  icon: Icon,
  label,
  href,
  active = false,
  color = "hexxxo-pink",
}: {
  icon: LucideIcon;
  label: string;
  href: string;
  active?: boolean;
  color?: string;
}) => {
  const colorValue = color.startsWith("#") ? color : `var(--color-${color})`;

  return (
    <Link
      href={href}
      className={`group flex items-center gap-4 py-3 px-5 transition-all cursor-pointer relative rounded-2xl neon-glass border-none ${
        active
          ? "border-hexxxo-purple/50 shadow-[0_0_25px_rgba(188,19,254,0.2)]"
          : "text-white/60 hover:text-white hover:pl-7"
      }`}
    >
      <span className="shine" />
      <span className="glow" />
      <div className="inner flex items-center gap-4 w-full relative z-10">
        <div className="relative">
          <div
            className={`w-11 h-11 rounded-2xl flex items-center justify-center transition-all duration-500 relative z-10 ${
              active
                ? "bg-gradient-to-br from-green-500/15 to-green-500/10 scale-110"
                : "bg-white/5 group-hover:bg-gradient-to-br group-hover:from-green-500/12 group-hover:to-green-500/8 group-hover:scale-110"
            }`}
          >
            <Icon
              className={`w-6 h-6 transition-all duration-500 relative z-10 ${active ? "scale-110" : "group-hover:scale-110"}`}
              style={{
                color: active ? colorValue : undefined,
              }}
            />
          </div>
        </div>

        <span
          className={`text-[12px] font-bold tracking-wide uppercase leading-tight transition-all duration-500 relative z-10 ${active ? "text-white" : "text-white/70 group-hover:text-white group-hover:tracking-wider"}`}
        >
          {label}
        </span>

        {active && (
          <motion.div
            layoutId="activePointer"
            className="absolute right-4 w-1.5 h-1.5 rounded-full animate-pulse"
            style={{ backgroundColor: colorValue }}
          />
        )}
      </div>
    </Link>
  );
};

const DropdownPanel = ({
  children,
  title,
}: {
  children: React.ReactNode;
  title: string;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 15, scale: 0.95 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    exit={{ opacity: 0, y: 15, scale: 0.95 }}
    transition={{ type: "spring", damping: 25, stiffness: 400 }}
    className="absolute top-[85px] right-0 w-[420px] glass-card rounded-4xl border border-white/20 shadow-[0_30px_100px_rgba(0,0,0,0.95)] overflow-hidden z-1000 bg-background/99 backdrop-blur-3xl"
  >
    <div className="p-7 border-b border-white/10 bg-white/5 flex items-center justify-between">
      <h3 className="text-white text-[11px] font-black uppercase tracking-[0.4em] italic">
        {title}
      </h3>
      <div className="flex gap-1.5">
        <div className="w-1.5 h-1.5 rounded-full bg-hexxxo-pink animate-pulse" />
        <div className="w-1.5 h-1.5 rounded-full bg-hexxxo-purple animate-pulse [animation-delay:0.2s]" />
        <div className="w-1.5 h-1.5 rounded-full bg-hexxxo-cyan animate-pulse [animation-delay:0.4s]" />
      </div>
    </div>
    <div className="max-h-[500px] overflow-y-auto custom-scrollbar">
      {children}
    </div>
    <div className="p-5 bg-white/5 border-t border-white/10 text-center">
      <Link href={
        title.toLowerCase().includes("wiadomości") ? "/messages" :
        title.toLowerCase().includes("powiadomień") ? "/notifications" :
        title.toLowerCase().includes("zarządzaj kontem") || title.toLowerCase().includes("ustawienia") ? "/settings" : "/settings"
      }>
        <button className="text-[10px] font-black text-white/60 uppercase tracking-[0.3em] hover:text-hexxxo-pink transition-all hover:scale-105 active:scale-95">
          CENTRUM_DOWODZENIA_HEXXXO
        </button>
      </Link>
    </div>
  </motion.div>
);

const BackendStatus = () => {
  const [status, setStatus] = useState<"connecting" | "online" | "offline">(
    "connecting",
  );

  useEffect(() => {
    const check = async () => {
      try {
        await systemService.checkHealth();
        setStatus("online");
      } catch {
        setStatus("offline");
      }
    };
    check();
    const interval = setInterval(check, 30000); // Co 30 sekund
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center gap-3 bg-white/5 border border-white/10 px-4 py-2 rounded-2xl backdrop-blur-xl">
      <div
        className={`w-2 h-2 rounded-full animate-pulse shadow-[0_0_10px_currentColor] ${
          status === "online"
            ? "text-green-500 bg-green-500"
            : status === "offline"
              ? "text-rose-500 bg-rose-500"
              : "text-amber-500 bg-amber-500"
        }`}
      />
      <span className="text-[10px] font-black text-white/60 uppercase tracking-[0.2em]">
        GATEWAY_
        {status === "online"
          ? "CONNECTED"
          : status === "offline"
            ? "ERROR"
            : "CONNECTING"}
      </span>
    </div>
  );
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { user: authUser, profile, refreshWallet, signOut } = useAuth();

  const menuGroups = useMemo(() => ([
    {
      title: "MAIN",
      items: [
        { icon: Activity, label: "Dashboard", href: "/", color: "hexxxo-cyan" },
        { icon: Users, label: "Social Feed", href: "/feed", color: "hexxxo-pink" },
        { icon: Play, label: "Live Streams", href: "/showup", color: "hexxxo-purple" },
        { icon: Heart, label: "Dating", href: "/erodate", color: "rose-500" },
        { icon: MessageCircle, label: "Messages", href: "/messages", color: "hexxxo-cyan" },
        { icon: WalletIcon, label: "Wallet", href: "/wallet", color: "emerald-500" },
        { icon: User, label: "Profile", href: "/profile", color: "hexxxo-pink" },
      ],
    },
    ...(profile?.role === "model"
      ? [{
          title: "CREATOR",
          items: [
            { icon: TrendingUp, label: "Earnings", href: "/dashboard/host", color: "emerald-400" },
            { icon: Video, label: "My Streams", href: "/dashboard/host/sessions", color: "hexxxo-pink" },
          ],
        }]
      : []),
  ]), [profile?.role]);

  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [currentToast, setCurrentToast] = useState<Notification | null>(null);

  // Search State
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showSearchResults, setShowSearchResults] = useState(false);

  // Debounced Search Effect
  useEffect(() => {
    if (!searchQuery.trim() || searchQuery.length < 2) {
      setSearchResults([]);
      setShowSearchResults(false);
      return;
    }

    const timer = setTimeout(async () => {
      setIsSearching(true);
      setShowSearchResults(true);
      try {
        const results = await searchService.search(searchQuery);
        setSearchResults(results);
      } catch (err) {
        console.warn("Search failed", err);
      } finally {
        setIsSearching(false);
      }
    }, 400);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  const fetchWallet = useCallback(async () => {
    await refreshWallet();
  }, [refreshWallet]);

  useEffect(() => {
    const socket = io("http://localhost:5000/api/v1/notifications", {
      path: "/socket.io", // Gateway handles rewriting
      transports: ["websocket"]
    });

    socket.on("new_notification", (notif: Notification) => {
      setNotifications(prev => [notif, ...prev].slice(0, 10));
      setCurrentToast(notif);
      setTimeout(() => setCurrentToast(null), 5000);

      // Update wallet if it was a tip or recharge
      if (notif.type === "billing.tip" || notif.title.includes("Portfel")) {
        fetchWallet();
      }
    });

    return () => {
      socket.disconnect();
    };
  }, [fetchWallet]);

  // Wallet fetch is now handled by AuthContext
  useEffect(() => {
    fetchWallet();
  }, [fetchWallet]);

  const isAdmin = profile?.role === "admin";
  const finalMenuGroups = isAdmin
    ? [
        ...menuGroups,
        {
          title: "ADMIN_PANEL",
          items: [{ icon: Database, label: "Admin Panel", href: "/admin", color: "amber-500" }]
        }
      ]
    : menuGroups;

  const menuItems = finalMenuGroups.flatMap(group => group.items);

  const handleLogout = async () => {
    await signOut();
    router.push("/logout");
    router.refresh(); // Ważne dla middleware
  };

  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <main className="min-h-screen bg-background selection:bg-rose-500 selection:text-white font-sans relative">
      <div className="grain-overlay opacity-[0.05]" />

      {/* Global Toast Notification */}
      <AnimatePresence>
        {currentToast && (
          <motion.div
            initial={{ opacity: 0, x: 100, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 100, scale: 0.9 }}
            className="fixed top-24 right-8 z-2000 w-80 glass-card rounded-3xl p-6 border-hexxxo-pink/50 shadow-[0_20px_50px_rgba(255,45,117,0.4)] backdrop-blur-2xl bg-black/80"
          >
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-2xl bg-hexxxo-pink/20 text-hexxxo-pink">
                <Bell className="w-5 h-5 animate-bounce" />
              </div>
              <div>
                <h4 className="text-[11px] font-black uppercase text-white tracking-widest italic mb-1">
                  {currentToast.title}
                </h4>
                <p className="text-[10px] text-white/60 italic leading-relaxed">
                  {currentToast.message}
                </p>
              </div>
            </div>
            <motion.div
              initial={{ width: "100%" }}
              animate={{ width: "0%" }}
              transition={{ duration: 5, ease: "linear" }}
              className="absolute bottom-0 left-0 h-1 bg-hexxxo-pink"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-200 lg:hidden"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 bottom-0 w-80 bg-background/95 backdrop-blur-3xl z-201 lg:hidden border-r border-white/10 p-8 flex flex-col"
            >
              <div className="flex justify-between items-center mb-10">
                <Image src="/logo-removebg-preview.png" alt="Logo" width={120} height={40} unoptimized />
                <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 text-white/40 hover:text-white">
                  <X className="w-6 h-6" />
                </button>
              </div>
              <nav className="grow space-y-8 overflow-y-auto no-scrollbar pr-4">
                {finalMenuGroups.map((group) => (
                  <div key={group.title} className="space-y-4">
                    <h3 className="px-4 text-[9px] font-black text-white/20 uppercase tracking-[0.4em] mb-1">{group.title}</h3>
                    <div className="space-y-1">
                      {group.items.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setIsMobileMenuOpen(false)}
                          className={`flex items-center gap-4 p-4 rounded-2xl transition-all ${pathname === item.href ? "bg-hexxxo-pink/20 text-white border border-hexxxo-pink/30 shadow-lg shadow-hexxxo-pink/10" : "text-white/40 hover:bg-white/5"}`}
                        >
                          <item.icon className={`w-5 h-5 ${pathname === item.href ? "text-hexxxo-pink" : ""}`} />
                          <span className="text-[10px] font-black uppercase tracking-widest">{item.label}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </nav>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Floating Menu Elements - Desktop */}
      <div className="hidden lg:block">
        {/* Logo - Floating Element */}
        <div className="fixed left-6 top-6 z-50 cursor-pointer group">
          <motion.div
            onClick={() => router.push("/")}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="neon-glass w-[200px] h-[150px] flex items-center justify-center rounded-3xl overflow-hidden border-none"
          >
            <span className="shine" />
            <span className="glow" />
            <div className="inner relative z-10 w-full h-full flex items-center justify-center">
              <Image
                src="/logo-removebg-preview.png"
                alt="HEXXXO"
                width={180}
                height={135}
                className="object-contain relative z-10"
                style={{ filter: "drop-shadow(0 0 30px rgba(188,19,254,0.3)) drop-shadow(0 0 40px rgba(34,197,94,0.2))" }}
                priority
                unoptimized
              />
            </div>
          </motion.div>
        </div>

        {/* Menu Items - Floating Elements */}
        <div className="fixed left-6 top-[200px] z-50 space-y-3">
          {finalMenuGroups.flatMap((group) => group.items).map((item, index) => (
            <motion.div
              key={item.href}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <NavItem
                {...item}
                active={pathname === item.href}
              />
            </motion.div>
          ))}
        </div>

        {/* Status System - Floating Element */}
        <div className="fixed left-6 bottom-6 z-50 w-[200px]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="neon-glass p-4 rounded-3xl space-y-3 border-none"
          >
            <span className="shine" />
            <span className="glow glow-bottom" />
            <div className="inner relative z-10">
              <div className="flex items-center justify-between">
                <span className="text-[8px] font-black text-white/20 uppercase tracking-widest italic">Hub Network</span>
                <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)] animate-pulse" />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between items-center text-[8px]">
                  <span className="text-white/40 uppercase font-bold tracking-widest">Active</span>
                  <span className="text-white font-mono">12,402</span>
                </div>
                <div className="flex justify-between items-center text-[8px]">
                  <span className="text-white/40 uppercase font-bold tracking-widest">BTC</span>
                  <span className="text-amber-500 font-mono tracking-tighter">$68,421</span>
                </div>
                <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden shadow-inner">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "65%" }}
                    className="h-full bg-linear-to-r from-hexxxo-pink via-green-500 to-hexxxo-purple shadow-[0_0_10px_rgba(34,197,94,0.4)]"
                  />
                </div>
              </div>
              <Link href="/support" className="flex items-center justify-center gap-2 py-2 rounded-xl bg-gradient-to-r from-hexxxo-pink/8 to-hexxxo-purple/8 hover:from-hexxxo-pink/15 hover:to-hexxxo-purple/15 transition-all border border-hexxxo-pink/15 hover:border-hexxxo-pink/30 hover:shadow-[0_0_15px_rgba(255,45,117,0.3)] group">
                <HelpCircle className="w-3 h-3 text-hexxxo-pink/60 group-hover:text-hexxxo-pink drop-shadow-[0_0_6px_rgba(255,45,117,0.4)]" />
                <span className="text-[7px] font-black text-hexxxo-pink/60 uppercase tracking-widest group-hover:text-hexxxo-pink drop-shadow-[0_0_6px_rgba(255,45,117,0.3)]">Support</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Main Content Area */}
      <section className="flex flex-col min-h-screen bg-transparent relative z-20 lg:ml-[240px]">
        {/* Header */}
        <header
          ref={headerRef}
          className="h-[90px] border-b border-white/10 flex items-center justify-between px-10 shrink-0 bg-background/99 backdrop-blur-3xl sticky top-0 z-100 shadow-[0_10px_60px_rgba(0,0,0,0.9)]"
        >
          <div className="flex items-center gap-10">
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="p-3 bg-white/5 border border-white/10 rounded-2xl text-white/40 hover:text-white transition-all lg:hidden"
            >
              <Menu className="w-6 h-6" />
            </button>
            <div className="hidden lg:block">
              <BackendStatus />
            </div>

            {/* NEW SEARCH BAR */}
            <div className="relative group min-w-[350px]">
              <Search className={`absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 transition-colors ${isSearching ? "text-hexxxo-pink animate-pulse" : "text-white/20 group-focus-within:text-hexxxo-pink"}`} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onBlur={() => setTimeout(() => setShowSearchResults(false), 200)}
                onFocus={() => searchQuery.length >= 2 && setShowSearchResults(true)}
                placeholder="Szukaj modelki, usługi, ogłoszenia..."
                className="neon-input w-full py-3.5 pl-12 pr-4 text-[13px] text-white placeholder:text-white/30 focus:outline-none transition-all font-mono tracking-tight"
              />

              {/* SEARCH RESULTS DROPDOWN */}
              <AnimatePresence>
                {showSearchResults && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.98 }}
                    className="absolute top-[calc(100%+12px)] left-0 w-[450px] glass-card rounded-3xl border border-white/20 shadow-[0_30px_100px_rgba(0,0,0,0.8)] overflow-hidden z-200 bg-background/95 backdrop-blur-3xl"
                  >
                    <div className="p-5 border-b border-white/10 bg-white/5 flex items-center justify-between">
                      <span className="text-[10px] font-black text-white/30 uppercase tracking-[0.3em] italic">Wyniki Wyszukiwania</span>
                      <div className="flex items-center gap-2">
                        <div className={`w-1.5 h-1.5 rounded-full ${isSearching ? "bg-hexxxo-pink animate-ping" : "bg-white/10"}`} />
                        <span className="text-[8px] font-mono text-white/20">{searchResults.length} POZYCJI</span>
                      </div>
                    </div>

                    <div className="max-h-[400px] overflow-y-auto custom-scrollbar p-2 space-y-1">
                      {searchResults.length > 0 ? (
                        searchResults.map((res) => (
                          <Link
                            key={`${res.type}-${res.id}`}
                            href={res.type === "PROFILE" ? `/erodate` : res.type === "AD" ? `/eskort` : `/showup`}
                            className="flex items-center justify-between p-4 rounded-2xl hover:bg-white/10 transition-all group border border-transparent hover:border-white/10"
                            onClick={() => setShowSearchResults(false)}
                          >
                            <div className="flex items-center gap-4">
                              <div className={`w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 text-white/40 group-hover:text-hexxxo-cyan group-hover:bg-hexxxo-cyan/5 transition-all`}>
                                {res.type === "PROFILE" ? <User size={18} /> : res.type === "STREAM" ? <Play size={18} /> : <Megaphone size={18} />}
                              </div>
                              <div>
                                <h4 className="text-[11px] font-black text-white uppercase italic group-hover:text-hexxxo-cyan transition-colors">{res.name}</h4>
                                <div className="flex items-center gap-2 mt-0.5">
                                  <span className="text-[8px] font-bold text-white/30 uppercase tracking-widest">{res.category}</span>
                                  <span className="text-[8px] text-white/10">•</span>
                                  <span className="text-[8px] font-mono text-hexxxo-cyan uppercase italic">{res.city || "Global"}</span>
                                </div>
                              </div>
                            </div>
                            <ChevronRight size={14} className="text-white/10 group-hover:text-white group-hover:translate-x-1 transition-all" />
                          </Link>
                        ))
                      ) : (
                        <div className="p-12 text-center">
                          <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.3em] italic">Brak wyników dla &quot;{searchQuery}&quot;</p>
                        </div>
                      )}
                    </div>

                    <div className="p-4 bg-white/2 border-t border-white/5 text-center">
                      <button className="text-[8px] font-black text-hexxxo-pink/60 uppercase tracking-[0.4em] hover:text-hexxxo-pink transition-colors">ZAAWANSOWANE_FILTROWANIE_W_TOCU</button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          <div className="flex items-center gap-8 relative">
            <div className="flex gap-4 items-center">
              {/* Wiadomości */}
              <div
                onClick={() =>
                  setActiveDropdown(
                    activeDropdown === "messages" ? null : "messages",
                  )
                }
                className={`relative group cursor-pointer p-2.5 rounded-2xl glass-card border-none transition-all duration-300 ${activeDropdown === "messages" ? "shadow-[0_0_20px_rgba(0,210,255,0.3)]" : ""}`}
              >
                <MessageCircle
                  className={`w-5 h-5 transition-colors ${activeDropdown === "messages" ? "text-hexxxo-cyan" : "text-white/40 group-hover:text-hexxxo-cyan"}`}
                />
                <div className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-hexxxo-cyan text-[8px] font-black text-black ring-2 ring-[#111118] animate-pulse">
                  3
                </div>
              </div>

              {/* Powiadomienia */}
              <div
                onClick={() =>
                  setActiveDropdown(
                    activeDropdown === "notifications" ? null : "notifications",
                  )
                }
                className={`relative group cursor-pointer p-2.5 rounded-2xl glass-card border-none transition-all duration-300 ${activeDropdown === "notifications" ? "shadow-[0_0_20px_rgba(255,45,117,0.3)]" : ""}`}
              >
                <Bell
                  className={`w-5 h-5 transition-colors ${activeDropdown === "notifications" ? "text-hexxxo-pink" : "text-white/40 group-hover:text-hexxxo-pink"}`}
                />
                {notifications.length > 0 && (
                  <div className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[8px] font-black text-white ring-2 ring-[#111118]">
                    {notifications.length}
                  </div>
                )}
              </div>

              {/* Ustawienia Aplikacji */}
              <div
                onClick={() =>
                  setActiveDropdown(
                    activeDropdown === "settings" ? null : "settings",
                  )
                }
                className={`relative group cursor-pointer p-2.5 rounded-2xl glass-card border-none transition-all duration-300 ${activeDropdown === "settings" ? "shadow-[0_0_20px_rgba(255,255,255,0.2)]" : ""}`}
              >
                <Settings
                  className={`w-5 h-5 transition-all duration-500 ${activeDropdown === "settings" ? "text-white rotate-90" : "text-white/40 group-hover:text-white group-hover:rotate-90"}`}
                />
              </div>
            </div>

            <div
              onClick={() =>
                setActiveDropdown(
                  activeDropdown === "profile" ? null : "profile",
                )
              }
              className="flex items-center gap-4 pl-8 border-l border-white/10 group cursor-pointer"
            >
              <div className="text-right">
                <div className="flex items-center justify-end gap-2 mb-1">
                  <h4
                    className={`text-[12px] font-black uppercase italic leading-none transition-colors ${activeDropdown === "profile" ? "text-hexxxo-pink" : "text-white group-hover:text-hexxxo-pink"}`}
                  >
                    {profile ? profile.username || profile.full_name : authUser ? authUser.email?.split("@")[0] : "ŁADOWANIE..."}
                  </h4>
                  <User
                    className={`w-3 h-3 transition-colors ${activeDropdown === "profile" ? "text-hexxxo-pink" : "text-white/20 group-hover:text-hexxxo-pink"}`}
                  />
                </div>
              </div>
              <div
                className={`w-12 h-12 rounded-2xl overflow-hidden border-2 transition-all relative bg-[#0a0a0f]/80 ${activeDropdown === "profile" ? "border-hexxxo-pink/60" : "border-white/15 group-hover:border-hexxxo-pink/50"}`}
              >
                <Image
                  src={
                    profile?.avatar_url ||
                    `https://ui-avatars.com/api/?name=${authUser?.email}&background=ff2d75&color=fff`
                  }
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                  alt="avatar"
                  fill
                />
                <div
                  className={`absolute inset-0 bg-hexxxo-pink/20 transition-opacity flex items-center justify-center ${activeDropdown === "profile" ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`}
                >
                  <Settings className="w-5 h-5 text-white animate-spin-slow" />
                </div>
              </div>
            </div>

            {/* DROPDOWNS PANELS */}
            <AnimatePresence>
              {activeDropdown === "messages" && (
                <DropdownPanel title="Twoje Wiadomości">
                  <div className="p-2 space-y-1">
                    {[
                      {
                        name: "Anastazja_VIP",
                        msg: "Hej, czy jesteś dzisiaj dostępna?",
                        time: "2m",
                        online: true,
                        img: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=100",
                      },
                      {
                        name: "Krzysztof_99",
                        msg: "Wysłałem Ci prezent! 🥂",
                        time: "15m",
                        online: false,
                        img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100",
                      },
                      {
                        name: "Bella_Lux",
                        msg: "Dzięki za wczorajszy stream :D",
                        time: "1h",
                        online: true,
                        img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100",
                      },
                      {
                        name: "System_HEXXXO",
                        msg: "Twój portfel został doładowany.",
                        time: "3h",
                        online: true,
                        img: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=100",
                      },
                    ].map((m, i) => (
                      <Link
                        href="/messages"
                        key={i}
                        onClick={() => setActiveDropdown(null)}
                        className="flex items-center gap-4 p-4 rounded-2xl hover:bg-white/5 transition-all cursor-pointer group/item border border-transparent hover:border-white/5"
                      >
                        <div className="relative">
                          <div className="w-12 h-12 rounded-xl overflow-hidden border border-white/10">
                            <Image
                              src={m.img}
                              alt={m.name}
                              width={48}
                              height={48}
                              className="object-cover"
                            />
                          </div>
                          {m.online && (
                            <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-background shadow-[0_0_8px_#22c55e]" />
                          )}
                        </div>
                        <div className="grow min-w-0">
                          <div className="flex justify-between items-center mb-0.5">
                            <h4 className="text-[11px] font-black text-white uppercase italic group-hover/item:text-hexxxo-cyan transition-colors">
                              {m.name}
                            </h4>
                            <span className="text-[9px] font-mono text-white/20">
                              {m.time}
                            </span>
                          </div>
                          <p className="text-[10px] text-white/40 truncate italic">
                            {m.msg}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </DropdownPanel>
              )}

              {activeDropdown === "notifications" && (
                <DropdownPanel title="Centrum Powiadomień">
                  <div className="p-2 space-y-1">
                    {notifications.length > 0 ? (
                      notifications.map((n, i) => (
                        <Link
                          href="/notifications"
                          key={i}
                          onClick={() => setActiveDropdown(null)}
                          className="flex items-start gap-4 p-4 rounded-2xl hover:bg-white/5 transition-all cursor-pointer group/item"
                        >
                          <div
                            className={`p-2.5 rounded-xl bg-white/5 border border-white/10 text-white`}
                          >
                            <Bell className="w-4 h-4" />
                          </div>
                          <div className="grow">
                            <div className="flex justify-between items-center mb-0.5">
                              <h4 className="text-[11px] font-black text-white uppercase italic group-hover/item:text-hexxxo-pink transition-colors">
                                {n.title}
                              </h4>
                              <span className="text-[9px] font-mono text-white/20">
                                {new Date(n.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                              </span>
                            </div>
                            <p className="text-[10px] text-white/40 italic leading-relaxed">
                              {n.message}
                            </p>
                          </div>
                        </Link>
                      ))
                    ) : (
                      <div className="p-10 text-center text-white/20 uppercase text-[9px] font-black tracking-widest">
                        Brak nowych powiadomień
                      </div>
                    )}
                  </div>
                </DropdownPanel>
              )}

              {activeDropdown === "settings" && (
                <DropdownPanel title="Ustawienia Systemu">
                  <div className="p-4 space-y-6">
                    <div className="space-y-4">
                      <p className="text-[8px] font-black text-green-500 tracking-[0.2em] uppercase leading-none">
                        {profile?.role ?? "ONLINE"}
                      </p>
                      {[
                        {
                          label: "Tryb Nocny (OLED)",
                          icon: Moon,
                          active: true,
                        },
                        {
                          label: "Dźwięki Powiadomień",
                          icon: Volume2,
                          active: true,
                        },
                        {
                          label: "Tryb Prywatny (Incognito)",
                          icon: Lock,
                          active: false,
                        },
                      ].map((s, i) => (
                        <div
                          key={i}
                          className="flex items-center justify-between group/s"
                        >
                          <div className="flex items-center gap-3">
                            <s.icon className="w-4 h-4 text-white/40 group-hover/s:text-white transition-colors" />
                            <span className="text-[10px] font-black text-white/60 uppercase italic">
                              {s.label}
                            </span>
                          </div>
                          <div
                            className={`w-10 h-5 rounded-full p-1 transition-all cursor-pointer ${s.active ? "bg-hexxxo-pink shadow-[0_0_10px_#ff2d75]" : "bg-white/10"}`}
                          >
                            <div
                              className={`w-3 h-3 rounded-full bg-white shadow-sm transition-transform ${s.active ? "translate-x-5" : "translate-x-0"}`}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="h-px bg-white/5" />
                    <div className="space-y-3">
                      <button className="w-full flex items-center justify-between p-3.5 rounded-2xl hover:bg-white/5 border border-transparent hover:border-white/5 transition-all group/b">
                        <span className="text-[10px] font-black text-white/60 uppercase italic">
                          Język Interfejsu
                        </span>
                        <span className="text-[9px] font-mono text-hexxxo-cyan uppercase font-bold">
                          POLSKI (PL)
                        </span>
                      </button>
                      <Link href="/support" className="w-full flex items-center justify-between p-3.5 rounded-2xl hover:bg-white/5 border border-transparent hover:border-white/5 transition-all group/b">
                        <span className="text-[10px] font-black text-white/60 uppercase italic">
                          Zgłoś Problem
                        </span>
                        <ExternalLink className="w-3.5 h-3.5 text-white/20 group-hover/b:text-white transition-colors" />
                      </Link>
                    </div>
                  </div>
                </DropdownPanel>
              )}

              {activeDropdown === "profile" && (
                <DropdownPanel title="Zarządzaj Kontem">
                  <div className="p-2 space-y-1">
                    {[
                      {
                        label: "Edytuj Profil",
                        icon: User,
                        href: "/profile",
                        color: "text-white",
                      },
                      {
                        label: "Mój Portfel (1450 Ż)",
                        icon: CreditCard,
                        href: "/wallet",
                        color: "text-amber-400",
                      },
                      {
                        label: "Prywatność i Bezpieczeństwo",
                        icon: Shield,
                        href: "/settings",
                        color: "text-hexxxo-cyan",
                      },
                      {
                        label: "Wyloguj Się",
                        icon: LogOut,
                        href: "/logout",
                        color: "text-rose-500",
                      },
                    ].map((p, i) => (
                      <button
                        key={i}
                        onClick={() => {
                          if (p.label === "Wyloguj Się") {
                            handleLogout();
                          } else {
                            router.push(p.href);
                          }
                          setActiveDropdown(null);
                        }}
                        className="w-full flex items-center justify-between p-4 rounded-2xl hover:bg-white/5 transition-all group/p border border-transparent hover:border-white/5"
                      >
                        <div className="flex items-center gap-4">
                          <div
                            className={`p-2.5 rounded-xl bg-white/5 border border-white/10 ${p.color}`}
                          >
                            <p.icon className="w-4 h-4" />
                          </div>
                          <span className="text-[11px] font-black text-white uppercase italic group-hover/p:text-hexxxo-pink transition-colors">
                            {p.label}
                          </span>
                        </div>
                        <ChevronRight className="w-3 h-3 text-white/20 group-hover/p:translate-x-1 transition-transform" />
                      </button>
                    ))}
                  </div>
                </DropdownPanel>
              )}
            </AnimatePresence>
          </div>
        </header>

        <div className="grow w-full pb-32 lg:pb-0">{children}</div>

        {/* Mobile Bottom Navigation */}
        <div className="fixed bottom-0 left-0 right-0 h-20 bg-background/95 backdrop-blur-3xl border-t border-hexxxo-purple/20 flex items-center justify-around px-2 z-150 lg:hidden shadow-[0_-10px_40px_rgba(0,0,0,0.5)]">
           {menuItems.slice(0, 5).map((item) => (
             <Link 
               key={item.href}
               href={item.href}
               className={`flex flex-col items-center gap-1.5 py-2 px-3 rounded-2xl transition-all min-w-[60px] ${pathname === item.href ? "bg-gradient-to-b from-hexxxo-purple/15 to-green-500/10 border border-hexxxo-purple/30" : ""}`}
             >
                <item.icon className={`w-6 h-6 transition-colors ${pathname === item.href ? "text-hexxxo-purple drop-shadow-[0_0_8px_rgba(188,19,254,0.6)]" : "text-white/30"}`} />
                <span className={`text-[7px] font-black uppercase tracking-wider ${pathname === item.href ? "text-white" : "text-white/30"}`}>{item.label.split(' ')[0]}</span>
             </Link>
           ))}
        </div>
      </section>
      
      <NeonColorPicker />
    </main>
  );
}
