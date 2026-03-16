import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bell, Flame, Coins } from "lucide-react";

interface Notification {
  id: string;
  title: string;
  message: string;
  type: string;
  timestamp: string;
}

export const NotificationBell = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications] = useState<Notification[]>([
    {
      id: "1",
      title: "Nowy napiwek!",
      message: "Otrzymano 500 tokenów od DiamentowyFan.",
      type: "billing.tip",
      timestamp: new Date().toISOString()
    },
    {
      id: "2",
      title: "Dopasowanie!",
      message: "Anastazja polubiła Twój profil.",
      type: "dating.match",
      timestamp: new Date().toISOString()
    }
  ]);
  const [unreadCount] = useState(notifications.length);

  // Mock initial notifications - simplified to static state to avoid cascading renders
  useEffect(() => {
    // Future WebSocket connection logic here
  }, []);

  return (
    <div className="relative">
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 rounded-full bg-linear-to-b from-gray-800 to-gray-900 border border-gray-700/50 shadow-xl relative"
      >
        <Bell className="w-5 h-5 text-gray-300" />
        {unreadCount > 0 && (
          <span className="absolute top-0 right-0 w-4 h-4 bg-linear-to-r from-pink-500 to-rose-500 text-[10px] flex items-center justify-center rounded-full text-white font-bold border-2 border-gray-900">
            {unreadCount}
          </span>
        )}
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="absolute right-0 mt-4 w-80 bg-gray-900/90 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl overflow-hidden z-50"
          >
            <div className="p-4 border-b border-white/5 flex justify-between items-center bg-white/5">
              <h3 className="text-sm font-bold text-white tracking-widest uppercase">Aktywność</h3>
              <button className="text-[10px] text-pink-400 hover:text-pink-300">Wyczyść</button>
            </div>
            <div className="max-h-96 overflow-y-auto">
              {notifications.map((n) => (
                <div key={n.id} className="p-4 hover:bg-white/5 border-b border-white/5 transition-colors cursor-pointer group">
                  <div className="flex gap-3">
                    <div className="w-10 h-10 rounded-xl bg-linear-to-br from-gray-800 to-gray-700 flex items-center justify-center border border-white/10 group-hover:border-pink-500/50 transition-colors">
                      {n.type === "billing.tip" ? <Coins className="w-5 h-5 text-yellow-400" /> : <Flame className="w-5 h-5 text-pink-500" />}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">{n.title}</p>
                      <p className="text-xs text-gray-400 line-clamp-2">{n.message}</p>
                      <p className="text-[10px] text-gray-500 mt-1">Gusta przed chwilą</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
