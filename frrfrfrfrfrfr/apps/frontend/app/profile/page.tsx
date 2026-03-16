"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  User,
  Shield,
  CreditCard,
  Bell,
  Fingerprint,
  Mail,
  Zap,
  Globe,
  Lock,
  Smartphone,
  CheckCircle,
  AlertCircle,
  Activity,
} from "lucide-react";
import Image from "next/image";
import DashboardLayout from "@/components/DashboardLayout";

const INDICATOR_BG: Record<string, string> = {
  "hexxxo-pink":   "bg-hexxxo-pink",
  "hexxxo-cyan":   "bg-hexxxo-cyan",
  "amber-500":     "bg-amber-500",
  "hexxxo-purple": "bg-hexxxo-purple",
  "emerald-400":   "bg-emerald-400",
};

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState("PROFIL");

  const menuItems = [
    {
      id: "PROFIL",
      icon: User,
      label: "Dane Podstawowe",
      color: "hexxxo-pink",
    },
    {
      id: "PRYWATNOSC",
      icon: Shield,
      label: "Prywatność & Security",
      color: "hexxxo-cyan",
    },
    {
      id: "PLATNOSCI",
      icon: CreditCard,
      label: "Metody Płatności",
      color: "amber-500",
    },
    {
      id: "POWIADOMIENIA",
      icon: Bell,
      label: "System Powiadomień",
      color: "hexxxo-purple",
    },
    {
      id: "WIADOMOSCI",
      icon: Mail,
      label: "Zarządzanie Wiadomościami",
      color: "emerald-400",
    },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case "PROFIL":
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-12"
          >
            <div className="flex items-center justify-between mb-12">
              <div>
                <h2 className="text-4xl font-black italic uppercase tracking-tighter">
                  IDENTYFIKATOR_UŻYTKOWNIKA
                </h2>
                <p className="text-white/30 text-xs font-black uppercase tracking-[0.4em] mt-2">
                  Weryfikacja biometryczna aktywna
                </p>
              </div>
              <div className="w-16 h-16 rounded-3xl bg-white/5 border border-white/10 flex items-center justify-center text-white/20">
                <Fingerprint className="w-8 h-8" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8">
              <div className="p-10 rounded-[3rem] bg-white/5 border border-white/10 space-y-4 group hover:border-hexxxo-pink transition-all">
                <span className="text-[10px] font-black text-hexxxo-pink uppercase tracking-widest">
                  NAZWA_PUBLICZNA
                </span>
                <div className="text-2xl font-black italic text-white uppercase tracking-tighter">
                  Joasia_Gwiazda
                </div>
              </div>
              <div className="p-10 rounded-[3rem] bg-white/5 border border-white/10 space-y-4 group hover:border-hexxxo-pink transition-all">
                <span className="text-[10px] font-black text-hexxxo-pink uppercase tracking-widest">
                  ADRES_E-MAIL
                </span>
                <div className="text-2xl font-black italic text-white/60 lowercase tracking-tighter">
                  joasia.g@hexxxo.net
                </div>
              </div>
            </div>

            <div className="p-12 rounded-[3.5rem] bg-linear-to-br from-hexxxo-pink/10 to-transparent border border-hexxxo-pink/20 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-12 opacity-5">
                <Zap className="w-40 h-40" />
              </div>
              <div className="flex items-center gap-6 mb-8">
                <div className="w-12 h-12 rounded-2xl bg-hexxxo-pink text-white flex items-center justify-center shadow-[0_0_20px_rgba(155,12,243,0.4)]">
                  <Lock className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-black italic uppercase tracking-tight">
                  POZIOM_WERYFIKACJI: PREMIUM
                </h3>
              </div>
              <p className="text-white/40 text-sm italic font-medium max-w-xl leading-relaxed">
                Twój profil przeszedł pełną weryfikację. Masz dostęp do
                priorytetowego wsparcia, natychmiastowych wypłat i ekskluzywnych
                pokoi na zbiorniku.
              </p>
            </div>
          </motion.div>
        );
      case "PRYWATNOSC":
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-10"
          >
            <div className="flex items-center gap-4 mb-12">
              <div className="w-1.5 h-10 bg-hexxxo-cyan rounded-full" />
              <h2 className="text-4xl font-black italic uppercase tracking-tighter">
                SECURITY_CORE
              </h2>
            </div>

            <div className="space-y-4">
              {[
                {
                  label: "TRYB_INCOGNITO_GLOBALNY",
                  desc: "Zawsze ukryty na listach aktywności",
                  active: true,
                },
                {
                  label: "SZYFROWANIE_AES_256",
                  desc: "Podwójne szyfrowanie bazy wiadomości",
                  active: true,
                },
                {
                  label: "UKRYWANIE_SALDA",
                  desc: "Saldo widoczne tylko w portfelu",
                  active: false,
                },
                {
                  label: "GEO-LOCK_REGION",
                  desc: "Blokada dostępu z wybranych krajów",
                  active: true,
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-10 rounded-[2.5rem] bg-white/5 hover:bg-white/10 transition-all border border-transparent hover:border-white/5"
                >
                  <div>
                    <h4 className="text-white text-lg font-black uppercase italic tracking-tighter">
                      {item.label}
                    </h4>
                    <p className="text-[10px] font-black text-white/20 uppercase tracking-widest mt-1">
                      {item.desc}
                    </p>
                  </div>
                  <div
                    className={`w-16 h-8 rounded-full p-1.5 cursor-pointer transition-all ${item.active ? "bg-hexxxo-cyan" : "bg-white/10"}`}
                  >
                    <div
                      className={`w-5 h-5 rounded-full bg-white transition-all ${item.active ? "translate-x-8" : "translate-x-0"}`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        );
      case "POWIADOMIENIA":
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <div className="flex items-center justify-between mb-12">
              <h2 className="text-4xl font-black italic uppercase tracking-tighter">
                PUSH_NOTIFICATIONS
              </h2>
              <div className="px-6 py-2 bg-hexxxo-purple/10 border border-hexxxo-purple/20 rounded-full">
                <span className="text-[10px] font-black text-hexxxo-purple uppercase tracking-widest">
                  STATUS: SYSTEM_READY
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { title: "NOWE_WIADOMOŚCI", icon: Mail, on: true },
                { title: "WPŁATY_ŻETONÓW", icon: CreditCard, on: true },
                { title: "ALERTY_STREAMINGU", icon: Activity, on: false },
                { title: "SPECJALNE_OFERTY", icon: Zap, on: true },
                { title: "LOGOWANIE_SYSTEM", icon: Globe, on: true },
                { title: "MODERACJA_FEED", icon: Shield, on: false },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="p-8 rounded-[2.5rem] bg-white/5 border border-white/5 flex items-center justify-between group hover:border-hexxxo-purple transition-all"
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${item.on ? "bg-hexxxo-purple/20 text-hexxxo-purple" : "bg-white/5 text-white/20"}`}
                    >
                      <item.icon className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-black uppercase tracking-widest text-white group-hover:text-hexxxo-purple transition-colors">
                      {item.title}
                    </span>
                  </div>
                  <div
                    className={`w-12 h-6 rounded-full p-1 transition-all ${item.on ? "bg-hexxxo-purple" : "bg-white/10"}`}
                  >
                    <div
                      className={`w-4 h-4 rounded-full bg-white transition-all ${item.on ? "translate-x-6" : "translate-x-0"}`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        );
      case "WIADOMOSCI":
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-10"
          >
            <div className="flex items-center gap-4 mb-12">
              <div className="w-1.5 h-10 bg-emerald-500 rounded-full" />
              <h2 className="text-4xl font-black italic uppercase tracking-tighter">
                MESSAGE_MANAGEMENT
              </h2>
            </div>

            <div className="p-12 rounded-[3.5rem] bg-white/5 border border-white/5 space-y-10">
              <div>
                <h4 className="text-white text-lg font-black uppercase italic tracking-tighter mb-4">
                  Ustawienia Prywatności Czatu
                </h4>
                <div className="space-y-4">
                  {[
                    "Tylko Twoje Dopasowania",
                    "Tylko Zweryfikowani",
                    "Automatyczne Ukrywanie Spamu",
                  ].map((opt, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between p-6 rounded-3xl bg-black border border-white/5 hover:border-emerald-500/30 transition-all cursor-pointer group"
                    >
                      <span className="text-sm font-black text-white/40 uppercase tracking-widest group-hover:text-white transition-colors">
                        {opt}
                      </span>
                      <CheckCircle
                        className={`w-5 h-5 ${i === 0 ? "text-emerald-500 shadow-[0_0_10px_#10b981]" : "text-white/5"}`}
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-8 rounded-4xl bg-emerald-500/10 border border-emerald-500/20 flex items-start gap-6">
                <AlertCircle className="w-6 h-6 text-emerald-500 mt-1" />
                <div>
                  <span className="text-xs font-black text-emerald-500 uppercase tracking-widest block mb-2">
                    Automatyczne Oczyszczanie
                  </span>
                  <p className="text-[10px] text-white/30 uppercase tracking-widest leading-relaxed">
                    System automatycznie usuwa wiadomości z folderu SPAM po 30
                    dniach nieaktywności. Szyfrowanie E2E uniemożliwia
                    odzyskanie skasowanych danych.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        );
      default:
        return null;
    }
  };

  return (
    <DashboardLayout>
      <div className="p-12 space-y-12 bg-[#0a0a0f] min-h-screen text-white overflow-y-auto no-scrollbar">
        {/* Header Section */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="w-2 h-10 bg-hexxxo-pink rounded-full shadow-[0_0_20px_rgba(214,28,107,0.4)]" />
            <div>
              <h1 className="text-4xl font-black text-white italic uppercase tracking-tighter">
                CENTRAL_HUB_PROFILU
              </h1>
              <p className="text-white/20 text-[10px] font-black uppercase tracking-[0.5em] mt-1">
                Zarządzaj swoją tożsamością i ustawieniami systemowymi
              </p>
            </div>
          </div>
          <div className="px-8 py-3 rounded-full bg-green-500/10 border border-green-500/20 flex items-center gap-4">
            <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
            <span className="text-[11px] font-black text-green-500 uppercase tracking-[0.2em]">
              VERIFIED_CORE_ACCESS
            </span>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-10">
          {/* Menu Sidebar */}
          <div className="col-span-12 lg:col-span-4 space-y-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="glass-card rounded-[3.5rem] p-12 flex flex-col items-center border-white/5 relative overflow-hidden"
            >
              <div className="absolute top-0 inset-x-0 h-1/2 bg-linear-to-b from-hexxxo-pink/5 to-transparent pointer-events-none" />

              <div className="relative mb-8 group">
                <div className="absolute -inset-4 bg-hexxxo-pink/20 blur-3xl rounded-full opacity-50 group-hover:opacity-100 transition-opacity" />
                <div className="w-48 h-48 rounded-[3.5rem] bg-black border-2 border-white/10 relative overflow-hidden flex items-center justify-center p-2">
                  <div className="relative w-full h-full rounded-[3rem] overflow-hidden grayscale hover:grayscale-0 transition-all duration-700">
                    <Image
                      src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=600"
                      alt="avatar"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="absolute bottom-4 right-4 w-10 h-10 rounded-2xl bg-hexxxo-pink flex items-center justify-center text-white shadow-xl hover:scale-110 transition-transform cursor-pointer border-2 border-black">
                    <Smartphone className="w-5 h-5" />
                  </div>
                </div>
              </div>

              <h2 className="text-3xl font-black italic uppercase tracking-tighter mb-2 group">
                Joasia_Gwiazda
              </h2>
              <div className="flex items-center gap-4 mb-12">
                <span className="px-3 py-1 rounded-lg bg-hexxxo-pink/10 text-hexxxo-pink text-[9px] font-black uppercase tracking-widest italic border border-hexxxo-pink/20">
                  PREMIUM_ACCOUNT
                </span>
                <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
                <span className="text-white/40 text-[9px] font-mono uppercase tracking-[0.2em]">
                  ID: 9981-AF
                </span>
              </div>

              <div className="w-full space-y-3">
                {menuItems.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`group flex items-center justify-between p-6 rounded-4xl transition-all cursor-pointer border-2 ${activeTab === item.id ? "bg-white text-black border-white shadow-3xl" : "text-white/40 border-transparent hover:bg-white/5"}`}
                  >
                    <div className="flex items-center gap-6">
                      <item.icon
                        className={`w-6 h-6 transition-transform group-hover:scale-110 ${activeTab === item.id ? "text-black" : ""}`}
                      />
                      <span className="text-[11px] font-black uppercase tracking-[0.2em]">
                        {item.label}
                      </span>
                    </div>
                    {activeTab === item.id && (
                      <div
                        className={`w-3 h-3 rounded-full animate-pulse ${INDICATOR_BG[item.color] ?? "bg-hexxxo-pink"}`}
                      />
                    )}
                  </div>
                ))}
              </div>
            </motion.div>

            <div className="glass-card rounded-[2.5rem] p-10 border border-white/5">
              <div className="flex items-center justify-between mb-6">
                <h5 className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40">
                  SYSTEM_VISIBILITY
                </h5>
                <span className="text-emerald-400 font-mono text-[10px] uppercase font-black">
                  HIGH
                </span>
              </div>
              <div className="h-4 w-full bg-white/5 rounded-2xl overflow-hidden p-1 border border-white/5">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "85%" }}
                  className="h-full bg-emerald-500 rounded-xl shadow-[0_0_20px_rgba(16,185,129,0.5)]"
                />
              </div>
            </div>
          </div>

          {/* Content Area */}
          <div className="col-span-12 lg:col-span-8">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="glass-card rounded-[4rem] p-20 border-white/5 min-h-200 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-96 h-96 bg-linear-to-bl from-white/5 to-transparent pointer-events-none" />

              {renderContent()}

              <div className="absolute bottom-20 left-20 right-20 flex pt-12 border-t border-white/5">
                <button className="flex-1 py-7 rounded-3xl bg-white text-black font-black uppercase tracking-[0.5em] text-[13px] shadow-[0_20px_50px_rgba(255,245,240,0.1)] hover:scale-[1.02] active:scale-95 transition-all">
                  ZAPISZ_ZMIANY_KONFIGURACJI
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
