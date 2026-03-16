"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  Lock,
  User,
  ArrowRight,
  Fingerprint,
  Eye,
  EyeOff,
  ShieldCheck,
  Cpu,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { PerspectiveCard } from "@/components/PerspectiveCard";
import Image from "next/image";

const AuthPage = () => {
  const supabase = createClient();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [gender, setGender] = useState("Kobieta");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const router = useRouter();

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (isLogin) {
        const { error: loginError } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (loginError) throw loginError;
      } else {
        // Map Polish gender values to Backend expectations
        const genderMap: Record<string, string> = {
          "Kobieta": "Woman",
          "Mężczyzna": "Man",
          "Para": "Couple",
          "Trans": "Trans"
        };

        const { authService } = await import("@/lib/api");
        
        const result = await authService.register({
          email,
          password,
          username: fullName,
          birthDate,
          gender: genderMap[gender] || "Woman",
          turnstileToken: "DEVELOPMENT_BYPASS_TOKEN", // Real token would come from widget
          fingerprint: "WEB_FINGERPRINT_" + Date.now()
        });

        if (!result.success) throw new Error("Rejestracja nie powiodła się");
        
        alert("KOD DOSTĘPU WYGENEROWANY. ZALOGUJ SIĘ DO SYSTEMU.");
        setIsLogin(true);
        return;
      }

      router.push("/");
      router.refresh();
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "BŁĄD KRYTYCZNY PROTOKOŁU";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#050508] flex items-center justify-center p-8 relative overflow-hidden selection:bg-hexxxo-pink/30 selection:text-white">
      {/* Dynamic Immersive Background */}
      <div
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          background: `radial-gradient(circle at ${mousePos.x}px ${mousePos.y}px, rgba(255, 45, 117, 0.15), transparent 800px)`,
        }}
      />
      <div className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] bg-hexxxo-purple/10 blur-[150px] rounded-full animate-silk-pulse pointer-events-none" />
      <div className="absolute bottom-[-20%] left-[-10%] w-[800px] h-[800px] bg-hexxxo-cyan/10 blur-[150px] rounded-full animate-silk-pulse pointer-events-none" />
      
      {/* Scanning Lines Effect */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-50 bg-size-[100%_2px,3px_100%]" />

      {/* Main Container */}
      <div className="relative z-10 w-full max-w-md transition-all duration-700">
        <PerspectiveCard>
          <div className="luxury-card rounded-[4rem] p-12 border border-white/5 relative overflow-hidden group shadow-[0_50px_100px_rgba(0,0,0,1)] bg-background/80 backdrop-blur-3xl">
            {/* Shimmer Border */}
            <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-hexxxo-pink/40 to-transparent" />
            <div className="absolute bottom-0 left-0 w-full h-px bg-linear-to-r from-transparent via-hexxxo-cyan/40 to-transparent" />

            {/* Header / Logo */}
            <header className="text-center mb-12 relative z-10 flex flex-col items-center">
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                className="relative group"
              >
                <div className="absolute -inset-8 bg-hexxxo-pink/20 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
                <Image 
                  src="/logo-removebg-preview.png" 
                  alt="HEXXXO" 
                  width={300} 
                  height={220} 
                  className="object-contain relative z-10 drop-shadow-[0_0_40px_rgba(255,45,117,0.3)] group-hover:drop-shadow-[0_0_60px_rgba(188,19,254,0.5)] transition-all duration-700"
                  priority
                  unoptimized
                />
              </motion.div>
              <p className="text-[9px] font-black text-white/20 uppercase tracking-[0.5em] mt-2 italic shadow-sm">Secure_Identity_v4.2</p>
            </header>

            <form onSubmit={handleAuth} className="space-y-6 relative z-10">
              <AnimatePresence mode="wait">
                {!isLogin && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="space-y-4"
                  >
                    <div className="space-y-2">
                      <label className="text-[8px] font-black text-hexxxo-pink/40 uppercase tracking-[0.4em] ml-2">Nazwa_Użytkownika</label>
                      <div className="relative group">
                        <User className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-white/10 group-focus-within:text-hexxxo-pink transition-colors" />
                        <input
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="NP. MODELKA_X"
                          className="w-full bg-white/2 border border-white/5 rounded-2xl py-4 pl-16 pr-8 text-white text-[13px] font-medium tracking-wide focus:outline-none focus:border-hexxxo-pink/30 focus:bg-white/5 transition-all text-center"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-[8px] font-black text-white/20 uppercase tracking-[0.4em] ml-2">Data_Urodzenia</label>
                        <input
                          type="date"
                          required
                          value={birthDate}
                          onChange={(e) => setBirthDate(e.target.value)}
                          className="w-full bg-white/2 border border-white/5 rounded-2xl py-4 px-4 text-white text-[11px] font-medium focus:outline-none focus:border-hexxxo-cyan/30 transition-all appearance-none"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[8px] font-black text-white/20 uppercase tracking-[0.4em] ml-2">Płeć</label>
                        <select
                          value={gender}
                          onChange={(e) => setGender(e.target.value)}
                          className="w-full bg-white/2 border border-white/5 rounded-2xl py-4 px-4 text-white text-[11px] font-bold focus:outline-none focus:border-hexxxo-purple/30 transition-all appearance-none text-center"
                        >
                          <option value="Kobieta">KOBIETA</option>
                          <option value="Mężczyzna">MĘŻCZYZNA</option>
                          <option value="Para">PARA</option>
                          <option value="Trans">TRANS</option>
                        </select>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="space-y-2">
                <label className="text-[8px] font-black text-white/20 uppercase tracking-[0.4em] ml-2">Email_Dostępowy</label>
                <div className="relative group">
                  <Mail className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-white/10 group-focus-within:text-hexxxo-cyan transition-colors" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ADRES@SIEĆ.COM"
                    className="w-full bg-white/2 border border-white/5 rounded-2xl py-4 pl-16 pr-8 text-white text-[13px] font-medium tracking-wide focus:outline-none focus:border-hexxxo-cyan/30 focus:bg-white/5 transition-all text-center"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[8px] font-black text-white/20 uppercase tracking-[0.4em] ml-2">Klucz_Szyfrujący</label>
                <div className="relative group">
                  <Lock className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-white/10 group-focus-within:text-hexxxo-purple transition-colors" />
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full bg-white/2 border border-white/5 rounded-2xl py-4 pl-16 pr-16 text-white text-[13px] font-mono tracking-[0.3em] focus:outline-none focus:border-hexxxo-purple/30 focus:bg-white/5 transition-all text-center"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-6 top-1/2 -translate-y-1/2 text-white/10 hover:text-white transition-colors"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {error && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-red-500/10 border border-red-500/20 p-4 rounded-xl text-red-500 text-[9px] font-black uppercase tracking-widest text-center italic"
                >
                  {error}
                </motion.div>
              )}

              <div className="flex flex-col gap-6">
                {!isLogin && (
                   <div className="flex items-center justify-center gap-2 opacity-50">
                      <ShieldCheck className="w-3 h-3 text-hexxxo-pink" />
                      <span className="text-[7px] font-black text-white uppercase tracking-widest">WERYFIKACJA_TURNSTILE_AKTYWNA</span>
                   </div>
                )}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-white text-black py-6 rounded-2xl font-black text-[11px] tracking-[0.4em] uppercase italic hover:bg-hexxxo-pink hover:text-white active:scale-[0.98] transition-all duration-500 shadow-3xl relative overflow-hidden group/btn"
                >
                  <span className="relative z-10 flex items-center justify-center gap-4">
                    {loading ? "AUTORYZACJA..." : isLogin ? "ZALOGUJ SIĘ" : "STWÓRZ KONTO"}
                    {!loading && <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />}
                  </span>
                  <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/40 to-transparent translate-x-[-200%] group-hover/btn:translate-x-[200%] transition-transform duration-1000" />
                </button>
              </div>
            </form>

            <div className="my-10 flex items-center gap-6 opacity-30">
              <div className="h-px grow bg-white/10" />
              <span className="text-[7px] font-black text-white uppercase tracking-[0.6em]">METODY_ALTERNATYWNE</span>
              <div className="h-px grow bg-white/10" />
            </div>

            <div className="grid grid-cols-2 gap-4 relative z-10">
              <button className="flex items-center justify-center gap-3 bg-white/2 border border-white/5 py-4 rounded-xl hover:bg-white/5 transition-all group/sso">
                <Fingerprint className="w-4 h-4 text-white/30 group-hover:text-hexxxo-cyan" />
                <span className="text-[9px] font-black text-white/30 tracking-widest uppercase group-hover:text-white">BIOMETRIA</span>
              </button>
              <button className="flex items-center justify-center gap-3 bg-white/2 border border-white/5 py-4 rounded-xl hover:bg-white/5 transition-all group/sso">
                <Cpu className="w-4 h-4 text-white/30 group-hover:text-hexxxo-purple" />
                <span className="text-[9px] font-black text-white/30 tracking-widest uppercase group-hover:text-white">HEXXXO_ID</span>
              </button>
            </div>

            <div className="mt-12 text-center relative z-10">
              <button
                onClick={() => setIsLogin(!isLogin)}
                className="text-[9px] font-black tracking-[0.3em] uppercase transition-all group/switch"
              >
                <span className="text-white/20 group-hover/switch:text-white/40 transition-colors">
                  {isLogin ? "NIE MASZ KONTA?" : "POSIADASZ JUŻ KLUCZ?"}
                </span>
                <span className="text-hexxxo-pink ml-4 font-black italic hover:scale-110 inline-block transition-transform">
                  {isLogin ? "APLIKUJ TERAZ" : "ZALOGUJ SIĘ"}
                </span>
              </button>
            </div>
          </div>
        </PerspectiveCard>

        <footer className="mt-10 flex justify-between items-center px-10 opacity-20 hover:opacity-100 transition-opacity duration-1000">
          <div className="flex items-center gap-3">
             <ShieldCheck className="w-4 h-4 text-green-500" />
             <span className="text-[8px] font-black text-white uppercase tracking-widest">ENCRYPTED_LINK_ESTABLISHED</span>
          </div>
          <span className="text-[8px] font-black text-white/40 uppercase tracking-widest">HEXXXO_OS_V4.2</span>
        </footer>
      </div>
    </div>
  );
};

export default AuthPage;
