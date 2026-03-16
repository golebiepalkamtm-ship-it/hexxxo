"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { 
  Play, 
  Settings, 
  Volume2, 
  Maximize, 
  Users, 
  Heart, 
  Gift, 
  MessageSquare, 
  ChevronLeft,
  Crown,
  Zap,
  Shield,
  Send,
  Lock,
  Star
} from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import DashboardLayout from "@/components/DashboardLayout";
import { streamingService } from "@/lib/api";

export default function StreamPlayerPage() {
  const router = useRouter();
  const [isChatOpen, setIsChatOpen] = useState(true);
  const [messages, setMessages] = useState([
    { id: 1, user: "Krzysztof", text: "Ślicznie wyglądasz! 😍", type: "chat", gold: false },
    { id: 2, user: "Admin_Hex", text: "Przypominamy o regulaminie strefy VIP", type: "system", gold: false },
    { id: 3, user: "Oskar_99", text: "WYSŁAŁ CHAMPAGNE 🥂", type: "gift", gold: true },
    { id: 4, user: "Malwina_VIP", text: "Dzięki Oskar! Uwielbiam to! ❤️", type: "host", gold: false },
  ]);
  const [inputText, setInputText] = useState("");
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = () => {
    if (!inputText.trim()) return;
    setMessages([...messages, { 
      id: Date.now(), 
      user: "TY", 
      text: inputText, 
      type: "chat", 
      gold: false 
    }]);
    setInputText("");
  };

  const handleEnterPrivate = async () => {
    try {
      // In a real app, streamInfo.host would be an ID or we'd get it from params
      const res = await streamingService.createPrivateShow("model_123", 50); 
      if (res.success) {
        router.push(`/darkroom/${res.roomId}`);
      }
    } catch (err) {
      console.error(err);
      alert("BŁĄD: NIE MASZ WYSTARCZAJĄCYCH ŚRODKÓW LUB MODELKA JEST ZAJĘTA.");
    }
  };

  const streamInfo = {
    host: "Malwina_VIP",
    title: "PRIVATE SHOW / NO LIMITS / DANCING 💃",
    viewers: "1,245",
    tags: ["BRUNETKA", "DANCE", "VIP_ONLY", "TOP_STREAM"],
    goal: { current: 1450, target: 2000, label: "PRYWATNY SHOW" }
  };

  return (
    <DashboardLayout>
      <div className="flex h-[calc(100vh-80px)] overflow-hidden bg-black">
        
        {/* LEFT: PLAYER AREA (Main View) */}
        <div className="grow relative flex flex-col">
          {/* Header Info (Floating) */}
          <div className="absolute top-0 left-0 right-0 z-30 p-8 flex items-center justify-between bg-linear-to-b from-black/80 to-transparent">
            <div className="flex items-center gap-6">
              <button 
                onClick={() => router.back()}
                className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-hexxxo-pink transition-all"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <div>
                <div className="flex items-center gap-3">
                  <h1 className="text-2xl font-black italic text-white uppercase tracking-tighter shadow-2xl">
                    {streamInfo.host}
                  </h1>
                  <span className="px-3 py-1 bg-hexxxo-pink rounded-lg text-[8px] font-black uppercase tracking-widest text-white shadow-pink-glow">
                    LIVE
                  </span>
                </div>
                <p className="text-white/40 text-[10px] font-black uppercase tracking-widest mt-1">
                  {streamInfo.title}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <div className="flex items-center gap-3 px-6 py-2 rounded-full bg-white/5 border border-white/10">
                <Users className="w-4 h-4 text-hexxxo-cyan" />
                <span className="text-sm font-black italic text-white">{streamInfo.viewers}</span>
              </div>
              <button 
                onClick={handleEnterPrivate}
                className="px-8 py-3 rounded-2xl bg-hexxxo-pink text-white font-black uppercase italic text-xs tracking-widest shadow-pink-glow hover:scale-105 transition-all"
              >
                WEJDŹ DO PRYWATNEGO
              </button>
            </div>
          </div>

          {/* Video Container */}
          <div className="grow relative bg-[#0a0a0f] overflow-hidden flex items-center justify-center">
            {/* Fake Video Content using Image/Overlay */}
            <div className="absolute inset-0 z-0">
               <Image 
                src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=1500" 
                alt="Stream" 
                fill 
                className="object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black via-transparent to-black/40" />
            </div>

            {/* Centered Play Button (if paused) */}
            <div className="relative z-10 w-24 h-24 rounded-full bg-white/10 backdrop-blur-3xl border border-white/20 flex items-center justify-center text-white cursor-pointer hover:scale-110 transition-transform">
              <Play className="w-10 h-10 ml-2 fill-current" />
            </div>

            {/* Goal Tracker (Floating Overlay) */}
            <div className="absolute bottom-32 left-10 z-20 w-80 glass-card rounded-4xl p-6 border-white/10 space-y-4 shadow-3xl">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-black uppercase tracking-widest text-white/40">CEL_PROGRAMU: {streamInfo.goal.label}</span>
                <span className="text-xs font-black italic text-hexxxo-pink">{((streamInfo.goal.current / streamInfo.goal.target) * 100).toFixed(0)}%</span>
              </div>
              <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                <motion.div 
                   initial={{ width: 0 }}
                   animate={{ width: `${(streamInfo.goal.current / streamInfo.goal.target) * 100}%` }}
                   className="h-full bg-linear-to-r from-hexxxo-purple to-hexxxo-pink shadow-pink-glow"
                />
              </div>
              <div className="flex justify-between text-[9px] font-black uppercase tracking-widest text-white/20">
                <span>{streamInfo.goal.current} Ż</span>
                <span>CEL: {streamInfo.goal.target} Ż</span>
              </div>
            </div>
          </div>

          {/* Custom Controls */}
          <div className="h-24 px-10 border-t border-white/5 flex items-center justify-between bg-black/80 backdrop-blur-xl shrink-0 z-30">
            <div className="flex items-center gap-8">
              <button className="text-white hover:text-hexxxo-pink transition-colors"><Play size={24} /></button>
              <div className="flex items-center gap-4">
                <Volume2 size={24} className="text-white/40" />
                <div className="w-32 h-1.5 bg-white/5 rounded-full overflow-hidden relative">
                   <div className="absolute inset-0 bg-white/40 w-[60%]" />
                </div>
              </div>
            </div>

            <div className="flex items-center gap-10">
              <div className="flex gap-4">
                <button className="w-12 h-12 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center text-white/40 hover:text-white"><Settings size={20} /></button>
                <button className="w-12 h-12 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center text-white/40 hover:text-white"><Maximize size={20} /></button>
              </div>
              <div className="h-10 w-px bg-white/10" />
              <button className="bg-hexxxo-cyan/20 border border-hexxxo-cyan/30 text-hexxxo-cyan px-8 py-3 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] hover:bg-hexxxo-cyan hover:text-white transition-all">
                PODGLĄD_MULTICAM
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT: CHAT & INTERACTION PANEL */}
        <div className={`w-96 flex flex-col bg-[#0a0a0f] border-l border-white/5 transition-all duration-500 ${isChatOpen ? "translate-x-0" : "translate-x-full"}`}>
          {/* Chat Header */}
          <div className="h-20 px-8 flex items-center justify-between border-b border-white/5 bg-white/2">
            <div className="flex items-center gap-3">
              <MessageSquare className="w-5 h-5 text-hexxxo-pink" />
              <h2 className="text-sm font-black italic uppercase tracking-widest text-white">LIVE_CHAT</h2>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-white/20 hover:text-white cursor-pointer"><Settings size={14} /></div>
              <div onClick={() => setIsChatOpen(!isChatOpen)} className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-white/20 hover:text-white cursor-pointer"><ChevronLeft className={`w-4 h-4 transform ${isChatOpen ? "rotate-180" : ""}`} /></div>
            </div>
          </div>

          {/* Messages Feed */}
          <div className="grow overflow-y-auto no-scrollbar p-6 space-y-4">
            {messages.map((msg) => (
              <motion.div 
                key={msg.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className={`p-4 rounded-2xl border ${
                  msg.gold 
                    ? "bg-yellow-500/10 border-yellow-500/20 shadow-[0_0_15px_rgba(234,179,8,0.1)]" 
                    : msg.type === "system" 
                    ? "bg-white/2 border-white/5" 
                    : msg.type === "host"
                    ? "bg-hexxxo-pink/10 border-hexxxo-pink/20"
                    : "bg-white/5 border-transparent"
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    {msg.gold && <Crown size={12} className="text-yellow-500" />}
                    {msg.type === "host" && <Star size={12} className="text-hexxxo-pink fill-current" />}
                    <span className={`text-[10px] font-black uppercase tracking-tight italic ${
                      msg.gold ? "text-yellow-500" : msg.type === "host" ? "text-hexxxo-pink" : "text-white/40"
                    }`}>
                      {msg.user}
                    </span>
                  </div>
                  <span className="text-[8px] font-mono text-white/10">12:45</span>
                </div>
                <p className={`text-[11px] font-medium leading-relaxed ${
                  msg.gold ? "text-yellow-200" : "text-white/80"
                }`}>
                  {msg.text}
                </p>
              </motion.div>
            ))}
            <div ref={chatEndRef} />
          </div>

          {/* Quick Interaction Buttons */}
          <div className="p-6 grid grid-cols-4 gap-3 bg-white/2 border-t border-white/5">
            {[Heart, Gift, Crown, Shield].map((Icon, idx) => (
              <button 
                key={idx}
                className="w-full aspect-square rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white/20 hover:scale-110 hover:text-hexxxo-pink hover:border-hexxxo-pink/50 transition-all"
              >
                <Icon size={18} />
              </button>
            ))}
          </div>

          {/* Chat Input */}
          <div className="p-6 border-t border-white/5">
            <div className="relative">
              <input 
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
                placeholder="NAPISZ DO MODELKI..."
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-6 pr-14 text-xs text-white focus:outline-none focus:border-hexxxo-pink/50 focus:bg-white/8 transition-all"
              />
              <button 
                onClick={handleSendMessage}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-xl text-hexxxo-pink hover:scale-110 active:scale-95 transition-all"
              >
                <Send size={18} />
              </button>
            </div>
            <div className="mt-4 flex items-center justify-between">
              <div className="flex items-center gap-2 text-[8px] font-black text-white/20 uppercase tracking-widest">
                <Lock size={10} /> SZYFROWANIE_WŁĄCZONE
              </div>
              <div className="flex items-center gap-2 text-[8px] font-black text-hexxxo-cyan uppercase tracking-widest cursor-pointer hover:text-white transition-colors">
                <Zap size={10} /> POWIĘKSZ_TIP
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
