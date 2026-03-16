"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  Heart,
  Star,
  Activity,
  ChevronLeft,
  MessageCircle,
  Camera,
  Verified,
  User,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import DashboardLayout from "@/components/DashboardLayout";

export default function EskortDetailPage() {
  useParams<{ id: string }>();
  const [selectedImage, setSelectedImage] = useState(0);

  const images = [
    "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=1200",
    "https://images.unsplash.com/photo-1524250502761-1ac6f2e30d43?auto=format&fit=crop&q=80&w=1200",
    "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=1200",
    "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&q=80&w=1200",
  ];

  const profile = {
    name: "Sonia VIP",
    age: 24,
    city: "Wrocław",
    district: "Krzyki",
    price: "350 PLN",
    rating: 4.9,
    reviewsCount: 124,
    status: "ONLINE",
    bio: "Cześć! Jestem Sonia. Oferuję niezapomniane chwile w atmosferze pełnego relaksu i dyskrecji. Jestem osobą otwartą, komunikatywną i zawsze dbam o to, aby każde spotkanie było wyjątkowe. Zapraszam do mojego prywatnego apartamentu lub z dojazdem.",
    stats: [
      { label: "Wzrost", value: "172 cm" },
      { label: "Waga", value: "54 kg" },
      { label: "Biust", value: "3 (C)" },
      { label: "Włosy", value: "Blond" },
      { label: "Oczy", value: "Niebieskie" },
    ],
    services: [
      "Masaż Erotic Gold",
      "Girlfriend Experience",
      "Prywatne Spotkanie",
      "Kąpiel w pianie",
      "Kolacja we dwoje",
      "Wyjścia eventowe",
    ],
  };

  return (
    <DashboardLayout>
      <div className="flex flex-col min-h-screen bg-[#0a0a0f] text-white">
        {/* Header Navigation */}
        <div className="sticky top-0 z-40 px-10 py-6 bg-background/80 backdrop-blur-3xl border-b border-white/5 flex items-center justify-between">
          <Link
            href="/eskort"
            className="flex items-center gap-3 text-white/40 hover:text-hexxxo-pink transition-colors group"
          >
            <div className="w-10 h-10 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-hexxxo-pink/20 transition-all">
              <ChevronLeft className="w-6 h-6" />
            </div>
            <span className="text-[11px] font-black uppercase tracking-widest">
              POWRÓT DO LISTY
            </span>
          </Link>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-2xl border border-white/10">
              <Star className="w-4 h-4 text-yellow-500 fill-current" />
              <span className="text-sm font-black italic">
                {profile.rating}
              </span>
              <span className="text-[10px] text-white/20 uppercase tracking-widest font-mono ml-1">
                ({profile.reviewsCount}_REVIEWS)
              </span>
            </div>
            <button aria-label="Dodaj do ulubionych" className="w-12 h-12 rounded-2xl bg-white/5 hover:bg-rose-500/20 hover:text-rose-500 flex items-center justify-center border border-white/10 transition-all">
              <Heart className="w-6 h-6" />
            </button>
          </div>
        </div>

        <div className="p-10 grid grid-cols-12 gap-10">
          {/* LEFT: GALLERY & BIO */}
          <div className="col-span-12 lg:col-span-8 space-y-10">
            {/* Gallery Section */}
            <section className="relative rounded-[3rem] overflow-hidden group">
              <div className="aspect-video relative">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedImage}
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.8 }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={images[selectedImage]}
                      alt={profile.name}
                      fill
                      className="object-cover"
                      priority
                    />
                  </motion.div>
                </AnimatePresence>

                {/* Overlays */}
                <div className="absolute inset-0 bg-linear-to-t from-black via-transparent to-transparent opacity-60" />

                {/* Image Navigator */}
                <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-3 z-20">
                  {images.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImage(idx)}
                      aria-label={`Zdjęcie ${idx + 1}`}
                      className={`h-1.5 transition-all duration-500 rounded-full ${selectedImage === idx ? "w-12 bg-hexxxo-pink shadow-[0_0_15px_#9b0cf3]" : "w-4 bg-white/30 hover:bg-white/50"}`}
                    />
                  ))}
                </div>

                {/* Tags */}
                <div className="absolute bottom-10 left-10 flex gap-4">
                  <div className="px-5 py-2.5 bg-hexxxo-pink rounded-2xl flex items-center gap-2 shadow-2xl">
                    <Verified className="w-5 h-5" />
                    <span className="text-xs font-black uppercase tracking-widest">
                      VERIFIED_PROFILE
                    </span>
                  </div>
                  <div className="px-5 py-2.5 bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl flex items-center gap-2">
                    <Camera className="w-4 h-4 text-hexxxo-cyan" />
                    <span className="text-xs font-black uppercase tracking-widest">
                      REAL_PHOTOS
                    </span>
                  </div>
                </div>
              </div>
            </section>

            {/* About / Bio */}
            <section className="glass-card rounded-[3rem] p-12 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-10 opacity-5">
                <User className="w-40 h-40 rotate-12" />
              </div>
              <h2 className="text-3xl font-black italic uppercase tracking-tighter mb-8 bg-linear-to-r from-white to-white/40 bg-clip-text text-transparent">
                O MNIE
              </h2>
              <p className="text-lg text-white/60 leading-relaxed font-medium max-w-3xl italic">
                &ldquo;{profile.bio}&rdquo;
              </p>

              <div className="grid grid-cols-2 lg:grid-cols-5 gap-6 mt-12">
                {profile.stats.map((stat, idx) => (
                  <div
                    key={idx}
                    className="bg-white/5 rounded-3xl p-6 border border-white/5 hover:border-hexxxo-pink/20 transition-all hover:-translate-y-1"
                  >
                    <span className="text-[10px] font-mono text-white/20 uppercase tracking-widest block mb-1">
                      {stat.label}
                    </span>
                    <span className="text-xl font-black italic text-white tracking-tighter">
                      {stat.value}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* Services */}
            <section className="glass-card rounded-[3rem] p-12">
              <h2 className="text-3xl font-black italic uppercase tracking-tighter mb-10">
                USŁUGI & CENNIK
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {profile.services.map((service, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-6 rounded-4xl bg-white/5 border border-white/5 group hover:bg-hexxxo-pink/5 hover:border-hexxxo-pink/20 transition-all"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-hexxxo-pink/10 flex items-center justify-center text-hexxxo-pink group-hover:scale-110 transition-transform">
                        <Activity className="w-5 h-5" />
                      </div>
                      <span className="text-sm font-bold uppercase tracking-wide text-white/80">
                        {service}
                      </span>
                    </div>
                    <span className="text-xs font-mono text-white/20 group-hover:text-hexxxo-pink transition-colors">
                      AVAILABLE
                    </span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* RIGHT: CONTACT & BOOKING */}
          <div className="col-span-12 lg:col-span-4 space-y-10">
            <div className="sticky top-28 space-y-10">
              {/* Quick Info Card */}
              <div className="glass-card rounded-[3rem] p-10 border-white/10 shadow-3xl bg-linear-to-br from-white/10 to-transparent">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-4 h-4 rounded-full bg-green-500 animate-pulse shadow-[0_0_15px_#22c55e]" />
                  <span className="text-sm font-black text-green-500 uppercase tracking-[0.3em]">
                    AVAILABLE_NOW
                  </span>
                </div>

                <div className="mb-10">
                  <h1 className="text-5xl font-black italic uppercase tracking-tighter mb-2">
                    {profile.name}
                  </h1>
                  <div className="flex items-center gap-3">
                    <MapPin className="w-4 h-4 text-hexxxo-pink" />
                    <span className="text-lg font-bold text-white/60 tracking-tight uppercase">
                      {profile.city}, {profile.district}
                    </span>
                  </div>
                </div>

                <div className="p-8 rounded-[2.5rem] bg-black/60 border border-white/10 mb-10">
                  <span className="text-[11px] font-mono text-white/20 uppercase tracking-widest block mb-2">
                    STARTING_PRICE
                  </span>
                  <div className="flex items-end gap-3">
                    <span className="text-5xl font-black text-white italic tracking-tighter leading-none">
                      {profile.price}
                    </span>
                    <span className="text-xs font-bold text-white/20 uppercase pb-1">
                      / GODZINA
                    </span>
                  </div>
                </div>

                <div className="space-y-4">
                  <button aria-label="Zadzwoń teraz" className="w-full py-6 rounded-2xl bg-hexxxo-pink text-white font-black italic uppercase tracking-[0.2em] shadow-[0_15px_30px_rgba(155,12,243,0.3)] hover:scale-[1.02] active:scale-95 transition-all text-sm">
                    ZADZWOŃ TERAZ
                  </button>
                  <div className="grid grid-cols-2 gap-4">
                    <button aria-label="Kontakt przez Telegram" className="py-5 rounded-2xl bg-white/5 border border-white/10 hover:bg-hexxxo-cyan/20 hover:text-hexxxo-cyan transition-all flex items-center justify-center gap-2">
                      <MessageCircle className="w-5 h-5" />
                      <span className="text-[10px] font-black uppercase tracking-widest">
                        TELEGRAM
                      </span>
                    </button>
                    <button aria-label="Kontakt przez WhatsApp" className="py-5 rounded-2xl bg-white/5 border border-white/10 hover:bg-green-500/20 hover:text-green-500 transition-all flex items-center justify-center gap-2">
                      <MessageCircle className="w-5 h-5" />
                      <span className="text-[10px] font-black uppercase tracking-widest">
                        WHATSAPP
                      </span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Availability Calendar (Simulated) */}
              <div className="glass-card rounded-[3rem] p-10">
                <h4 className="text-xs font-black uppercase tracking-[0.4em] mb-8 text-white/20 border-b border-white/5 pb-4">
                  TERMINARZ_PRACY
                </h4>
                <div className="space-y-3">
                  {[
                    {
                      day: "PONIEDZIAŁEK",
                      time: "18:00 - 02:00",
                      active: true,
                    },
                    { day: "WTOREK", time: "18:00 - 02:00", active: true },
                    { day: "ŚRODA", time: "WOLNE", active: false },
                    { day: "CZWARTEK", time: "18:00 - 02:00", active: true },
                    { day: "PIĄTEK", time: "14:00 - 04:00", active: true },
                    { day: "SOBOTA", time: "14:00 - 04:00", active: true },
                    { day: "NIEDZIELA", time: "WOLNE", active: false },
                  ].map((schedule, idx) => (
                    <div
                      key={idx}
                      className="flex justify-between items-center text-[10px] font-bold"
                    >
                      <span className="text-white/40 tracking-widest uppercase">
                        {schedule.day}
                      </span>
                      <span
                        className={
                          schedule.active ? "text-hexxxo-cyan" : "text-white/10"
                        }
                      >
                        {schedule.time}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Reviews Summary */}
              <div className="glass-card rounded-[3rem] p-10 bg-linear-to-br from-hexxxo-pink/5 to-transparent">
                <div className="flex justify-between items-center mb-6">
                  <h4 className="text-xs font-black uppercase tracking-[0.4em] text-white/20">
                    OPINIE
                  </h4>
                  <Link
                    href="#"
                    className="text-[9px] font-black text-hexxxo-pink uppercase tracking-widest hover:underline"
                  >
                    ZOBACZ_WSZYSTKIE
                  </Link>
                </div>
                <div className="flex items-center gap-1.5 mb-6">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star
                      key={s}
                      className="w-4 h-4 text-yellow-500 fill-current"
                    />
                  ))}
                </div>
                <div className="bg-black/20 rounded-2xl p-6 italic text-sm text-white/60 leading-relaxed relative">
                  <span className="absolute top-2 left-4 text-4xl text-hexxxo-pink opacity-20">
                    &ldquo;
                  </span>
                  Pojawiłam się u Sonii na masaż i było po prostu fenomenalnie.
                  Atmosfera, zapach, dotyk - wszystko 10/10. Na pewno wrócę!
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
