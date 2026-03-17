"use client";

import React, { useState, useEffect, useMemo } from "react";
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
import { useMessaging } from "@/hooks/useMessaging";
import { useAuth } from "@/context/AuthContext";
import { socialService } from "@/lib/api";
import { formatDistanceToNow } from "date-fns";
import { pl } from "date-fns/locale";

export default function MessagesPage() {
  const { user } = useAuth();
  const { 
    messages: chatMessages, 
    conversations, 
    sendMessage, 
    loadConversations, 
    isConnected 
  } = useMessaging(user?.id);
  
  const [selectedConversationId, setSelectedConversationId] = useState<string | null>(null);
  const [inputText, setInputText] = useState("");

  useEffect(() => {
    if (user?.id) {
      loadConversations();
    }
  }, [user?.id, loadConversations]);

  const selectedConversation = useMemo(() => {
    return conversations.find(c => c.id === selectedConversationId) || conversations[0];
  }, [conversations, selectedConversationId]);

  useEffect(() => {
    if (conversations.length > 0 && !selectedConversationId) {
      const firstConvId = conversations[0].id;
      // Use requestAnimationFrame or just let it be if it's necessary for initial select
      // Actually, the error is about "synchronously within an effect" - typical for React 18+ strict rules
      setTimeout(() => setSelectedConversationId(firstConvId), 0);
    }
  }, [conversations, selectedConversationId]);

  const filteredMessages = useMemo(() => {
    if (!selectedConversationId) return [];
    return chatMessages.filter(m => 
      m.sender_id === selectedConversationId || m.receiver_id === selectedConversationId
    );
  }, [chatMessages, selectedConversationId]);

  const handleSend = () => {
    if (!inputText.trim() || !selectedConversationId) return;
    sendMessage(selectedConversationId, inputText);
    setInputText("");
  };

  return (
    <DashboardLayout>
      <div className="h-[calc(100vh-90px)] flex overflow-hidden bg-black/20">
        {/* Contacts Sidebar */}
        <div className="w-96 luxury-card m-4 flex flex-col relative">
          <div className="luxury-card-glow opacity-20" />
          <div className="p-8 border-b border-white/5 relative z-10">
            <h1 className="text-3xl font-black text-white italic tracking-tighter uppercase mb-6 drop-shadow-lg">
              WIADOMOŚCI <span className="neon-text-pink">PRO</span>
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
            {conversations.length === 0 && (
              <div className="flex flex-col items-center justify-center h-full opacity-20 italic">
                <p className="text-[10px] uppercase tracking-widest">Brak rozmów</p>
              </div>
            )}
            {conversations.map((contact) => (
              <motion.div
                key={contact.id}
                whileHover={{ scale: 1.02, x: 5 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setSelectedConversationId(contact.id)}
                className={`p-4 rounded-3xl cursor-pointer transition-all duration-300 relative group overflow-hidden ${
                  selectedConversationId === contact.id 
                    ? "bg-linear-to-r from-hexxxo-purple/20 to-hexxxo-pink/20 border border-white/10 shadow-lg" 
                    : "hover:bg-white/5 border border-transparent"
                }`}
              >
                {selectedConversationId === contact.id && (
                  <div className="absolute inset-0 bg-linear-to-r from-hexxxo-purple/20 to-hexxxo-pink/10 opacity-50" />
                )}
                
                <div className="flex items-center gap-4 relative z-10">
                  <div className="relative w-14 h-14 shrink-0">
                    <Image 
                      src={contact.avatar || `https://i.pravatar.cc/150?u=${contact.id}`} 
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
                      <h3 className={`text-sm font-black tracking-tight italic uppercase ${selectedConversationId === contact.id ? "text-white" : "text-white/80"}`}>
                        {contact.name || "Użytkownik"}
                      </h3>
                      <span className="text-[9px] font-mono text-white/30 truncate ml-2">
                        {contact.last_message_at ? formatDistanceToNow(new Date(contact.last_message_at), { locale: pl, addSuffix: true }) : ''}
                      </span>
                    </div>
                    <p className="text-[11px] text-white/40 truncate font-medium uppercase tracking-wider">
                      {contact.last_message || "Brak wiadomości"}
                    </p>
                  </div>
                  {contact.unread_count > 0 && (
                    <div className="shrink-0 w-5 h-5 bg-hexxxo-pink rounded-full flex items-center justify-center text-[8px] font-black text-white shadow-[0_0_15px_rgba(255,45,117,0.5)]">
                      {contact.unread_count}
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
        <div className="grow flex flex-col luxury-card m-4 relative">
          <div className="luxury-card-glow opacity-20" />
          {selectedConversation ? (
            <>
              {/* Header */}
              <div className="h-[100px] border-b border-white/5 px-10 flex items-center justify-between z-10">
                <div className="flex items-center gap-5">
                  <div className="relative w-14 h-14">
                    <Image 
                      src={selectedConversation.avatar || `https://i.pravatar.cc/150?u=${selectedConversation.id}`} 
                      alt={selectedConversation.name} 
                      fill 
                      className="rounded-2xl object-cover border border-white/10 shadow-2xl"
                    />
                  </div>
                  <div>
                    <h2 className="text-xl font-black text-white italic uppercase tracking-tighter neon-text-cyan">
                      {selectedConversation.name || "Użytkownik"}
                    </h2>
                    <div className="flex items-center gap-2">
                      <div className={`w-1.5 h-1.5 rounded-full ${selectedConversation.online ? "bg-green-500 shadow-[0_0_8px_#22c55e] animate-pulse" : "bg-white/20"}`} />
                      <span className="text-[9px] font-black text-white/40 uppercase tracking-widest">
                        {selectedConversation.online ? "ONLINE_TERAZ" : "OFFLINE_WIDOCZNY"}
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className={`px-4 py-2 rounded-xl text-[8px] font-black uppercase tracking-widest ${isConnected ? 'text-green-500 bg-green-500/10' : 'text-rose-500 bg-rose-500/10'}`}>
                    {isConnected ? 'POŁĄCZONO' : 'ŁĄCZENIE...'}
                  </div>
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

                {filteredMessages.map((msg) => (
                  <div key={msg.id} className={`flex ${msg.sender_id === user?.id ? "justify-end" : "justify-start"}`}>
                    <div className={`max-w-[60%] group relative ${msg.sender_id === user?.id ? "items-end" : "items-start"}`}>
                      <div className={`p-5 rounded-4xl text-sm font-medium tracking-tight ${
                        msg.sender_id === user?.id 
                          ? "premium-button rounded-br-none! shadow-[0_10px_30px_rgba(188,19,254,0.3)]" 
                          : "glass-card rounded-bl-none! text-white/90"
                      }`}>
                        {msg.message_text}
                        {msg.media_url && (
                          <div className="mt-3 overflow-hidden rounded-2xl border border-white/10">
                            <Image src={msg.media_url} alt="Media" width={300} height={200} className="w-full object-cover" />
                          </div>
                        )}
                      </div>
                      <div className={`flex items-center gap-2 mt-2 px-2 ${msg.sender_id === user?.id ? "justify-end" : "justify-start"}`}>
                        <span className="text-[9px] font-mono text-white/20 uppercase tracking-widest">
                          {formatDistanceToNow(new Date(msg.created_at), { locale: pl, addSuffix: true })}
                        </span>
                        {msg.sender_id === user?.id && (
                          <CheckCheck className={`w-3 h-3 ${msg.read ? "text-hexxxo-cyan" : "text-white/20"}`} />
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Footer Input */}
              <div className="p-8 border-t border-white/5 bg-background/40 backdrop-blur-3xl z-10">
                <div className="flex items-center gap-6 max-w-6xl mx-auto">
                  <div className="flex items-center gap-2">
                    <input 
                      type="file" 
                      id="msg-media-upload" 
                      className="hidden" 
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (file && selectedConversation) {
                          try {
                            const res = await socialService.uploadMedia(file);
                            if (res.success) {
                               sendMessage(selectedConversation.id, "", res.url);
                            }
                          } catch (err) {
                            console.error(err);
                          }
                        }
                      }}
                    />
                    <button 
                      onClick={() => document.getElementById('msg-media-upload')?.click()}
                      className="p-4 rounded-2xl bg-white/5 text-white/30 hover:text-hexxxo-pink transition-colors cursor-pointer"
                    >
                      <Paperclip className="w-5 h-5" />
                    </button>
                  </div>
                  
                  <div className="grow relative">
                    <input 
                      type="text"
                      value={inputText}
                      onChange={(e) => setInputText(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleSend()}
                      placeholder={`Napisz do ${selectedConversation.name || "Użytkownik"}...`}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-6 pr-16 text-sm text-white focus:outline-none focus:border-hexxxo-purple/50 focus:bg-white/8 transition-all shadow-inner"
                    />
                    <button className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-xl text-white/20 hover:text-yellow-400 transition-colors">
                      <Smile className="w-5 h-5" />
                    </button>
                  </div>

                  <button 
                    onClick={handleSend}
                    className="p-5 rounded-2xl bg-hexxxo-pink text-white shadow-[0_10px_30px_rgba(255,45,117,0.4)] hover:scale-105 active:scale-95 transition-all group"
                  >
                    <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex items-center justify-center grow italic opacity-10">
              <span className="text-xl uppercase tracking-[1em]">Wybierz_Rozmowę</span>
            </div>
          )}
        </div>

        {/* Right Info Panel */}
        {selectedConversation && (
          <div className="w-80 border-l border-white/5 bg-background/60 backdrop-blur-2xl p-8 hidden xl:flex flex-col overflow-y-auto no-scrollbar">
            <div className="text-center mb-10">
              <div className="relative w-32 h-32 mx-auto mb-6">
                <Image 
                  src={selectedConversation.avatar || `https://i.pravatar.cc/150?u=${selectedConversation.id}`} 
                  alt={selectedConversation.name} 
                  fill 
                  className="rounded-[2.5rem] object-cover border-2 border-white/10 shadow-3xl" 
                />
                <div className="absolute -bottom-2 -right-2 bg-yellow-400 p-2 rounded-xl shadow-xl border-4 border-[#0a0a0f]">
                  <Star className="w-4 h-4 text-black fill-current" />
                </div>
              </div>
              <h2 className="text-2xl font-black text-white italic tracking-tighter uppercase mb-1">{selectedConversation.name || "Użytkownik"}</h2>
              <span className="text-[10px] font-black text-hexxxo-pink uppercase tracking-[0.3em]">
                {selectedConversation.role || "UŻYTKOWNIK"}
              </span>
            </div>

            <div className="space-y-8">
              <section>
                <h3 className="text-[10px] font-black text-white/30 uppercase tracking-[0.4em] mb-4">STATYSTYKI_RELACJI</h3>
                <div className="grid grid-cols-1 gap-3">
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                    <p className="text-[9px] font-black text-white/30 uppercase mb-1">WYDANE_ŻETONY</p>
                    <p className="text-xl font-black text-white italic">0 Ż</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                    <p className="text-[9px] font-black text-white/30 uppercase mb-1">CZAS_NA_LIVE</p>
                    <p className="text-xl font-black text-white italic">0h 00m</p>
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
        )}
      </div>
    </DashboardLayout>
  );
}
