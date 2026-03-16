"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldCheck,
  Camera,
  Upload,
  User,
  CreditCard,
  FileCheck,
  AlertCircle,
  Loader2,
  CheckCircle,
} from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";

type Step = "INTRO" | "ID_FRONT" | "ID_BACK" | "SELFIE" | "PROCESSING" | "SUCCESS";

export default function VerificationPage() {
  const [step, setStep] = useState<Step>("INTRO");

  const nextStep = () => {
    if (step === "INTRO") setStep("ID_FRONT");
    else if (step === "ID_FRONT") setStep("ID_BACK");
    else if (step === "ID_BACK") setStep("SELFIE");
    else if (step === "SELFIE") {
      setStep("PROCESSING");
      setTimeout(() => setStep("SUCCESS"), 4000);
    }
  };

  const handleUpload = (type: string) => {
    // Symulacja uploadu
    console.log("Uploaded Stage:", type);
    nextStep();
  };

  return (
    <DashboardLayout>
      <div className="min-h-[calc(100vh-90px)] p-12 flex items-center justify-center relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-hexxxo-cyan/5 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-hexxxo-pink/5 blur-[100px] pointer-events-none" />

        <div className="max-w-4xl w-full z-10">
          {/* Header Progress */}
          <div className="flex items-center justify-between mb-16 relative">
            <div className="absolute top-1/2 left-0 right-0 h-px bg-white/5 -z-10" />
            <div className="absolute top-1/2 left-0 h-px bg-hexxxo-cyan transition-all duration-1000 -z-10" style={{
                width: step === "INTRO" ? "0%" : step === "ID_FRONT" ? "25%" : step === "ID_BACK" ? "50%" : step === "SELFIE" ? "75%" : "100%"
            }} />
            
            {[
              { id: "ID", icon: CreditCard, active: step.includes("ID") },
              { id: "PH", icon: Camera, active: step === "SELFIE" },
              { id: "PR", icon: Loader2, active: step === "PROCESSING" },
              { id: "OK", icon: ShieldCheck, active: step === "SUCCESS" },
            ].map((s, i) => (
              <div key={i} className={`flex flex-col items-center gap-3 bg-background px-4`}>
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center border transition-all duration-500 ${s.active ? "bg-hexxxo-cyan/20 border-hexxxo-cyan text-hexxxo-cyan shadow-cyan-glow" : "bg-white/5 border-white/10 text-white/20"}`}>
                  <s.icon className={`w-6 h-6 ${s.id === "PR" && step === "PROCESSING" ? "animate-spin" : ""}`} />
                </div>
                <span className={`text-[9px] font-black uppercase tracking-widest ${s.active ? "text-white" : "text-white/20"}`}>{s.id}_STAGE</span>
              </div>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {step === "INTRO" && (
              <motion.div
                key="intro"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="glass-card rounded-[4rem] p-20 text-center border-white/5"
              >
                <div className="w-24 h-24 rounded-4xl bg-hexxxo-cyan/10 flex items-center justify-center text-hexxxo-cyan mx-auto mb-10 shadow-cyan-glow">
                  <ShieldCheck className="w-12 h-12" />
                </div>
                <h1 className="text-6xl font-black italic uppercase tracking-tighter text-white mb-6">
                  WERYFIKACJA <span className="text-hexxxo-cyan">PREMIUM</span>
                </h1>
                <p className="text-white/40 text-lg font-medium leading-relaxed max-w-2xl mx-auto mb-12 uppercase tracking-widest italic">
                  Chcemy budować społeczność opartą na zaufaniu. Zweryfikuj swoją tożsamość, aby uzyskać status <span className="text-hexxxo-pink font-black">LEGIT_USER</span> i odblokować wszystkie funkcje platformy.
                </p>
                <div className="grid grid-cols-2 gap-8 text-left mb-16">
                  <div className="p-8 rounded-3xl bg-white/5 border border-white/5 flex items-start gap-6">
                    <User className="w-8 h-8 text-hexxxo-cyan shrink-0" />
                    <div>
                      <h4 className="text-white font-black uppercase tracking-widest mb-2">Prywatność</h4>
                      <p className="text-white/30 text-xs leading-relaxed italic">Twoje dane są szyfrowane i nigdy nie zostaną udostępnione osobom trzecim. Po weryfikacji usuwamy dokumenty z serwera.</p>
                    </div>
                  </div>
                  <div className="p-8 rounded-3xl bg-white/5 border border-white/5 flex items-start gap-6">
                    <AlertCircle className="w-8 h-8 text-hexxxo-pink shrink-0" />
                    <div>
                      <h4 className="text-white font-black uppercase tracking-widest mb-2">Unikalność</h4>
                      <p className="text-white/30 text-xs leading-relaxed italic">Każdy użytkownik może posiadać tylko jedno zweryfikowane konto, co eliminuje boty i fałszywe profile.</p>
                    </div>
                  </div>
                </div>
                <button 
                  onClick={nextStep}
                  className="bg-hexxxo-cyan text-black px-16 py-6 rounded-4xl font-black italic uppercase tracking-[0.4em] hover:scale-105 active:scale-95 transition-all shadow-cyan-glow"
                >
                  ROZPOCZNIJ_PROCEDURĘ
                </button>
              </motion.div>
            )}

            {(step === "ID_FRONT" || step === "ID_BACK") && (
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="grid grid-cols-12 gap-12"
              >
                <div className="col-span-12 lg:col-span-5 space-y-10">
                  <div className="space-y-4">
                    <h2 className="text-4xl font-black italic uppercase tracking-tighter text-white">
                      DOKUMENT_TOŻSAMOŚCI <br />
                      <span className="text-hexxxo-cyan">{step === "ID_FRONT" ? "PRZÓD" : "TYŁ"}</span>
                    </h2>
                    <p className="text-white/40 text-[11px] font-black uppercase tracking-[0.3em] leading-loose">
                      Prześlij zdjęcie dokumentu (Dowód Osobisty, Paszport lub Prawo Jazdy). Upewnij się, że dane są czytelne.
                    </p>
                  </div>
                  
                  <div className="space-y-4">
                    {[
                      "Dane muszą być wyraźne",
                      "Brak odblasków światła",
                      "Cały dokument w kadrze",
                      "Aktualny termin ważności",
                    ].map((text, i) => (
                      <div key={i} className="flex items-center gap-4 text-xs font-bold text-white/60 italic">
                        <div className="w-1.5 h-1.5 rounded-full bg-hexxxo-cyan" />
                        {text}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="col-span-12 lg:col-span-7">
                  <div 
                    onClick={() => handleUpload(step)}
                    className="relative aspect-3/2 rounded-[3.5rem] bg-white/5 border-2 border-dashed border-white/10 hover:border-hexxxo-cyan/50 transition-all cursor-pointer flex flex-col items-center justify-center group overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-linear-to-br from-hexxxo-cyan/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="relative z-10 text-center space-y-6">
                      <div className="w-20 h-20 rounded-3xl bg-white/5 flex items-center justify-center text-white/20 group-hover:text-hexxxo-cyan group-hover:bg-hexxxo-cyan/10 transition-all mx-auto">
                        <Upload className="w-8 h-8 group-hover:-translate-y-2 transition-transform" />
                      </div>
                      <div className="space-y-2">
                        <h4 className="text-white font-black uppercase tracking-widest">DRAG_&_DROP_DOCUMENT</h4>
                        <p className="text-[9px] font-mono text-white/20 uppercase tracking-[0.2em]">Formaty: JPG, PNG, WEBP (Max 10MB)</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {step === "SELFIE" && (
              <motion.div
                key="selfie"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="grid grid-cols-12 gap-12"
              >
                <div className="col-span-12 lg:col-span-5 space-y-10">
                  <div className="space-y-4">
                    <h2 className="text-4xl font-black italic uppercase tracking-tighter text-white">
                      AUTORYZACJA <br />
                      <span className="text-hexxxo-pink">BIOMETRYCZNA</span>
                    </h2>
                    <p className="text-white/40 text-[11px] font-black uppercase tracking-[0.3em] leading-loose">
                      Zrób zdjęcie swojej twarzy trzymając dokument w dłoni obok twarzy. System porówna dane biometryczne.
                    </p>
                  </div>
                  
                  <div className="p-8 rounded-[2.5rem] bg-hexxxo-pink/10 border border-hexxxo-pink/20">
                    <div className="flex items-center gap-4 mb-4 text-hexxxo-pink">
                      <Camera className="w-5 h-5" />
                      <span className="text-[10px] font-black uppercase tracking-widest">INSTRUKCJA_SELFIE</span>
                    </div>
                    <ul className="space-y-3 text-[10px] font-medium text-white/60 italic">
                      <li>• Trzymaj dokument obok twarzy</li>
                      <li>• Nie zakrywaj palcami danych</li>
                      <li>• Zadbaj o dobre oświetlenie</li>
                      <li>• Nie zakładaj okularów przeciwsłonecznych</li>
                    </ul>
                  </div>
                </div>

                <div className="col-span-12 lg:col-span-7">
                  <div className="relative aspect-3/2 rounded-[3.5rem] bg-black/40 border border-white/10 overflow-hidden group">
                    {/* Simulated Camera View */}
                    <div className="absolute inset-0 flex items-center justify-center text-white/10">
                      <User className="w-60 h-60 opacity-5" />
                    </div>
                    
                    {/* Scanning Face Frame */}
                    <div className="absolute inset-[15%] border-2 border-hexxxo-pink/20 rounded-4xl border-dashed">
                      <motion.div 
                        initial={{ top: "0%" }}
                        animate={{ top: "100%" }}
                        transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                        className="absolute left-[-5%] right-[-5%] h-px bg-hexxxo-pink shadow-[0_0_20px_#ff2d75]"
                      />
                    </div>

                    <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
                      <button 
                        onClick={() => handleUpload("selfie")}
                        className="w-20 h-20 rounded-full bg-white text-black flex items-center justify-center hover:scale-110 active:scale-95 transition-all shadow-3xl"
                      >
                        <Camera className="w-8 h-8" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {step === "PROCESSING" && (
              <motion.div
                key="processing"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-card rounded-[4rem] p-20 text-center border-white/5"
              >
                <div className="relative w-40 h-40 mx-auto mb-12">
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
                    className="absolute inset-0 border-t-2 border-r-2 border-hexxxo-cyan rounded-full"
                  />
                  <div className="absolute inset-4 rounded-full bg-white/5 border border-white/5 flex items-center justify-center">
                    <Loader2 className="w-12 h-12 text-hexxxo-cyan animate-spin" />
                  </div>
                </div>

                <h2 className="text-5xl font-black italic uppercase tracking-tighter text-white mb-6">
                  ANALIZA <span className="text-hexxxo-cyan">SYSTEMOWA</span>
                </h2>
                <div className="space-y-4 max-w-sm mx-auto">
                    {[
                        "Weryfikacja autentyczności dokumentu...",
                        "Ekstrakcja danych OCR...",
                        "Porównywanie biometrii twarzy...",
                        "Sprawdzanie rejestrów bezpieczeństwa...",
                    ].map((t, i) => (
                        <motion.div 
                            key={i}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.8 }}
                            className="flex items-center gap-4 text-[10px] font-black uppercase tracking-widest text-white/30"
                        >
                            <div className="w-1 h-1 rounded-full bg-hexxxo-cyan shadow-cyan-glow" />
                            {t}
                        </motion.div>
                    ))}
                </div>
              </motion.div>
            )}

            {step === "SUCCESS" && (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-card rounded-[4rem] p-20 text-center border-white/5 shadow-[0_0_100px_rgba(34,197,94,0.1)]"
              >
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", damping: 10 }}
                  className="w-28 h-28 rounded-full bg-green-500/10 border-2 border-green-500 flex items-center justify-center text-green-500 mx-auto mb-10 shadow-[0_0_50px_rgba(34,197,94,0.3)]"
                >
                  <CheckCircle className="w-14 h-14" />
                </motion.div>
                <h1 className="text-6xl font-black italic uppercase tracking-tighter text-white mb-6">
                  WERYFIKACJA <span className="text-green-500">ZAKOŃCZONA</span>
                </h1>
                <p className="text-white/40 text-lg font-medium leading-relaxed max-w-2xl mx-auto mb-12 uppercase tracking-widest italic">
                  Twoja tożsamość została pomyślnie zweryfikowana. Otrzymałeś status <span className="text-hexxxo-cyan font-black">PREMIUM_ACCOUNT</span>. Wszystkie funkcje są teraz aktywne.
                </p>
                <div className="flex justify-center gap-6">
                    <button className="bg-white text-black px-12 py-5 rounded-2xl font-black italic uppercase tracking-widest hover:scale-105 active:scale-95 transition-all">
                        POWRÓT_DO_HUB
                    </button>
                    <div className="px-8 py-5 rounded-2xl border border-white/10 flex items-center gap-3 text-white/40">
                        <FileCheck className="w-5 h-5 text-green-500" />
                        <span className="text-[10px] font-black uppercase tracking-widest italic">ID: HEX-55291-VER</span>
                    </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </DashboardLayout>
  );
}
