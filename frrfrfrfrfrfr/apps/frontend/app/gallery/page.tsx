"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart,
  MessageCircle,
  Share2,
  Lock,
  Eye,
  Search,
  Camera,
  Play,
} from "lucide-react";
import Image from "next/image";
import DashboardLayout from "@/components/DashboardLayout";

const GALLERIES = [
  { id: 1, name: "Sunset Dreams", model: "Malwina_VIP", type: "IMAGE", locked: false, likes: "1.2k", img: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600" },
  { id: 2, name: "Late Night Secrets", model: "Kasia_Gold", type: "VIDEO", locked: true, price: "50 Ż", likes: "850", img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600" },
  { id: 3, name: "Artistic Shadows", model: "Elena_Sexy", type: "IMAGE", locked: false, likes: "3.4k", img: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=600" },
  { id: 4, name: "Morning Bliss", model: "Julia_V", type: "IMAGE", locked: true, price: "30 Ż", likes: "2.1k", img: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=600" },
  { id: 5, name: "Studio Session", model: "Anastazja", type: "VIDEO", locked: false, likes: "5k", img: "https://images.unsplash.com/photo-1517260739337-6799d239ce83?w=600" },
  { id: 6, name: "Neon Fantasy", model: "Bella_Rose", type: "IMAGE", locked: true, price: "100 Ż", likes: "12k", img: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=600" },
];

export default function GalleryPage() {
  const [filter, setFilter] = useState("ALL");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredGalleries = GALLERIES.filter(g => {
    if (filter === "VIDEO" && g.type !== "VIDEO") return false;
    if (filter === "LOCKED" && !g.locked) return false;
    if (searchQuery && !g.model.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  return (
    <DashboardLayout>
      <div className="p-12 min-h-screen relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-hexxxo-pink/20 to-transparent" />
        
        <header className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-8 h-1 bg-hexxxo-pink rounded-full" />
            <span className="text-hexxxo-pink text-[10px] font-black uppercase tracking-[0.6em]">Premium_Discovery_Feed</span>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <h1 className="text-7xl font-black text-white italic tracking-tighter uppercase leading-none drop-shadow-2xl">
              GALERIA <span className="text-white/20">MULTIMEDIALNA</span>
            </h1>
            
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <div className="relative group w-full sm:w-80">
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20 group-focus-within:text-hexxxo-pink transition-colors" />
                <input 
                  type="text" 
                  placeholder="SZUKAJ MODELKI..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-14 pr-6 text-xs text-white uppercase tracking-widest focus:outline-none focus:border-hexxxo-pink/50 transition-all"
                />
              </div>
              <div className="flex p-1.5 bg-white/5 rounded-2xl border border-white/5">
                {[
                  { id: "ALL", label: "Wszystko" },
                  { id: "VIDEO", label: "Wideo", icon: Play },
                  { id: "LOCKED", label: "Premium", icon: Lock },
                ].map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setFilter(f.id)}
                    className={`px-6 py-3 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all flex items-center gap-2 ${filter === f.id ? "bg-hexxxo-pink text-white shadow-pink-glow" : "text-white/30 hover:text-white"}`}
                  >
                    {f.icon && <f.icon size={12} />}
                    {f.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">
          <AnimatePresence>
            {filteredGalleries.map((g, i) => (
              <motion.div
                key={g.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="group relative"
              >
                <div className="glass-card rounded-[3rem] overflow-hidden aspect-4/5 relative border border-white/5 hover:border-hexxxo-pink/30 transition-all duration-700 shadow-2xl">
                  <Image 
                    src={g.img} 
                    alt={g.name} 
                    fill 
                    className={`object-cover transition-transform duration-[20s] group-hover:scale-110 ${g.locked ? 'blur-md grayscale brightness-50' : 'grayscale-[0.3] group-hover:grayscale-0'}`}
                  />
                  
                  {/* Category Badge */}
                  <div className="absolute top-8 left-8 z-20">
                    <span className="px-5 py-2 rounded-full bg-black/40 backdrop-blur-xl border border-white/10 text-[8px] font-black text-white/60 tracking-widest uppercase">
                      {g.type}
                    </span>
                  </div>

                  {/* Overlays */}
                  <div className="absolute inset-0 bg-linear-to-t from-black via-black/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

                  {/* Locked State */}
                  {g.locked && (
                    <div className="absolute inset-0 z-10 flex flex-col items-center justify-center p-10 text-center space-y-6">
                      <div className="w-20 h-20 rounded-full bg-hexxxo-pink/20 border border-hexxxo-pink/40 flex items-center justify-center text-hexxxo-pink shadow-pink-glow">
                        <Lock className="w-8 h-8" />
                      </div>
                      <div className="space-y-2">
                        <h4 className="text-2xl font-black italic uppercase tracking-tighter text-white">TREŚĆ_PREMIUM</h4>
                        <p className="text-[10px] font-black text-white/40 uppercase tracking-widest">ODBLOKUJ ZA <span className="text-hexxxo-pink">{g.price}</span></p>
                      </div>
                      <button className="bg-white text-black px-10 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-hexxxo-pink hover:text-white transition-all shadow-2xl">
                        ODBLOKUJ TERAZ
                      </button>
                    </div>
                  )}

                  {/* Info Bar */}
                  <div className="absolute bottom-0 left-0 right-0 p-10 transform translate-y-4 group-hover:translate-y-0 transition-all duration-700">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="relative w-10 h-10 rounded-xl overflow-hidden border border-white/20">
                        <Image src={`https://i.pravatar.cc/100?u=${g.id}`} alt="avatar" fill className="object-cover" />
                      </div>
                      <div>
                        <h3 className="text-xl font-black italic uppercase tracking-tighter text-white group-hover:text-hexxxo-pink transition-colors">{g.model}</h3>
                        <span className="text-[10px] font-mono text-white/30 truncate block max-w-[150px]">{g.name}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-6 border-t border-white/5">
                      <div className="flex items-center gap-6">
                        <div className="flex items-center gap-2 text-white/40 group-hover:text-hexxxo-pink transition-colors">
                          <Heart className="w-4 h-4" />
                          <span className="text-[10px] font-black">{g.likes}</span>
                        </div>
                        <div className="flex items-center gap-2 text-white/40">
                          <MessageCircle className="w-4 h-4" />
                          <span className="text-[10px] font-black">24</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Share2 className="w-4 h-4 text-white/40 hover:text-hexxxo-cyan cursor-pointer transition-colors" />
                        <Eye className="w-4 h-4 text-white/40 hover:text-white cursor-pointer transition-colors" />
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Floating Action Button */}
        <div className="fixed bottom-12 right-12 z-50">
          <motion.button 
            whileHover={{ scale: 1.1, rotate: 90 }}
            whileTap={{ scale: 0.9 }}
            className="w-16 h-16 rounded-4xl bg-hexxxo-cyan text-black flex items-center justify-center shadow-cyan-glow group"
          >
            <Camera className="w-8 h-8 group-hover:scale-110 transition-transform" />
          </motion.button>
        </div>
      </div>
    </DashboardLayout>
  );
}
