"use client";

import React, { useRef, useState } from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/cn";

interface HoloCardProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  className?: string;
}

export const HoloCard = ({
  children,
  className,
  ...props
}: HoloCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50 });

  // Idle animation state
  const [idleRotateX, setIdleRotateX] = useState(0);
  const [idleRotateY, setIdleRotateY] = useState(0);

  React.useEffect(() => {
    if (isHovered) return;

    const interval = setInterval(() => {
      const time = Date.now() / 2000;
      setIdleRotateX(Math.sin(time) * 3);
      setIdleRotateY(Math.cos(time) * 3);
    }, 50);

    return () => clearInterval(interval);
  }, [isHovered]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    setIsHovered(true);

    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rx = ((y - centerY) / centerY) * 12; 
    const ry = ((centerX - x) / centerX) * 12; 

    setRotateX(rx);
    setRotateY(ry);

    const px = (x / rect.width) * 100;
    const py = (y / rect.height) * 100;
    setGlarePos({ x: px, y: py });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotateX(0);
    setRotateY(0);
    setGlarePos({ x: 50, y: 50 });
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{
        rotateX: isHovered ? rotateX : idleRotateX,
        rotateY: isHovered ? rotateY : idleRotateY,
        scale: isHovered ? 1.05 : 1,
      }}
      transition={{ type: "spring", stiffness: 150, damping: 15 }}
      style={{
        perspective: "1000px",
        transformStyle: "preserve-3d",
        "--x": `${glarePos.x}%`,
        "--y": `${glarePos.y}%`,
      } as React.CSSProperties}
      className={cn(
        "luxury-card group cursor-pointer",
        className
      )}
      {...props}
    >
      {/* Ambient Glow Leak - THE "MESSAGES PAGE" LOOK */}
      <div className="luxury-card-glow opacity-20" />
      
      <div className="relative z-10 w-full h-full">
        {children}
      </div>

      <div className="holo-shine" />
    </motion.div>
  );
};
