"use client";

import { motion } from "framer-motion";

const ringConfigs = [
  { size: 420, duration: 48, delay: 0, color: "rgba(56, 189, 248, 0.3)" },
  { size: 520, duration: 60, delay: -10, color: "rgba(165, 180, 252, 0.25)" },
  { size: 360, duration: 40, delay: -5, color: "rgba(244, 114, 182, 0.22)" }
];

const orbitingNodes = [
  { radius: 210, delay: 0 },
  { radius: 170, delay: 8 },
  { radius: 250, delay: 14 }
];

export function OrbitalRings() {
  return (
    <div className="pointer-events-none relative z-0 flex h-[520px] w-full items-center justify-center">
      {ringConfigs.map((ring, index) => (
        <motion.div
          key={index}
          animate={{ rotate: 360 }}
          transition={{ duration: ring.duration, repeat: Infinity, ease: "linear", delay: ring.delay }}
          className="absolute"
          style={{
            width: ring.size,
            height: ring.size,
            borderRadius: "50%",
            border: `1px solid ${ring.color}`,
            boxShadow: `0 0 60px ${ring.color}`
          }}
        />
      ))}
      {orbitingNodes.map((node, index) => (
        <motion.div
          key={index}
          animate={{ rotate: 360 }}
          transition={{ duration: 26 + index * 5, repeat: Infinity, ease: "linear", delay: node.delay }}
          className="absolute"
          style={{
            width: node.radius * 2,
            height: node.radius * 2
          }}
        >
          <div className="absolute left-1/2 top-0 -translate-x-1/2">
            <span className="relative inline-flex h-4 w-4">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-300 opacity-60" />
              <span className="relative inline-flex h-4 w-4 rounded-full bg-sky-200" />
            </span>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
