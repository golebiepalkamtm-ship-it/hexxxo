"use client";

import React, { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import {
  Search,
  Send,
  Plus,
  MoreVertical,
  Phone,
  Video,
  Smile,
  Paperclip,
  CheckCheck,
  Star,
  ShieldAlert
} from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";

const contacts = [
  { id: 1, name: "Malwina_VIP", lastMsg: "Widzimy się o 22? 🔥", time: "12:45", online: true, unread: 2, avatar: "https://i.pravatar.cc/150?u=1" },
  { id: 2, name: "Kasia_Gold", lastMsg: "Twoje żetony dotarły, dziękuję!", time: "Wczoraj", online: false, unread: 0, avatar: "https://i.pravatar.cc/150?u=2" },
  { id: 3, name: "Elena_Sexy", lastMsg: "Zapraszam na mojego nowego streama", time: "09:12", online: true, unread: 0, avatar: "https://i.pravatar.cc/150?u=3" },
  { id: 4, name: "Anastazja", lastMsg: "Dostałeś moje zdjęcia?", time: "11:20", online: false, unread: 5, avatar: "https://i.pravatar.cc/150?u=4" },
  { id: 5, name: "Szymon (Moderator)", lastMsg: "Twoje zgłoszenie zostało rozpatrzone", time: "Poniedziałek", online: true, unread: 0, avatar: "https://i.pravatar.cc/150?u=5" },
];

const messages = [
  { id: 1, text: "Hej, co tam?", sender: "them", time: "12:40" },
  { id: 2, text: "Wszystko super, czekam na Twój dzisiejszy show!", sender: "me", time: "12:42" },
  { id: 3, text: "Widzimy się o 22? 🔥", sender: "them", time: "12:45" },
];

export default function MessagesPage() {
  const [selectedContact, setSelectedContact] = useState(contacts[0]);
  const [inputText, setInputText] = useState("");

  return (
    <DashboardLayout>
      <div className="h-[calc(100vh-90px)] flex overflow-hidden">
        {/* Contacts Sidebar */}
        <div className="w-96 border-r border-white/5 bg-background/40 backdrop-blur-2xl flex flex-col">
          <div className="p-8 border-b border-white/5">
            <h1 className="text-3xl font-black text-white italic tracking-tighter uppercase mb-6 drop-shadow-lg">
              WIADOMOŚCI <span className="text-hexxxo-pink">PRO</span>
            </h1>
            <div className="relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20 group-focus-within:text-hexxxo-cyan transition-colors" />
              <input 
                type="text" 
                placeholder="Szukaj rozmowy..."
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 pl-12 pr-4 text-xs text-white placeholder:text-white/20 focus:outline-none focus:border-hexxxo-cyan/50 focus:bg-white/8 transition-all"
              />
            </div>
          </div>

          <div className="grow overflow-y-auto custom-scrollbar p-4 space-y-2">
            {contacts.map((contact) => (
              <motion.div
                key={contact.id}
                whileHover={{ scale: 1.02, x: 5 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setSelectedContact(contact)}
                className={`p-4 rounded-3xl cursor-pointer transition-all duration-300 relative group overflow-hidden ${
                  selectedContact.id === contact.id 
                    ? "bg-linear-to-r from-hexxxo-purple/20 to-hexxxo-pink/20 border border-white/10 shadow-lg" 
                    : "hover:bg-white/5 border border-transparent"
                }`}
              >
                {selectedContact.id === contact.id && (
                  <div className="absolute inset-0 bg-linear-to-r from-hexxxo-purple/20 to-hexxxo-pink/10 opacity-50" />
                )}
                
                <div className="flex items-center gap-4 relative z-10">
                  <div className="relative w-14 h-14 shrink-0">
                    <Image 
                      src={contact.avatar} 
                      alt={contact.name} 
                      fill 
                      className="rounded-2xl object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                    />
                    {contact.online && (
                      <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-4 border-[#0a0a0f] shadow-[0_0_10px_#22c55e]" />
                    )}
                  </div>
                  <div className="grow min-w-0">
                    <div className="flex justify-between items-center mb-1">
                      <h3 className={`text-sm font-black tracking-tight italic uppercase ${selectedContact.id === contact.id ? "text-white" : "text-white/80"}`}>
                        {contact.name}
                      </h3>
                      <span className="text-[9px] font-mono text-white/30 truncate ml-2">
                        {contact.time}
                      </span>
                    </div>
                    <p className="text-[11px] text-white/40 truncate font-medium uppercase tracking-wider">
                      {contact.lastMsg}
                    </p>
                  </div>
                  {contact.unread > 0 && (
                    <div className="shrink-0 w-5 h-5 bg-hexxxo-pink rounded-full flex items-center justify-center text-[8px] font-black text-white shadow-[0_0_15px_rgba(255,45,117,0.5)]">
                      {contact.unread}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="p-6">
            <button className="w-full bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl py-4 flex items-center justify-center gap-3 group transition-all">
              <Plus className="w-4 h-4 text-hexxxo-purple group-hover:rotate-90 transition-transform duration-500" />
              <span className="text-[10px] font-black text-white uppercase tracking-[0.2em]">NOWA_ROZMOWA</span>
            </button>
          </div>
        </div>

        {/* Chat Area */}
        <div className="grow flex flex-col bg-background/20 backdrop-blur-3xl relative">
          {/* Header */}
          <div className="h-[100px] border-b border-white/5 px-10 flex items-center justify-between z-10">
            <div className="flex items-center gap-5">
              <div className="relative w-14 h-14">
                <Image 
                  src={selectedContact.avatar} 
                  alt={selectedContact.name} 
                  fill 
                  className="rounded-2xl object-cover border border-white/10 shadow-2xl"
                />
              </div>
              <div>
                <h2 className="text-xl font-black text-white italic uppercase tracking-tighter">
                  {selectedContact.name}
                </h2>
                <div className="flex items-center gap-2">
                  <div className={`w-1.5 h-1.5 rounded-full ${selectedContact.online ? "bg-green-500 shadow-[0_0_8px_#22c55e] animate-pulse" : "bg-white/20"}`} />
                  <span className="text-[9px] font-black text-white/40 uppercase tracking-widest">
                    {selectedContact.online ? "ONLINE_TERAZ" : "OFFLINE_WIDOCZNY"}
                  </span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <button className="p-3 rounded-2xl bg-white/5 border border-white/5 hover:border-hexxxo-purple/50 hover:bg-hexxxo-purple/10 text-white/40 hover:text-white transition-all">
                <Phone className="w-5 h-5" />
              </button>
              <button className="p-3 rounded-2xl bg-white/5 border border-white/5 hover:border-hexxxo-cyan/50 hover:bg-hexxxo-cyan/10 text-white/40 hover:text-white transition-all">
                <Video className="w-5 h-5" />
              </button>
              <button className="p-3 rounded-2xl bg-white/5 border border-white/5 hover:border-hexxxo-pink/50 hover:bg-hexxxo-pink/10 text-white/40 hover:text-white transition-all">
                <MoreVertical className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Messages Feed */}
          <div className="grow overflow-y-auto p-10 space-y-8 custom-scrollbar relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-hexxxo-purple/5 blur-[120px] pointer-events-none" />
            
            <div className="flex justify-center mb-10">
              <span className="px-4 py-1.5 rounded-full bg-white/5 border border-white/5 text-[9px] font-mono text-white/30 uppercase tracking-[0.2em]">
                POŁĄCZENIE SZYFROWANE E2EE_v4
              </span>
            </div>

            {messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.sender === "me" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[60%] group relative ${msg.sender === "me" ? "items-end" : "items-start"}`}>
                  <div className={`p-5 rounded-4xl text-sm font-medium tracking-tight ${
                    msg.sender === "me" 
                      ? "bg-hexxxo-purple text-white shadow-[0_10px_30px_rgba(188,19,254,0.3)] rounded-br-none" 
                      : "bg-white/5 backdrop-blur-xl border border-white/10 text-white/90 rounded-bl-none"
                  }`}>
                    {msg.text}
                  </div>
                  <div className={`flex items-center gap-2 mt-2 px-2 ${msg.sender === "me" ? "justify-end" : "justify-start"}`}>
                    <span className="text-[9px] font-mono text-white/20 uppercase tracking-widest">{msg.time}</span>
                    {msg.sender === "me" && <CheckCheck className="w-3 h-3 text-hexxxo-cyan" />}
                  </div>
                </div>
              </div>
            ))}

            {/* Typing Indicator */}
            {selectedContact.online && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-3"
              >
                <div className="flex gap-1 bg-white/5 px-4 py-3 rounded-2xl border border-white/5">
                  <span className="w-1 h-1 bg-hexxxo-pink rounded-full animate-bounce" />
                  <span className="w-1 h-1 bg-hexxxo-pink rounded-full animate-bounce [animation-delay:0.2s]" />
                  <span className="w-1 h-1 bg-hexxxo-pink rounded-full animate-bounce [animation-delay:0.4s]" />
                </div>
                <span className="text-[9px] font-black text-white/20 uppercase tracking-widest italic">{selectedContact.name} pisze...</span>
              </motion.div>
            )}
          </div>

          {/* Footer Input */}
          <div className="p-8 border-t border-white/5 bg-background/40 backdrop-blur-3xl z-10">
            <div className="flex items-center gap-6 max-w-6xl mx-auto">
              <button className="p-4 rounded-2xl bg-white/5 text-white/30 hover:text-hexxxo-pink transition-colors">
                <Paperclip className="w-5 h-5" />
              </button>
              
              <div className="grow relative">
                <input 
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder={`Napisz do ${selectedContact.name}...`}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-6 pr-16 text-sm text-white focus:outline-none focus:border-hexxxo-purple/50 focus:bg-white/8 transition-all shadow-inner"
                />
                <button className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-xl text-white/20 hover:text-yellow-400 transition-colors">
                  <Smile className="w-5 h-5" />
                </button>
              </div>

              <button className="p-5 rounded-2xl bg-hexxxo-pink text-white shadow-[0_10px_30px_rgba(255,45,117,0.4)] hover:scale-105 active:scale-95 transition-all group">
                <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>

        {/* Right Info Panel */}
        <div className="w-80 border-l border-white/5 bg-background/60 backdrop-blur-2xl p-8 hidden xl:flex flex-col overflow-y-auto no-scrollbar">
          <div className="text-center mb-10">
            <div className="relative w-32 h-32 mx-auto mb-6">
              <Image 
                src={selectedContact.avatar} 
                alt={selectedContact.name} 
                fill 
                className="rounded-[2.5rem] object-cover border-2 border-white/10 shadow-3xl" 
              />
              <div className="absolute -bottom-2 -right-2 bg-yellow-400 p-2 rounded-xl shadow-xl border-4 border-[#0a0a0f]">
                <Star className="w-4 h-4 text-black fill-current" />
              </div>
            </div>
            <h2 className="text-2xl font-black text-white italic tracking-tighter uppercase mb-1">{selectedContact.name}</h2>
            <span className="text-[10px] font-black text-hexxxo-pink uppercase tracking-[0.3em]">MODELKA_PREMIUM</span>
          </div>

          <div className="space-y-8">
            <section>
              <h3 className="text-[10px] font-black text-white/30 uppercase tracking-[0.4em] mb-4">STATYSTYKI_RELACJI</h3>
              <div className="grid grid-cols-1 gap-3">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                  <p className="text-[9px] font-black text-white/30 uppercase mb-1">WYDANE_ŻETONY</p>
                  <p className="text-xl font-black text-white italic">4,280 Ż</p>
                </div>
                <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                  <p className="text-[9px] font-black text-white/30 uppercase mb-1">CZAS_NA_LIVE</p>
                  <p className="text-xl font-black text-white italic">12h 45m</p>
                </div>
              </div>
            </section>

            <section>
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-[10px] font-black text-white/30 uppercase tracking-[0.4em]">UDOSTĘPNIONE</h3>
                <span className="text-[9px] font-black text-hexxxo-cyan uppercase cursor-pointer hover:underline">ZOBACZ_Wszystko</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="aspect-square relative rounded-xl overflow-hidden border border-white/10 hover:border-hexxxo-pink transition-all cursor-pointer group">
                    <Image src={`https://images.unsplash.com/photo-${1515886000000 + i}?auto=format&fit=crop&q=80&w=150`} alt="Media" fill className="object-cover grayscale group-hover:grayscale-0 transition-all" />
                  </div>
                ))}
              </div>
            </section>

            <button className="w-full bg-rose-500/10 hover:bg-rose-500 border border-rose-500/30 text-rose-500 hover:text-white py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all mt-auto flex items-center justify-center gap-3">
              <ShieldAlert className="w-4 h-4" />
              ZGŁOŚ_NARUSZENIE
            </button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
