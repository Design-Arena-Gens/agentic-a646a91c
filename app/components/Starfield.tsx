"use client";

import { useEffect, useRef } from "react";

type Star = {
  x: number;
  y: number;
  z: number;
};

const STAR_COUNT = 420;

export function Starfield() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const starsRef = useRef<Star[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrame: number;

    const resize = () => {
      canvas.width = window.innerWidth * devicePixelRatio;
      canvas.height = window.innerHeight * devicePixelRatio;
      ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
    };

    const initStars = () => {
      starsRef.current = Array.from({ length: STAR_COUNT }, () => ({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        z: Math.random() * 0.6 + 0.4
      }));
    };

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "rgba(255,255,255,0.6)";
      ctx.strokeStyle = "rgba(120,210,255,0.6)";

      for (const star of starsRef.current) {
        const size = star.z * 1.6;
        ctx.beginPath();
        ctx.arc(star.x, star.y, size, 0, Math.PI * 2);
        ctx.fill();

        star.x += Math.sin(Date.now() * 0.0002 + star.y * 0.01) * 0.2;
        star.y += Math.cos(Date.now() * 0.00015 + star.x * 0.01) * 0.15;

        if (star.x < -50) star.x = window.innerWidth + 50;
        if (star.x > window.innerWidth + 50) star.x = -50;
        if (star.y < -50) star.y = window.innerHeight + 50;
        if (star.y > window.innerHeight + 50) star.y = -50;
      }

      animationFrame = requestAnimationFrame(render);
    };

    resize();
    initStars();
    animationFrame = requestAnimationFrame(render);

    const handleResize = () => {
      resize();
      initStars();
    };

    window.addEventListener("resize", handleResize);

    return () => {
      if (animationFrame) cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
