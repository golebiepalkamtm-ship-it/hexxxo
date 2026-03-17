"use client";

import { useState, useEffect } from "react";
import {
  motion,
  useMotionValue,
  useTransform,
  PanInfo,
  AnimatePresence,
} from "framer-motion";
import { Heart, X, Sparkles, MapPin } from "lucide-react";
import { datingService, type SwipeCard } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";

export const DatingSwipe = ({ onMatch }: { onMatch?: (card: SwipeCard) => void }) => {
  const { user } = useAuth();
  const [cards, setCards] = useState<SwipeCard[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCards = async () => {
      try {
        const data = await datingService.getSwipeCards();
        setCards(data);
      } catch (err) {
        console.error("Failed to fetch swipe cards", err);
      } finally {
        setLoading(false);
      }
    };
    fetchCards();
  }, []);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-200, 200], [20, -20]);
  const rotateY = useTransform(x, [-200, 200], [-20, 20]);
  const rotateZ = useTransform(x, [-200, 200], [-15, 15]);

  const opacityLike = useTransform(x, [50, 150], [0, 1]);
  const opacityNope = useTransform(x, [-150, -50], [1, 0]);

  const removeCard = (id: string) => {
    setCards((prev) => prev.filter((c) => c.id !== id));
  };

  const handleDragEnd = async (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo,
    id: string,
  ) => {
    const threshold = 120;
    if (!user) return;

    if (info.offset.x > threshold) {
      // LIKE
      try {
        const res = await datingService.like(user.id, id);
        if (res.match && onMatch) {
           const matchedCard = cards.find(c => c.id === id);
           if (matchedCard) onMatch(matchedCard);
        }
      } catch (err) {
        console.error(err);
      }
      removeCard(id);
    } else if (info.offset.x < -threshold) {
      // DISLIKE
      try {
        await datingService.dislike(user.id, id);
      } catch (err) {
        console.error(err);
      }
      removeCard(id);
    } else {
      x.set(0);
      y.set(0);
    }
  };

  if (loading) {
    return (
      <div className="w-full h-125 flex items-center justify-center">
        <div className="w-12 h-12 border-2 border-hexxxo-purple/10 border-t-hexxxo-purple rounded-full animate-spin" />
      </div>
    );
  }

  if (cards.length === 0) {
    return (
      <div className="w-full h-125 flex flex-col items-center justify-center p-12 text-center group">
        <div className="relative mb-10">
          <div className="absolute inset-0 bg-hexxxo-purple/20 blur-3xl rounded-full scale-150 animate-pulse" />
          <div className="w-24 h-24 rounded-full border border-white/5 bg-white/5 flex items-center justify-center relative z-10">
            <Sparkles size={40} className="text-hexxxo-purple" />
          </div>
        </div>
        <h3 className="text-ivory font-serif italic text-3xl mb-4 group-hover:scale-105 transition-transform">
          Registry Exhausted
        </h3>
        <p className="text-ivory/20 text-[10px] font-black uppercase tracking-[0.6em] max-w-xs leading-relaxed italic">
          New trajectories will be synchronized by the AI matrix shortly.
        </p>
      </div>
    );
  }

  return (
    <div className="relative w-full h-125 flex items-center justify-center perspective-2000">
      <AnimatePresence>
        {cards.map((card, index) => {
          const isFront = index === 0;

          return (
            <motion.div
              key={card.id}
              className="absolute w-full max-w-85 h-120 rounded-[3rem] bg-background border border-hexxxo-purple/20 shadow-[0_0_40px_rgba(188,19,254,0.2),0_0_50px_rgba(34,197,94,0.1)] overflow-hidden cursor-grab active:cursor-grabbing origin-bottom"
              style={{
                x: isFront ? x : 0,
                y: isFront ? y : index * 10,
                rotateX: isFront ? rotateX : 0,
                rotateY: isFront ? rotateY : 0,
                rotateZ: isFront ? rotateZ : index % 2 === 0 ? 3 : -3,
                scale: isFront ? 1 : 1 - index * 0.05,
                zIndex: cards.length - index,
              }}
              drag={isFront}
              dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
              dragElastic={1}
              onDragEnd={(e, info) => handleDragEnd(e, info, card.id)}
              whileTap={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
            >
              {/* IMAGE & OVERLAYS */}
              <div
                className="absolute inset-0 bg-cover bg-center grayscale-50 group-hover:grayscale-0 transition-all duration-[10s]"
                style={{ backgroundImage: `url(${card.img})` }}
              />
              <div className="absolute inset-0 bg-linear-to-t from-background via-black/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-background to-transparent" />

              {/* ACTION INDICATORS */}
              <motion.div
                style={{ opacity: opacityLike }}
                className="absolute top-10 right-10 w-20 h-20 rounded-full bg-hexxxo-pink text-white flex items-center justify-center shadow-[0_0_30px_rgba(255,45,117,0.6)] z-20"
              >
                <Heart size={32} fill="currentColor" />
              </motion.div>

              <motion.div
                style={{ opacity: opacityNope }}
                className="absolute top-10 left-10 w-20 h-20 rounded-full border border-white/20 text-white flex items-center justify-center backdrop-blur-3xl z-20"
              >
                <X size={32} />
              </motion.div>

              {/* BIO INFO */}
              <div className="absolute bottom-0 left-0 right-0 p-12 text-left z-10">
                <div className="space-y-4">
                  <h3 className="text-4xl font-serif italic text-ivory tracking-tighter shadow-2xl">
                    {card.name}
                    {card.age ? `, ${card.age}` : ""}
                  </h3>
                  <div className="flex items-center gap-3">
                    <MapPin size={12} className="text-hexxxo-purple" />
                    <span className="text-[10px] font-black text-ivory/30 uppercase tracking-[0.4em] italic leading-none">
                      {card.distance}
                    </span>
                  </div>
                </div>
              </div>

              {/* LUXURY DECOR */}
              <div className="absolute top-0 left-0 right-0 p-10 flex justify-between items-start pointer-events-none opacity-20">
                <div className="h-px w-10 bg-white/40" />
                <span className="text-[9px] font-black text-ivory tracking-[0.8em] uppercase italic">
                  SYNC_MATRIX_#0{card.id}
                </span>
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
};
