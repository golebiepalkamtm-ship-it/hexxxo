"use client";

import { useEffect, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  AnimatePresence,
} from "framer-motion";

export const CustomCursor = () => {
  const [isHovered, setIsHovered] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [cursorText, setCursorText] = useState("");

  const cursorX = useMotionValue(-200);
  const cursorY = useMotionValue(-200);

  // Slower, more sensual tracking
  const springConfig = { damping: 40, stiffness: 220, mass: 1.2 };
  const trailConfig = { damping: 60, stiffness: 120, mass: 1.8 };

  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);
  const trailXSpring = useSpring(cursorX, trailConfig);
  const trailYSpring = useSpring(cursorY, trailConfig);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const cursorTarget = target.closest("[data-cursor]");
      const hoverType = cursorTarget?.getAttribute("data-cursor");
      const isInteractive =
        target.tagName.toLowerCase() === "button" ||
        target.tagName.toLowerCase() === "a" ||
        target.closest("button") ||
        target.closest("a");

      if (hoverType || isInteractive) {
        setIsHovered(true);
        setCursorText(hoverType || "ENTER");
      } else {
        setIsHovered(false);
        setCursorText("");
      }
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mouseover", handleMouseOver);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseover", handleMouseOver);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [cursorX, cursorY]);

  return (
    <>
      {/* ── Core dot — hot pink ── */}
      <motion.div
        className="hidden md:block fixed top-0 left-0 w-1.5 h-1.5 rounded-full pointer-events-none z-9999"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          translateX: "-50%",
          translateY: "-50%",
          background: "#e5a9a9",
          boxShadow:
            "0 0 8px rgba(229, 169, 169, 0.9), 0 0 20px rgba(229, 169, 169, 0.4)",
          opacity: isHovered ? 0 : 1,
        }}
      />

      {/* ── Outer ring — pink/purple neon ── */}
      <motion.div
        className="hidden md:flex fixed top-0 left-0 rounded-full pointer-events-none z-9998 items-center justify-center"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          translateX: "-50%",
          translateY: "-50%",
          width: isHovered ? 56 : 32,
          height: isHovered ? 56 : 32,
          border: isHovered
            ? "1px solid rgba(229, 169, 169, 0.80)"
            : "1px solid rgba(229, 169, 169, 0.25)",
          backgroundColor: isHovered
            ? "rgba(229, 169, 169, 0.06)"
            : "rgba(229, 169, 169, 0)",
          boxShadow: isHovered
            ? "0 0 25px rgba(229, 169, 169, 0.35), 0 0 60px rgba(229, 169, 169, 0.15), inset 0 0 15px rgba(229, 169, 169, 0.08)"
            : "0 0 10px rgba(229, 169, 169, 0.10)",
          scale: isClicking ? 0.8 : 1,
        }}
        transition={{ type: "spring", damping: 22, stiffness: 180 }}
      >
        <AnimatePresence>
          {isHovered && cursorText && (
            <motion.span
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              transition={{ duration: 0.2 }}
              className="text-[7px] tracking-[0.35em] uppercase font-mono font-black"
              style={{ color: "#e5a9a9" }}
            >
              {cursorText}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>

      {/* ── Trailing ambient glow — pink/purple ── */}
      <motion.div
        className="hidden md:block fixed top-0 left-0 w-72 h-72 rounded-full pointer-events-none z-0"
        style={{
          x: trailXSpring,
          y: trailYSpring,
          translateX: "-50%",
          translateY: "-50%",
          background:
            "radial-gradient(circle, rgba(229, 169, 169, 0.07) 0%, rgba(229, 169, 169, 0.04) 50%, transparent 70%)",
          filter: "blur(30px)",
        }}
      />
    </>
  );
};
