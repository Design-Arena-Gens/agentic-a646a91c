"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useMemo } from "react";

const blobs = [
  { size: 420, color: "rgba(103, 97, 255, 0.35)" },
  { size: 360, color: "rgba(42, 215, 255, 0.3)" },
  { size: 520, color: "rgba(255, 93, 135, 0.25)" }
];

export function AuroraBackdrop() {
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const smoothX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 50, damping: 20 });

  useEffect(() => {
    const handleMove = (event: MouseEvent) => {
      const x = event.clientX / window.innerWidth;
      const y = event.clientY / window.innerHeight;
      mouseX.set(x);
      mouseY.set(y);
    };

    window.addEventListener("pointermove", handleMove);
    return () => window.removeEventListener("pointermove", handleMove);
  }, [mouseX, mouseY]);

  const blobConfigs = useMemo(
    () =>
      blobs.map((blob, index) => {
        const offset = index * 0.2;
        const x = useTransform(smoothX, (value) => `${(value - 0.5) * (30 + index * 10)}vw`);
        const y = useTransform(smoothY, (value) => `${(value - 0.5) * (25 + index * 8)}vh`);
        const scale = useTransform(smoothX, (value) => 1 + (value - 0.5) * 0.08 + offset);
        return { ...blob, x, y, scale };
      }),
    [smoothX, smoothY]
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(16,23,56,0.9),_rgba(4,6,18,0.95))]" />
      {blobConfigs.map((blob, index) => (
        <motion.div
          key={index}
          style={{
            translateX: blob.x,
            translateY: blob.y,
            scale: blob.scale
          }}
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 35 + index * 7, repeat: Infinity, ease: "linear" }}
          className="absolute -left-1/2 -top-1/2 blur-3xl"
        >
          <div
            style={{
              width: blob.size,
              height: blob.size,
              background: `radial-gradient(circle, ${blob.color} 0%, transparent 70%)`
            }}
          />
        </motion.div>
      ))}
      <motion.div
        className="absolute inset-0"
        animate={{
          backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"]
        }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        style={{
          backgroundImage:
            "radial-gradient(150% 140% at 10% 20%, rgba(72,80,255,0.25), transparent), " +
            "radial-gradient(120% 130% at 80% 0%, rgba(0,180,250,0.2), transparent), " +
            "radial-gradient(120% 120% at 50% 90%, rgba(255,120,150,0.2), transparent)"
        }}
      />
    </div>
  );
}
