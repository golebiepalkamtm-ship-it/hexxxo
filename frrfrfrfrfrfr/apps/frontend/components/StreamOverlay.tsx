"use client";

import { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";

/* ── Free looping demo videos (Pexels) ── */
const DEMO_VIDEOS = [
  "https://videos.pexels.com/video-files/7989694/7989694-uhd_2560_1440_25fps.mp4",
  "https://videos.pexels.com/video-files/4443633/4443633-uhd_2560_1440_30fps.mp4",
  "https://videos.pexels.com/video-files/6334747/6334747-uhd_2560_1440_30fps.mp4",
  "https://videos.pexels.com/video-files/3209828/3209828-uhd_2560_1440_25fps.mp4",
];

/* randomly pick one per mount so different stream cards show different videos */
function randomVideo() {
  return DEMO_VIDEOS[Math.floor(Math.random() * DEMO_VIDEOS.length)];
}

export const StreamOverlay = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [src] = useState(randomVideo);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = true;
    v.play().catch((err) => console.warn("[StreamOverlay] autoplay blocked:", err));
  }, [loaded]);

  return (
    <div className="relative w-full h-full min-h-100 overflow-hidden bg-black">
      {/* ── VIDEO layer ── */}
      {!error ? (
        <video
          ref={videoRef}
          src={src}
          autoPlay
          muted
          loop
          playsInline
          onCanPlayThrough={() => setLoaded(true)}
          onError={() => setError(true)}
          className="absolute inset-0 w-full h-full object-cover"
          style={{ opacity: loaded ? 1 : 0, transition: "opacity 0.8s" }}
        />
      ) : (
        /* Fallback: canvas wave if video fails to load */
        <CanvasFallback />
      )}

      {/* Loading shimmer */}
      {!loaded && !error && (
        <div
          className="absolute inset-0 animate-pulse"
          style={{
            background:
              "linear-gradient(135deg, rgba(155,12,243,0.10), rgba(155,12,243,0.05), rgba(10,0,15,1))",
          }}
        />
      )}

      {/* Dark cinematic gradient over video */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(to top, rgba(5,0,10,0.75) 0%, rgba(5,0,10,0.10) 40%, transparent 70%)",
        }}
      />

      {/* ── LIVE HUD ── */}
      <div
        className="absolute top-4 left-4 flex items-center gap-2 z-20"
        style={{
          background: "rgba(155,12,243,0.18)",
          border: "1px solid rgba(155,12,243,0.45)",
          borderRadius: 999,
          padding: "6px 14px",
        }}
      >
        <span
          className="w-2 h-2 rounded-full animate-pulse"
          style={{
            background: "#9b0cf3",
            boxShadow: "0 0 10px rgba(155,12,243,1)",
          }}
        />
        <span
          className="text-[9px] font-black uppercase tracking-[0.25em]"
          style={{ color: "#ff5fa0" }}
        >
          NADAWANIE_LIVE
        </span>
      </div>

      {/* Tech badges */}
      <div className="absolute top-4 right-4 flex items-center gap-2 z-20">
        <span
          className="text-[8px] font-black uppercase tracking-widest px-2 py-1 rounded"
          style={{
            background: "rgba(0,240,255,0.12)",
            border: "1px solid rgba(0,240,255,0.30)",
            color: "#00f0ff",
          }}
        >
          4K_HDR
        </span>
        <span
          className="text-[8px] font-black uppercase tracking-widest px-2 py-1 rounded"
          style={{
            background: "rgba(255,245,240,0.08)",
            border: "1px solid rgba(255,245,240,0.12)",
            color: "rgba(255,245,240,0.50)",
          }}
        >
          STEREO
        </span>
      </div>

      {/* Stats panel top-right */}
      <div
        className="absolute top-4 right-28 flex gap-6 items-center z-20 px-5 py-2 rounded-2xl"
        style={{
          background: "rgba(0,0,0,0.55)",
          backdropFilter: "blur(12px)",
          border: "1px solid rgba(255,245,240,0.08)",
        }}
      >
        <div className="flex flex-col items-end">
          <span
            className="text-[8px] font-black uppercase tracking-widest"
            style={{ color: "rgba(255,245,240,0.35)" }}
          >
            WIDZÓW
          </span>
          <span
            className="text-xl font-black italic leading-none"
            style={{ color: "white" }}
          >
            1.240
          </span>
        </div>
        <div
          style={{ width: 1, height: 28, background: "rgba(255,245,240,0.10)" }}
        />
        <div className="flex flex-col items-end">
          <span
            className="text-[8px] font-black uppercase tracking-widest"
            style={{ color: "rgba(255,245,240,0.35)" }}
          >
            JAKOŚĆ
          </span>
          <span
            className="text-xl font-black italic leading-none"
            style={{
              background: "linear-gradient(135deg,#9b0cf3,#9b0cf3)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            ULTRA
          </span>
        </div>
      </div>

      {/* HUD corner brackets */}
      {[
        "absolute top-6 left-6 border-t-2 border-l-2 rounded-tl-3xl",
        "absolute top-6 right-6 border-t-2 border-r-2 rounded-tr-3xl",
        "absolute bottom-6 left-6 border-b-2 border-l-2 rounded-bl-3xl",
        "absolute bottom-6 right-6 border-b-2 border-r-2 rounded-br-3xl",
      ].map((cls, i) => (
        <div
          key={i}
          className={`${cls} w-12 h-12 pointer-events-none z-20`}
          style={{ borderColor: "rgba(155,12,243,0.30)" }}
        />
      ))}

      {/* Scanning line */}
      <motion.div
        animate={{ top: ["0%", "100%", "0%"] }}
        transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
        className="absolute left-0 right-0 h-32 pointer-events-none z-20"
        style={{
          background:
            "linear-gradient(to bottom, transparent, rgba(155,12,243,0.06), transparent)",
        }}
      />
    </div>
  );
};

/* Canvas fallback (original wave animation, simplified) */
function CanvasFallback() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let id: number;

    const draw = (t: number) => {
      const { width: w, height: h } = canvas;
      ctx.fillStyle = "#06060f";
      ctx.fillRect(0, 0, w, h);

      const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w);
      g.addColorStop(0, "rgba(155,12,243,0.12)");
      g.addColorStop(0.5, "rgba(155,12,243,0.06)");
      g.addColorStop(1, "transparent");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      [
        [155, 12, 243, 0.35, 4],
        [0, 240, 255, 0.18, 2],
        [188, 19, 254, 0.85, 2],
      ].forEach(([r, g2, b, a, lw], idx) => {
        ctx.beginPath();
        ctx.strokeStyle = `rgba(${r},${g2},${b},${a})`;
        ctx.lineWidth = Number(lw);
        ctx.shadowBlur = idx === 2 ? 15 : 0;
        ctx.shadowColor = `rgba(${r},${g2},${b},0.5)`;
        for (let x = 0; x < w; x += 2) {
          const y =
            h / 2 +
            Math.sin(x * 0.008 + t * (0.0008 + idx * 0.0004)) * (40 + idx * 18);
          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.stroke();
        ctx.shadowBlur = 0;
      });

      id = requestAnimationFrame(draw);
    };

    id = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      width={1000}
      height={600}
      className="absolute inset-0 w-full h-full object-cover"
    />
  );
}
