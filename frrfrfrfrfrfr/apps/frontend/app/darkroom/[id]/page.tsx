"use client";

import React, { useEffect, useRef, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { 
  Camera, 
  CameraOff, 
  Mic, 
  MicOff, 
  PhoneOff, 
  MessageSquare, 
  Shield, 
  Zap, 
  Clock,
  Heart,
  Settings,
  Maximize
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import DashboardLayout from "@/components/DashboardLayout";
import { motion } from "framer-motion";

const SIGNALING_URL = "ws://localhost:4000/api/v1/stream"; // Through Gateway

const ICE_CONFIG = {
  iceServers: [
    { urls: "stun:stun.l.google.com:19302" },
    { urls: "stun:stun1.l.google.com:19302" },
  ],
};

export default function PrivateShowPage() {
  const { id: roomId } = useParams();
  const { user, wallet } = useAuth();
  const router = useRouter();

  const [localStream, setLocalStream] = useState<MediaStream | null>(null);
  const [remoteStream, setRemoteStream] = useState<MediaStream | null>(null);
  const [isCameraOn, setIsCameraOn] = useState(true);
  const [isMicOn, setIsMicOn] = useState(true);
  const [status, setStatus] = useState("ŁĄCZENIE...");
  const [messages, setMessages] = useState<{ user: string; text: string; timestamp: string }[]>([]);
  const [inputText, setInputText] = useState("");
  
  const pcRef = useRef<RTCPeerConnection | null>(null);
  const wsRef = useRef<WebSocket | null>(null);
  const localVideoRef = useRef<HTMLVideoElement>(null);
  const remoteVideoRef = useRef<HTMLVideoElement>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!user) return;

    const startCall = async () => {
      try {
        // 1. Get Local Media
        const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
        setLocalStream(stream);
        if (localVideoRef.current) localVideoRef.current.srcObject = stream;

        // 2. Initialize PeerConnection
        const pc = new RTCPeerConnection(ICE_CONFIG);
        pcRef.current = pc;

        stream.getTracks().forEach(track => pc.addTrack(track, stream));

        pc.ontrack = (event) => {
          setRemoteStream(event.streams[0]);
          if (remoteVideoRef.current) remoteVideoRef.current.srcObject = event.streams[0];
          setStatus("SESJA_AKTYWNA");
        };

        pc.onicecandidate = (event) => {
          if (event.candidate && wsRef.current?.readyState === WebSocket.OPEN) {
            wsRef.current.send(JSON.stringify({ type: "ice-candidate", candidate: event.candidate }));
          }
        };

        // 3. Connect Signaling
        const ws = new WebSocket(`${SIGNALING_URL}?roomId=${roomId}&userId=${user.id}`);
        wsRef.current = ws;

         ws.onopen = () => {
          setStatus("OCZEKIWANIE_NA_MODELKĘ...");
          // If we are joining, we might want to initiate offer or wait
          // For 1:1, usually the first one waits, second one offers
        };

        ws.onmessage = async (event) => {
          const data = JSON.parse(event.data);

          if (data.type === "offer") {
            await pc.setRemoteDescription(new RTCSessionDescription(data.offer));
            const answer = await pc.createAnswer();
            await pc.setLocalDescription(answer);
            ws.send(JSON.stringify({ type: "answer", answer }));
          } else if (data.type === "answer") {
            await pc.setRemoteDescription(new RTCSessionDescription(data.answer));
          } else if (data.type === "ice-candidate") {
            await pc.addIceCandidate(new RTCIceCandidate(data.candidate));
          } else if (data.type === "chat") {
            setMessages(prev => [...prev, data.message]);
          } else if (data.type === "error" && data.message === "INSUFFICIENT_FUNDS_SESSION_TERMINATED") {
            alert("BRAK ŚRODKÓW. SESJA ZOSTAŁA ZAKOŃCZONA.");
            router.push("/wallet");
          }
        };

        // Auto-reconnect or initial offer logic could go here
        // For simplicity, let's allow a "Call" button to trigger the offer
      } catch (err) {
        console.error("WebRTC Error:", err);
        setStatus("BŁĄD_POŁĄCZENIA");
      }
    };

    startCall();

    return () => {
      pcRef.current?.close();
      wsRef.current?.close();
      localStream?.getTracks().forEach(t => t.stop());
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [roomId, user]);

  const initiateCall = async () => {
    if (!pcRef.current || !wsRef.current) return;
    const offer = await pcRef.current.createOffer();
    await pcRef.current.setLocalDescription(offer);
    wsRef.current.send(JSON.stringify({ type: "offer", offer }));
    setStatus("NAWIĄZYWANIE...");
  };

  const toggleCamera = () => {
    if (localStream) {
      const videoTrack = localStream.getVideoTracks()[0];
      videoTrack.enabled = !videoTrack.enabled;
      setIsCameraOn(videoTrack.enabled);
    }
  };

  const toggleMic = () => {
    if (localStream) {
      const audioTrack = localStream.getAudioTracks()[0];
      audioTrack.enabled = !audioTrack.enabled;
      setIsMicOn(audioTrack.enabled);
    }
  };

  const handleSendMessage = () => {
    if (!inputText.trim() || !wsRef.current) return;
    const msg = { user: user?.email?.split('@')[0] || "TY", text: inputText, timestamp: new Date().toLocaleTimeString() };
    wsRef.current.send(JSON.stringify({ type: "chat", message: msg }));
    setMessages(prev => [...prev, msg]);
    setInputText("");
  };

  return (
    <DashboardLayout>
      <div className="flex h-[calc(100vh-80px)] overflow-hidden bg-[#050507]">
        
        {/* Main Video Area */}
        <div className="grow relative flex flex-col p-6">
          <div className="grow relative rounded-[3rem] overflow-hidden bg-black border border-white/5 shadow-2xl">
            {/* Remote Video (Model) */}
            <video 
              ref={remoteVideoRef} 
              autoPlay 
              className="w-full h-full object-cover"
            />
            
            {!remoteStream && (
               <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 backdrop-blur-md">
                 <div className="w-20 h-20 rounded-full border-2 border-hexxxo-pink border-t-transparent animate-spin mb-8" />
                 <h2 className="text-2xl font-black italic text-white uppercase tracking-tighter">{status}</h2>
                 {status === "OCZEKIWANIE_NA_MODELKĘ..." && (
                   <button 
                    onClick={initiateCall}
                    className="mt-10 px-10 py-4 bg-hexxxo-pink text-white font-black italic uppercase rounded-2xl shadow-pink-glow hover:scale-105 transition-all"
                   >
                     ROZPOCZNIJ TRANSMISJĘ
                   </button>
                 )}
               </div>
            )}

            {/* Local Preview (PiP) */}
            <div className="absolute bottom-10 right-10 w-64 aspect-video rounded-3xl overflow-hidden border-2 border-white/20 shadow-2xl z-20 bg-black">
               <video ref={localVideoRef} autoPlay muted className="w-full h-full object-cover mirror" />
               <div className="absolute top-4 left-4 flex gap-2">
                 {!isCameraOn && <div className="p-2 bg-rose-500 rounded-lg"><CameraOff size={12} /></div>}
                 {!isMicOn && <div className="p-2 bg-rose-500 rounded-lg"><MicOff size={12} /></div>}
               </div>
            </div>

            {/* Floating UI Overlays */}
            <div className="absolute top-10 left-10 flex flex-col gap-4 z-20">
              <div className="p-4 rounded-2xl bg-black/40 backdrop-blur-xl border border-white/10 flex items-center gap-4">
                <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
                <span className="text-[10px] font-black text-white uppercase tracking-widest italic">PRIVATE_ROOM: {roomId}</span>
              </div>
              <div className="p-4 rounded-2xl bg-black/40 backdrop-blur-xl border border-white/10 flex items-center gap-4">
                <Clock className="w-4 h-4 text-hexxxo-pink" />
                <span className="text-[10px] font-black text-white uppercase tracking-widest italic">CZAS: 12:44</span>
              </div>
            </div>

            <div className="absolute top-10 right-10 z-20">
               <div className="p-4 rounded-2xl bg-hexxxo-pink/20 backdrop-blur-xl border border-hexxxo-pink/40 flex items-center gap-4">
                <Zap className="w-4 h-4 text-hexxxo-pink" />
                <span className="text-[10px] font-black text-white uppercase tracking-widest italic">SALDO: {wallet?.tokens || 0} Ż</span>
              </div>
            </div>
          </div>

          {/* Controls Bar */}
          <div className="mt-6 h-24 flex items-center justify-between px-10 rounded-[2.5rem] bg-white/5 border border-white/10 backdrop-blur-xl shrink-0">
             <div className="flex items-center gap-4">
                <button 
                  onClick={toggleCamera}
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all ${isCameraOn ? "bg-white/5 text-white" : "bg-rose-500 text-white"}`}
                >
                  {isCameraOn ? <Camera size={24} /> : <CameraOff size={24} />}
                </button>
                <button 
                  onClick={toggleMic}
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all ${isMicOn ? "bg-white/5 text-white" : "bg-rose-500 text-white"}`}
                >
                  {isMicOn ? <Mic size={24} /> : <MicOff size={24} />}
                </button>
             </div>

             <div className="flex items-center gap-6">
                <button className="w-14 h-14 rounded-2xl bg-white/5 text-white flex items-center justify-center hover:text-hexxxo-pink transition-all"><Settings size={22} /></button>
                <button className="w-14 h-14 rounded-2xl bg-white/5 text-white flex items-center justify-center hover:text-hexxxo-cyan transition-all"><Maximize size={22} /></button>
                <div className="w-px h-10 bg-white/10 mx-2" />
                <button 
                  onClick={() => router.push("/darkroom")}
                  className="px-10 py-4 rounded-2xl bg-rose-500 text-white font-black italic uppercase text-xs tracking-[0.2em] shadow-lg hover:brightness-110 transition-all flex items-center gap-3"
                >
                  <PhoneOff size={18} /> ZAKOŃCZ SESJĘ
                </button>
             </div>
          </div>
        </div>

        {/* Interaction Sidebar */}
        <div className="w-100 border-l border-white/5 flex flex-col bg-black/40 backdrop-blur-3xl">
           <div className="h-20 p-8 border-b border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                 <MessageSquare className="w-5 h-5 text-hexxxo-pink" />
                 <h2 className="text-sm font-black italic text-white uppercase tracking-widest">PRIVATE_CHAT</h2>
              </div>
              <Shield className="w-5 h-5 text-white/20" />
           </div>

           <div className="grow overflow-y-auto p-6 space-y-4 no-scrollbar">
              {messages.map((msg, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`p-4 rounded-2xl ${msg.user === user?.email?.split('@')[0] ? "bg-hexxxo-pink/10 border border-hexxxo-pink/20 ml-8" : "bg-white/5 border border-white/5 mr-8"}`}
                >
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-[9px] font-black uppercase tracking-tight text-white/40 italic">{msg.user}</span>
                    <span className="text-[8px] font-mono text-white/10">{msg.timestamp}</span>
                  </div>
                  <p className="text-xs text-white/80 leading-relaxed">{msg.text}</p>
                </motion.div>
              ))}
              <div ref={chatEndRef} />
           </div>

           <div className="p-8 border-t border-white/5">
              <div className="flex gap-4 mb-6">
                 {[Heart, Zap, Shield, Settings].map((Icon, idx) => (
                   <button key={idx} className="flex-1 aspect-square rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white/20 hover:text-hexxxo-pink hover:border-hexxxo-pink transition-all">
                     <Icon size={18} />
                   </button>
                 ))}
              </div>
              <div className="relative">
                 <input 
                  type="text" 
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
                  placeholder="WIADOMOŚĆ PRYWATNA..."
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-6 pr-14 text-xs text-white focus:outline-none focus:border-hexxxo-pink transition-all"
                 />
                 <button 
                  onClick={handleSendMessage}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-2 text-hexxxo-pink"
                 >
                   <Zap size={18} />
                 </button>
              </div>
           </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
