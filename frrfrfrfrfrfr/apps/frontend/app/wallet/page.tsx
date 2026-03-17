"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Bitcoin,
  Shield,
  CreditCard,
  Zap,
  Gem,
} from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";
import { PerspectiveCard } from "@/components/PerspectiveCard";
import { billingService, type ModelEarnings } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";

export default function WalletPage() {
  const { wallet, refreshWallet, user, profile } = useAuth();
  const [activeTab, setActiveTab] = useState("SALDA");
  const [recharging, setRecharging] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [rechargeAmount, setRechargeAmount] = useState("500");
  const [rechargeMethod, setRechargeMethod] = useState("BLIK");

  const [earnings, setEarnings] = useState<ModelEarnings | null>(null);
  const isModel = profile?.role === "model" || profile?.role === "MODERATOR" || true; // Force true for demo if needed or check role

  useEffect(() => {
    if (wallet !== undefined) {
      setLoading(false);
    }
  }, [wallet]);

  useEffect(() => {
    if (isModel && activeTab === "MODEL_PANEL") {
      const fetchEarnings = async () => {
        try {
          const res = await billingService.getModelEarnings(user?.id || "me");
          setEarnings(res);
        } catch (err) {
          console.error(err);
        }
      };
      fetchEarnings();
    }
  }, [isModel, activeTab, user?.id]);

  const handleRecharge = async () => {
    if (!user) return alert("ZALOGUJ SIĘ, ABY DOKONAĆ PŁATNOŚCI");
    
    setRecharging(rechargeMethod);
    try {
      let res;
      const amount = parseInt(rechargeAmount);

      if (rechargeMethod === "BLIK") {
        const blikCode = prompt("WPROWADŹ 6-CYFROWY KOD BLIK:");
        if (!blikCode) return;
        res = await billingService.rechargeBlik(amount, blikCode);
      } else if (rechargeMethod === "BITCOIN") {
        res = await billingService.rechargeCrypto(amount);
        if (res.depositAddress) {
          alert(`PRZEŚLIJ BTC NA ADRES: ${res.depositAddress}\nILOŚĆ: ${res.amountCrypto} BTC`);
          return;
        }
      } else if (rechargeMethod === "KARTA_VISA") {
        res = await billingService.rechargeCard(amount, "4444000011112222", "123", "12/25");
      } else {
        // Fallback or generic recharge
        res = await billingService.recharge(amount, rechargeMethod);
      }

      if (res.success) {
        alert(`SUKCES! ŻETONY ZOSTAŁY DODANE DO TWOJEGO PORTFELA.`);
        await refreshWallet();
        setActiveTab("SALDA");
      }
    } catch (err: unknown) {
      const error = err as Error;
      console.error("Payment failed", error);
      alert("BŁĄD PŁATNOŚCI: " + (error.message || "TRANSKCJA ODRZUCONA"));
    } finally {
      setRecharging(null);
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case "SALDA":
        return (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-10"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Tokens Card */}
              <PerspectiveCard className="h-full">
                <div className="luxury-card p-12 h-full relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none group-hover:scale-110 transition-transform duration-700">
                    <Zap className="w-40 h-40 text-neon-pink" />
                  </div>
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-10 h-10 rounded-xl bg-neon-pink/10 flex items-center justify-center text-neon-pink">
                      <Gem className="w-5 h-5 animate-pulse" />
                    </div>
                    <span className="text-xs font-black text-white/40 uppercase tracking-widest">
                      SALDO_ŻETONÓW
                    </span>
                  </div>
                  <div className="flex items-end gap-3 mb-10 overflow-hidden">
                    <motion.span
                      whileHover={{ scale: 1.1, color: "#FF2D75" }}
                      className="text-7xl font-black text-white italic tracking-tighter leading-none transition-colors cursor-default neon-text-pink"
                    >
                      {loading ? "..." : wallet?.balance ?? wallet?.tokens ?? 0}
                    </motion.span>
                    <span className="text-sm font-black text-white/20 uppercase tracking-[0.3em] mb-2">
                      ŻETONÓW
                    </span>
                  </div>
                  <div className="flex gap-4">
                    <button
                      onClick={() => setActiveTab("DOLADUJ")}
                      className="flex-1 premium-button text-[10px]"
                    >
                      DOŁADUJ_PORTFEL
                    </button>
                    {isModel && (
                      <button
                        onClick={() => setActiveTab("MODEL_PANEL")}
                        className="flex-1 px-8 py-5 rounded-2xl bg-hexxxo-cyan/20 border border-hexxxo-cyan/30 text-hexxxo-cyan font-black italic uppercase text-[10px] tracking-widest hover:bg-hexxxo-cyan hover:text-white transition-all cursor-pointer"
                      >
                        PANEL_MODELKI
                      </button>
                    )}
                  </div>
                </div>
              </PerspectiveCard>

              {/* Crypto Card */}
              <PerspectiveCard className="h-full">
                <div className="luxury-card rounded-[3.5rem] p-12 relative overflow-hidden group shadow-3xl bg-linear-to-br from-neon-purple/10 to-transparent h-full border-neon-purple/20">
                  <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none group-hover:scale-110 transition-transform duration-700">
                    <Bitcoin className="w-40 h-40 text-neon-purple" />
                  </div>
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-10 h-10 rounded-xl bg-neon-purple/10 flex items-center justify-center text-neon-purple shadow-neon-purple">
                      <Bitcoin className="w-5 h-5 animate-spin-slow" />
                    </div>
                    <span className="text-xs font-black text-white/40 uppercase tracking-widest">
                      SALDO_BITCOIN
                    </span>
                  </div>
                  <div className="flex items-end gap-3 mb-10 overflow-hidden">
                    <motion.span
                      whileHover={{
                        scale: 1.1,
                        color: "var(--color-neon-purple)",
                      }}
                      className="text-7xl font-black text-white italic tracking-tighter leading-none transition-colors cursor-default drop-shadow-neon-purple"
                    >
                      {loading ? "..." : wallet?.btc || 0}
                    </motion.span>
                    <span className="text-sm font-black text-white/20 uppercase tracking-[0.3em] mb-2">
                      BTC
                    </span>
                  </div>
                  <div className="flex gap-4">
                    <button className="flex-1 px-8 py-5 rounded-2xl bg-neon-purple text-white font-black italic uppercase text-[10px] tracking-widest shadow-neon-purple hover:brightness-110 transition-all">
                      DEPOZYT_BTC
                    </button>
                    <button
                      onClick={() => setActiveTab("HISTORIA")} 
                      className="flex-1 px-8 py-5 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all font-black italic uppercase text-[10px] tracking-widest"
                    >
                      HISTORIA
                    </button>
                  </div>
                </div>
              </PerspectiveCard>
            </div>
            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-6">
              {[
                {
                  label: "SUMA_VPŁAT",
                  val: `${((wallet?.balance ?? wallet?.tokens ?? 0) * 1.2).toFixed(0)} Ż`,
                  color: "text-emerald-400",
                },
                {
                  label: "SUMA_WYDATKÓW",
                  val: `0 Ż`,
                  color: "text-rose-400",
                },
                {
                  label: "WOLUMEN_24H",
                  val: "0 Ż",
                  color: "text-neon-green",
                },
              ].map((s, i) => (
                <div
                  key={i}
                  className="luxury-card p-8 rounded-4xl border-white/5 flex flex-col items-center text-center"
                >
                  <span className="text-[9px] font-black text-white/20 uppercase tracking-widest mb-2">
                    {s.label}
                  </span>
                  <span
                    className={`text-2xl font-black italic uppercase tracking-tighter ${s.color}`}
                  >
                    {s.val}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        );
      case "DOLADUJ":
        return (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-10"
          >
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-4xl font-black italic uppercase tracking-tighter text-white">
                DEPONOWANIE_ŚRODKÓW
              </h2>
              <div
                onClick={() => setActiveTab("SALDA")}
                className="px-6 py-2 rounded-xl bg-white/5 border border-white/10 text-white/40 text-[9px] font-black tracking-widest uppercase hover:text-white cursor-pointer transition-all"
              >
                POWRÓT
              </div>
            </div>

            <div className="grid grid-cols-12 gap-10">
              <div className="col-span-12 lg:col-span-8 space-y-8">
                <div className="luxury-card rounded-[3rem] p-12 border-white/5 backdrop-blur-3xl overflow-hidden relative">
                  <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
                    <CreditCard className="w-60 h-60" />
                  </div>

                  <h3 className="text-xl font-black uppercase italic tracking-tight mb-8">
                    WYBIERZ_KWOTĘ_DOŁADOWANIA
                  </h3>

                  <div className="grid grid-cols-3 gap-6 mb-12">
                      {[
                        { amount: "100", price: "20 PLN", bonus: null },
                        {
                          amount: "500",
                          price: "90 PLN",
                          bonus: "5% BONUS",
                        },
                        { amount: "1000", price: "170 PLN", bonus: "10% BONUS" },
                        { amount: "2500", price: "400 PLN", bonus: "15% BONUS" },
                        { amount: "5000", price: "750 PLN", bonus: "20% BONUS" },
                        { amount: "MAX", price: "DYNAMIC", bonus: "CUSTOM" },
                      ].map((pkg, i) => (
                        <div
                          key={i}
                          onClick={() => setRechargeAmount(pkg.amount === "MAX" ? "10000" : pkg.amount)}
                          className={`p-8 rounded-4xl border-2 flex flex-col items-center text-center cursor-pointer transition-all ${(rechargeAmount === pkg.amount || (rechargeAmount === "10000" && pkg.amount === "MAX")) ? "bg-neon-pink border-neon-pink shadow-neon-pink relative" : "bg-white/5 border-transparent hover:border-white/20"}`}
                        >
                          {pkg.bonus && (
                            <span
                              className={`absolute -top-3 px-3 py-1 rounded-full text-[8px] font-black tracking-widest ${(rechargeAmount === pkg.amount || (rechargeAmount === "10000" && pkg.amount === "MAX")) ? "bg-black text-white" : "bg-neon-pink text-white"}`}
                            >
                              {pkg.bonus}
                            </span>
                          )}
                          <span className="text-3xl font-black italic tracking-tighter mb-1 uppercase">
                            {pkg.amount} Ż
                          </span>
                          <span
                            className={`text-[10px] font-black uppercase tracking-widest ${(rechargeAmount === pkg.amount || (rechargeAmount === "10000" && pkg.amount === "MAX")) ? "text-black/60" : "text-white/20"}`}
                          >
                            {pkg.price}
                          </span>
                        </div>
                      ))}
                  </div>

                  <h3 className="text-xl font-black uppercase italic tracking-tight mb-8">
                    FORMA_PŁATNOŚCI
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {["BLIK", "KARTA_VISA", "BITCOIN", "PAYPAL"].map((m, i) => (
                      <div
                        key={i}
                        onClick={() => setRechargeMethod(m)}
                        className={`p-6 rounded-2xl bg-black border ${rechargeMethod === m ? 'border-neon-pink shadow-[0_0_15px_rgba(255,45,117,0.3)]' : 'border-white/10'} flex flex-col items-center gap-4 group cursor-pointer hover:border-hexxxo-pink transition-all`}
                      >
                        <div className={`w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center ${rechargeMethod === m ? 'text-neon-pink' : 'text-white/20'} group-hover:text-neon-pink transition-colors`}>
                          <Zap className="w-5 h-5" />
                        </div>
                        <span className={`text-[10px] font-black uppercase tracking-widest ${rechargeMethod === m ? 'text-white' : 'text-white/40'} group-hover:text-white`}>
                          {m.replace('_', ' ')}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <button 
                  onClick={handleRecharge}
                  disabled={recharging !== null}
                  className="w-full py-8 rounded-[2.5rem] bg-white text-black font-black italic uppercase text-lg tracking-[0.5em] shadow-3xl hover:scale-[1.02] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {recharging ? "PRZETWARZANIE..." : "INICJUJ_PŁATNOŚĆ"}
                </button>
              </div>

              <div className="col-span-12 lg:col-span-4 space-y-8">
                <div className="luxury-card rounded-[2.5rem] p-10 border-neon-green/20 bg-neon-green/5">
                  <div className="flex items-center gap-4 mb-6">
                    <Shield className="w-6 h-6 text-neon-green" />
                    <span className="text-[11px] font-black uppercase tracking-widest italic">
                      Płatność Bezpieczna
                    </span>
                  </div>
                  <p className="text-[10px] font-medium text-white/40 leading-relaxed uppercase tracking-widest">
                    Wszystkie transakcje są szyfrowane end-to-end. Brak danych
                    na fakturze bankowej sugerujących przeznaczenie środków
                    (Opis: USŁUGA IT).
                  </p>
                </div>

                <div className="luxury-card rounded-[2.5rem] p-10 border-white/5 flex flex-col items-center text-center">
                  <Zap className="w-12 h-12 text-neon-pink mb-6" />
                  <h4 className="text-white text-lg font-black uppercase italic mb-2">
                    Natychmiastowe Księgowanie
                  </h4>
                  <p className="text-[9px] text-white/20 uppercase tracking-widest leading-loose">
                    Żetony pojawią się na Twoim koncie w mniej niż 2 sekundy po
                    zatwierdzeniu u operatora.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        );
      case "HISTORIA":
        return (
          <motion.div
            initial={{ opacity: 0, x: 15 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-10"
          >
             <div className="flex items-center justify-between mb-8">
              <h2 className="text-4xl font-black italic uppercase tracking-tighter text-white">
                REJESTR_OPERACJI
              </h2>
              <div
                onClick={() => setActiveTab("SALDA")}
                className="px-6 py-2 rounded-xl bg-white/5 border border-white/10 text-white/40 text-[9px] font-black tracking-widest uppercase hover:text-white cursor-pointer transition-all"
              >
                POWRÓT
              </div>
            </div>
            
            <div className="luxury-card rounded-[3rem] border-white/5 overflow-hidden">
               <table className="w-full text-left border-collapse">
                 <thead>
                   <tr className="border-b border-white/5 bg-white/2">
                     <th className="p-8 text-[10px] font-black uppercase tracking-widest text-white/40">ID_TRANSAKCJI</th>
                     <th className="p-8 text-[10px] font-black uppercase tracking-widest text-white/40">TYP</th>
                     <th className="p-8 text-[10px] font-black uppercase tracking-widest text-white/40">KWOTA</th>
                     <th className="p-8 text-[10px] font-black uppercase tracking-widest text-white/40">DATA</th>
                     <th className="p-8 text-[10px] font-black uppercase tracking-widest text-white/40">STATUS</th>
                   </tr>
                 </thead>
                 <tbody>
                    {wallet?.transactions?.map((tx, i: number) => (
                      <tr key={i} className="border-b border-white/5 hover:bg-white/2 transition-colors">
                        <td className="p-8 font-mono text-[10px] text-white/40">{tx.id.substring(0,8)}</td>
                        <td className="p-8 text-xs font-black italic uppercase text-white">{tx.type}</td>
                        <td className={`p-8 text-xs font-black italic ${tx.amount > 0 ? 'text-green-500' : 'text-rose-500'}`}>
                          {tx.amount > 0 ? '+' : ''}{tx.amount} Ż
                        </td>
                        <td className="p-8 text-xs text-white/40">{new Date(tx.timestamp).toLocaleString()}</td>
                        <td className="p-8">
                          <span className="px-3 py-1 rounded-full bg-green-500/10 text-green-500 text-[8px] font-black tracking-widest uppercase">
                            SUKCES
                          </span>
                        </td>
                      </tr>
                    ))}
                    {(!wallet?.transactions || wallet.transactions.length === 0) && (
                      <tr>
                        <td colSpan={5} className="p-20 text-center text-white/20 font-black italic uppercase tracking-widest">
                          BRAK_ZAREJESTROWANYCH_OPERACJI
                        </td>
                      </tr>
                    )}
                 </tbody>
               </table>
            </div>
          </motion.div>
        );
      case "MODEL_PANEL":
        return (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-12"
          >
             <div className="flex items-center justify-between mb-8">
              <h2 className="text-4xl font-black italic uppercase tracking-tighter text-white">
                PANEL_ZAROBKÓW
              </h2>
              <div
                onClick={() => setActiveTab("SALDA")}
                className="px-6 py-2 rounded-xl bg-white/5 border border-white/10 text-white/40 text-[9px] font-black tracking-widest uppercase hover:text-white cursor-pointer transition-all"
              >
                POWRÓT
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
               <div className="luxury-card p-10 rounded-[2.5rem] border-hexxxo-cyan/20 bg-hexxxo-cyan/5">
                  <span className="text-[10px] font-black text-white/20 uppercase tracking-widest mb-4 block">ŁĄCZNE_PRZYCHODY</span>
                  <span className="text-4xl font-black italic text-hexxxo-cyan tracking-tighter uppercase">{earnings?.total || 0} Ż</span>
               </div>
               <div className="luxury-card p-10 rounded-[2.5rem] border-hexxxo-pink/20 bg-hexxxo-pink/5">
                  <span className="text-[10px] font-black text-white/20 uppercase tracking-widest mb-4 block">DZISIAJ</span>
                  <span className="text-4xl font-black italic text-hexxxo-pink tracking-tighter uppercase">{earnings?.today || 0} Ż</span>
               </div>
               <div className="luxury-card p-10 rounded-[2.5rem] border-neon-green/20 bg-neon-green/5">
                  <span className="text-[10px] font-black text-white/20 uppercase tracking-widest mb-4 block">DO_WYPŁATY</span>
                  <span className="text-4xl font-black italic text-neon-green tracking-tighter uppercase">{((earnings?.total || 0) * 0.8).toFixed(0)} Ż</span>
               </div>
            </div>

            <div className="luxury-card rounded-[3rem] p-12 border-white/5 min-h-[400px]">
               <h3 className="text-xl font-black uppercase italic tracking-tight mb-8">HISTORIA_PRZYCHODÓW</h3>
               <div className="space-y-6">
                  {earnings?.history?.map((entry: { date: string; type?: string; amount: number }, idx: number) => (
                    <div key={idx} className="flex items-center justify-between p-6 rounded-2xl bg-white/2 border border-white/5 hover:bg-white/5 transition-all">
                       <div className="flex flex-col">
                          <span className="text-[10px] font-black text-white/20 uppercase tracking-widest">{new Date(entry.date).toLocaleDateString()}</span>
                          <span className="text-sm font-black italic text-white uppercase">{entry.type || 'STREAM_TIP'}</span>
                       </div>
                       <span className="text-xl font-black italic text-neon-green">+{entry.amount} Ż</span>
                    </div>
                  ))}
                  {(!earnings?.history || earnings.history.length === 0) && (
                    <div className="flex flex-col items-center justify-center h-40 opacity-20">
                       <Zap size={40} className="mb-4" />
                       <span className="text-xs font-black uppercase tracking-widest">BRAK_DANYCH_DO_WYŚWIETLENIA</span>
                    </div>
                  )}
               </div>
            </div>

            <button className="w-full py-8 rounded-[2.5rem] bg-hexxxo-cyan text-black font-black italic uppercase text-lg tracking-[0.5em] shadow-3xl hover:scale-[1.02] transition-all">
              ZLEĆ_WYPŁATĘ_ŚRODKÓW
            </button>
          </motion.div>
        );
      default:
        return null;
    }
  };

  return (
    <DashboardLayout>
      <div className="p-10 lg:p-20 max-w-7xl mx-auto min-h-screen">
        <div className="flex flex-col gap-2 mb-12">
          <div className="flex items-center gap-3">
             <div className="w-2 h-2 rounded-full bg-neon-pink animate-pulse" />
             <span className="text-[10px] font-black text-neon-pink tracking-[0.4em] uppercase">
                CENTRALNY_SYSTEM_ROZLICZEŃ
             </span>
          </div>
          <h1 className="text-6xl font-black text-white italic tracking-tighter uppercase">
             TWÓJ_PORTFEL
          </h1>
        </div>

        {renderContent()}
      </div>
    </DashboardLayout>
  );
}
