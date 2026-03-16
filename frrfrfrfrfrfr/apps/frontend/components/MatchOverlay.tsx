"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, Heart, X, Sparkles } from "lucide-react";
import Image from "next/image";

interface MatchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  matchName: string;
  matchImg: string;
  userName: string;
  userImg: string;
}

export const MatchOverlay: React.FC<MatchOverlayProps> = ({
  isOpen,
  onClose,
  matchName,
  matchImg,
  userName,
  userImg,
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-100 flex items-center justify-center bg-black/95 backdrop-blur-2xl"
        >
          {/* Background Effects */}
          <div className="absolute inset-0 overflow-hidden">
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-hexxxo-pink/20 blur-[150px] rounded-full animate-pulse" />
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-hexxxo-purple/20 blur-[120px] rounded-full animate-pulse [animation-delay:1s]" />
          </div>

          <div className="relative z-10 text-center space-y-16 max-w-4xl w-full px-10">
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", damping: 15, stiffness: 200 }}
              className="space-y-4"
            >
              <div className="flex justify-center mb-8">
                <div className="px-6 py-2 rounded-full bg-hexxxo-pink text-white text-xs font-black uppercase tracking-[0.5em] italic shadow-pink-glow">
                  SYNERGIA_ODNALEZIONA
                </div>
              </div>
              <h2 className="text-8xl font-black italic text-white uppercase tracking-tighter drop-shadow-[0_0_30px_rgba(255,45,117,0.5)]">
                TO_JEST_MATCH!
              </h2>
              <p className="text-white/40 text-[10px] font-black uppercase tracking-[0.6em] italic">
                WYKRYTO_POŁĄCZENIE_KLASY_S_ALGO_MATRIX
              </p>
            </motion.div>

            <div className="flex items-center justify-center gap-12">
              {/* User Avatar */}
              <motion.div 
                initial={{ x: -100, opacity: 0, rotate: -10 }}
                animate={{ x: 0, opacity: 1, rotate: -5 }}
                className="relative w-64 h-80 rounded-[3rem] overflow-hidden border-4 border-white/10 shadow-3xl"
              >
                <Image src={userImg} alt={userName} fill className="object-cover" />
                <div className="absolute bottom-6 left-6 text-left">
                    <span className="text-xs font-black text-white uppercase tracking-widest italic">{userName}</span>
                </div>
              </motion.div>

              {/* Heart Icon with Animation */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: [0, 1.5, 1] }}
                transition={{ duration: 1, times: [0, 0.6, 1], ease: "anticipate" }}
                className="relative w-24 h-24 flex items-center justify-center"
              >
                <div className="absolute inset-0 bg-hexxxo-pink blur-2xl opacity-50 animate-pulse" />
                <Heart className="w-20 h-20 text-hexxxo-pink fill-current relative z-10" />
                <Sparkles className="absolute -top-10 -right-10 w-12 h-12 text-hexxxo-cyan animate-spin-slow" />
              </motion.div>

              {/* Match Avatar */}
              <motion.div 
                initial={{ x: 100, opacity: 0, rotate: 10 }}
                animate={{ x: 0, opacity: 1, rotate: 5 }}
                className="relative w-64 h-80 rounded-[3rem] overflow-hidden border-4 border-hexxxo-pink/30 shadow-pink-glow"
              >
                <Image src={matchImg} alt={matchName} fill className="object-cover" />
                <div className="absolute bottom-6 left-6 text-left">
                    <span className="text-xs font-black text-white uppercase tracking-widest italic">{matchName}</span>
                </div>
              </motion.div>
            </div>

            <motion.div 
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="flex flex-col gap-6 items-center"
            >
              <button className="w-96 py-6 rounded-2xl bg-white text-black font-black uppercase italic tracking-[0.3em] hover:scale-105 active:scale-95 transition-all shadow-3xl flex items-center justify-center gap-4 group">
                <MessageCircle size={20} className="group-hover:rotate-12 transition-transform" />
                WYŚLIJ_WIADOMOŚĆ
              </button>
              <button 
                onClick={onClose}
                className="text-white/20 hover:text-white transition-colors text-[9px] font-black uppercase tracking-[0.5em] flex items-center gap-4"
              >
                <X size={12} /> KONTYNUUJ_SWIPE
              </button>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
