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
    <Link href={href}>
      <motion.div
        whileHover={{ scale: 1.02, x: 5 }}
        whileTap={{ scale: 0.98 }}
        className={`group luxury-card px-6 py-4 transition-all duration-500 overflow-visible relative ${
          active 
            ? "text-white opacity-100" 
            : "text-white/40 hover:text-white"
        }`}
      >
        {active && (
          <div className="absolute inset-0 border-2 border-hexxxo-cyan/30 rounded-3xl shadow-[0_0_20px_rgba(0,243,255,0.2)] pointer-events-none" />
        )}
        
        <div className="inner flex items-center gap-4 w-full relative z-10">
          <div className="relative">
            <div
              className={`w-11 h-11 rounded-2xl flex items-center justify-center transition-all duration-500 relative z-10 ${
                active
                  ? "bg-white/10 scale-110 shadow-[0_0_20px_rgba(255,45,117,0.2)]"
                  : "bg-white/5 group-hover:bg-white/10 group-hover:scale-110"
              }`}
            >
              <Icon
                className={`w-6 h-6 transition-all duration-500 relative z-10 ${active ? "scale-110" : "group-hover:scale-110"}`}
                style={{
                  color: active ? colorValue : undefined,
                }}
              />
            </div>
            {active && (
              <div 
                className="absolute inset-0 blur-xl opacity-40 animate-pulse"
                style={{ backgroundColor: colorValue }}
              />
            )}
          </div>

          <span
            className={`text-[12px] font-black uppercase tracking-[0.2em] transition-all duration-500 ${
              active ? "text-white italic" : "text-white/40 group-hover:text-white group-hover:translate-x-1"
            }`}
          >
            {label}
          </span>
          {active && (
            <div className="ml-auto w-1.5 h-1.5 rounded-full bg-hexxxo-cyan shadow-[0_0_10px_#00f3ff]" />
          )}
        </div>
      </motion.div>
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
    className="absolute top-[85px] right-0 w-[420px] luxury-card p-0 shadow-[0_30px_100px_rgba(0,0,0,0.95)] overflow-hidden z-1000"
  >
    <div className="p-7 border-b border-white/10 bg-white/5 flex items-center justify-between">
      <h3 className="text-white text-[11px] font-black uppercase tracking-[0.4em] italic neon-text-pink">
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
        <button className="premium-button text-[10px] w-full">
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
    <main className="min-h-screen bg-background selection:bg-rose-500 selection:text-white font-sans relative overflow-x-hidden">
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
                <Image src="/logo-removebg-preview.png" alt="Logo" width={220} height={75} unoptimized />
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
        {/* Logo - Direct placement without container */}
        <div className="fixed left-6 top-0 z-50 cursor-pointer group">
          <motion.div
            onClick={() => router.push("/")}
            whileHover={{ scale: 1.05, rotate: -1 }}
            whileTap={{ scale: 0.95 }}
            className="relative"
          >
            <Image
              src="/logo-removebg-preview.png"
              alt="HEXXXO"
              width={340}
              height={255}
              className="object-contain relative z-10 transition-all duration-700 group-hover:drop-shadow-[0_0_70px_rgba(157,0,255,1)]"
              style={{ filter: "drop-shadow(0 0 50px rgba(188,19,254,0.7)) drop-shadow(0 0 80px rgba(34,197,94,0.5))" }}
              priority
              unoptimized
            />
            {/* Ambient glow behind logo */}
            <div className="absolute inset-0 bg-hexxxo-purple/40 blur-[100px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
          </motion.div>
        </div>

        {/* Menu Items - Floating Elements */}
        <div className="fixed left-20 top-[340px] z-50 space-y-4">
          {/* Logo as Dynamic Shadow/Glow Source for Menu */}
          <div className="absolute -top-[350px] left-0 w-[400px] h-[1200px] bg-linear-to-b from-hexxxo-purple/30 via-hexxxo-pink/5 to-transparent pointer-events-none blur-[150px] -z-20 animate-ambient-breathe" />
          
          {finalMenuGroups.flatMap((group) => group.items).map((item, index) => (
            <motion.div
              key={item.href}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ 
                delay: index * 0.08,
                type: "spring",
                stiffness: 100,
                damping: 20
              }}
              className="relative group/nav-wrapper"
            >
              {/* Individual Liquid Glow per Button */}
              <div className={`absolute -inset-2 bg-gradient-to-r ${pathname === item.href ? 'from-hexxxo-pink/40 to-hexxxo-purple/40' : 'from-white/5 to-transparent'} blur-2xl opacity-0 group-hover/nav-wrapper:opacity-100 transition-opacity duration-700 -z-10`} />
              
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
      <section className="flex flex-col min-h-screen bg-transparent relative z-20 lg:ml-[340px] max-w-full overflow-x-hidden pb-40 lg:pb-0">
        {/* UNIFIED_ULTIMATE_HEADER */}
        <header
          ref={headerRef}
          className="h-[100px] flex items-center px-4 md:px-8 shrink-0 bg-background/20 backdrop-blur-3xl sticky top-0 z-100 w-full overflow-visible"
        >
          {/* UNIFIED_ULTIMATE_HEADER_BAR */}
          <div className="flex items-center gap-4 md:gap-8 w-full p-2.5 rounded-[2.5rem] bg-white/2 border border-white/10 shadow-[0_20px_80px_rgba(0,0,0,0.8),inset_0_0_20px_rgba(255,255,255,0.02)] backdrop-blur-4xl relative group/header-bar hover:border-white/20 transition-all duration-700">
            <div className="absolute inset-0 rounded-[inherit] shadow-[inset_0_0_40px_rgba(188,19,254,0.05),inset_0_0_60px_rgba(34,197,94,0.03)] pointer-events-none" />
            
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="p-3.5 bg-white/5 border border-white/10 rounded-2xl text-white/40 hover:text-white transition-all lg:hidden shrink-0 group/menu-btn active:scale-90"
            >
              <Menu className="w-5 h-5 group-hover/menu-btn:scale-110 transition-transform" />
            </button>
            
            <div className="hidden lg:block shrink-0">
              <BackendStatus />
            </div>

            {/* SEARCH_HUB_INTEGRATED */}
            <div className="flex-1 min-w-0 max-w-[500px] lg:min-w-[350px] relative group/search-integrated">
              <div 
                className="absolute inset-x-4 -bottom-2 h-8 opacity-0 group-focus-within/search-integrated:opacity-100 transition-opacity duration-700 pointer-events-none"
                style={{ 
                  background: 'rgba(57, 255, 20, 0.3)',
                  filter: 'blur(30px)',
                  borderRadius: '100%',
                  zIndex: -1
                }}
              />
              <div className="relative flex items-center luxury-card p-0 overflow-hidden border-hexxxo-green/10 group-focus-within/search-integrated:border-hexxxo-green/40 transition-all duration-700 bg-black/40 group-hover/search-integrated:bg-black/60">
                <Search className="absolute left-4 w-4 h-4 text-white/20 z-30 group-focus-within/search-integrated:text-hexxxo-green group-focus-within/search-integrated:drop-shadow-[0_0_8px_rgba(57,255,20,0.8)] transition-all" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onBlur={() => setTimeout(() => setShowSearchResults(false), 200)}
                  onFocus={() => searchQuery.length >= 2 && setShowSearchResults(true)}
                  placeholder="SZUKAJ_W_SYSTEMIE..."
                  className="w-full py-3.5 pl-12 pr-6 text-[12px] text-white placeholder:text-white/15 transition-all font-mono tracking-[0.2em] relative z-10 bg-transparent focus:outline-none"
                />
              </div>

              {/* DROPDOWN_RESULTS */}
              <AnimatePresence>
                {showSearchResults && (
                  <motion.div
                    initial={{ opacity: 0, y: 15, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 15, scale: 0.95 }}
                    className="absolute top-[calc(100%+12px)] left-0 w-full glass-card rounded-3xl border border-white/20 shadow-[0_40px_120px_rgba(0,0,0,0.9)] overflow-hidden z-2000 bg-background/98 backdrop-blur-4xl"
                  >
                    <div className="p-5 border-b border-white/10 bg-white/5 flex items-center justify-between">
                      <span className="text-[9px] font-black text-white/30 uppercase tracking-[0.3em] italic">System_Results</span>
                      <div className="flex items-center gap-2 text-[9px] font-mono text-white/20">
                        <div className={`w-1.5 h-1.5 rounded-full ${isSearching ? "bg-hexxxo-pink animate-ping" : "bg-white/10"}`} />
                        <span>{searchResults.length} NODES_FOUND</span>
                      </div>
                    </div>
                    <div className="max-h-[400px] overflow-y-auto custom-scrollbar p-2 space-y-1">
                      {searchResults.length > 0 ? (
                        searchResults.map((res) => (
                          <Link
                            key={`${res.type}-${res.id}`}
                            href={res.type === "PROFILE" ? `/erodate` : res.type === "AD" ? `/eskort` : `/showup`}
                            className="flex items-center justify-between p-4 rounded-2xl hover:bg-white/10 transition-all group/res border border-transparent hover:border-white/10"
                            onClick={() => setShowSearchResults(false)}
                          >
                            <div className="flex items-center gap-4">
                              <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 text-white/40 group-hover/res:text-hexxxo-cyan group-hover/res:bg-hexxxo-cyan/5 transition-all">
                                {res.type === "PROFILE" ? <User size={18} /> : res.type === "STREAM" ? <Play size={18} /> : <Megaphone size={18} />}
                              </div>
                              <div>
                                <h4 className="text-[11px] font-black text-white uppercase italic group-hover/res:text-hexxxo-cyan transition-colors">{res.name}</h4>
                                <p className="text-[8px] font-bold text-white/20 uppercase tracking-widest mt-0.5">{res.category}</p>
                              </div>
                            </div>
                            <ChevronRight size={14} className="text-white/10 group-hover/res:text-white" />
                          </Link>
                        ))
                      ) : (
                        <div className="p-12 text-center text-[10px] font-black text-white/15 uppercase tracking-widest">NO_DATA_MATCH</div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* ACTION_GROUP */}
            <div className="flex items-center gap-3 md:gap-5 shrink-0 px-2">
              {[
                { id: "messages", icon: MessageCircle, color: "hexxxo-cyan", count: 3 },
                { id: "notifications", icon: Bell, color: "hexxxo-pink", count: notifications.length },
                { id: "settings", icon: Settings, color: "white", count: 0 },
              ].map((btn) => {
                const isActive = activeDropdown === btn.id;
                const Icon = btn.icon;
                return (
                  <div
                    key={btn.id}
                    onClick={() => setActiveDropdown(isActive ? null : btn.id)}
                    className={`relative p-3 rounded-2xl glass-card transition-all duration-500 cursor-pointer hover:scale-110 active:scale-90 border-none group/icon-btn ${
                      isActive 
                        ? `shadow-[0_0_30px_var(--color-${btn.color})] bg-white/10` 
                        : "bg-white/3 hover:bg-white/8"
                    }`}
                  >
                    <Icon className={`w-5 h-5 transition-all duration-500 ${isActive ? `text-${btn.color} drop-shadow-[0_0_8px_currentColor]` : "text-white/30 group-hover/icon-btn:text-white"}`} />
                    {btn.count > 0 && (
                      <div className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full text-[8px] font-black text-white ring-2 ring-black bg-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.5)]">
                        {btn.count}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* PROFILE_HUB */}
            <div
              onClick={() => setActiveDropdown(activeDropdown === "profile" ? null : "profile")}
              className="flex items-center gap-3 md:gap-5 pl-4 md:pl-6 border-l border-white/10 group/profile-btn cursor-pointer shrink-0"
            >
              <div className="text-right hidden sm:block">
                <h4 className={`text-[12px] font-black uppercase italic tracking-tighter leading-none transition-all duration-500 ${activeDropdown === "profile" ? "text-hexxxo-pink drop-shadow-[0_0_8px_rgba(255,45,117,0.5)]" : "text-white group-hover/profile-btn:text-hexxxo-pink"}`}>
                  {profile ? profile.username : authUser?.email?.split("@")[0] || "USER"}
                </h4>
                <p className="text-[7px] font-mono text-white/15 uppercase tracking-widest mt-1">ACCESS: VIP</p>
              </div>
              <div
                className={`w-12 h-12 rounded-2xl overflow-hidden border-2 transition-all duration-500 relative bg-black/60 shadow-[0_0_20px_rgba(0,0,0,0.4)] ${activeDropdown === "profile" ? "border-hexxxo-pink scale-110" : "border-hexxxo-green/20 group-hover/profile-btn:border-hexxxo-pink/50"}`}
              >
                <Image
                  src={profile?.avatar_url || `https://ui-avatars.com/api/?name=${authUser?.email}&background=ff2d75&color=fff`}
                  className="object-cover group-hover/profile-btn:scale-110 transition-transform duration-700"
                  alt="avatar"
                  fill
                />
              </div>
            </div>
          </div>
        </header>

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
