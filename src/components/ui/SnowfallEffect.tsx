"use client";

import { useEffect, useRef } from "react";

type Snowflake = {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  speedX: number;
  swayAmp: number;
  swayFreq: number;
  phase: number;
  opacity: number;
  isCrisp: boolean;
};

const MAX_DPR = 2;

export function SnowfallEffect() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let animationId = 0;
    let lastTime = performance.now();

    const createFlake = (randomY: boolean): Snowflake => {
      const radius = 1.6 + Math.random() * 2.8;
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -10 - Math.random() * 40,
        radius,
        speedY: 18 + radius * 10 + Math.random() * 14,
        speedX: (Math.random() - 0.5) * 10,
        swayAmp: 8 + Math.random() * 16,
        swayFreq: 0.5 + Math.random() * 1.1,
        phase: Math.random() * Math.PI * 2,
        opacity: 0.45 + Math.random() * 0.45,
        isCrisp: Math.random() > 0.35,
      };
    };

    const getFlakeCount = (w: number) =>
      Math.min(85, Math.max(32, Math.round(w / 22)));

    let flakes: Snowflake[] = [];

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = getFlakeCount(width);
      if (flakes.length === 0) {
        flakes = Array.from({ length: targetCount }, () => createFlake(true));
      } else if (flakes.length < targetCount) {
        while (flakes.length < targetCount) flakes.push(createFlake(true));
      } else if (flakes.length > targetCount) {
        flakes.length = targetCount;
      }
    };

    resize();

    const render = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!document.hidden) {
        ctx.clearRect(0, 0, width, height);
        const timeSec = now / 1000;

        for (let i = 0; i < flakes.length; i++) {
          const flake = flakes[i];
          flake.y += flake.speedY * dt;
          flake.x +=
            (flake.speedX +
              Math.sin(timeSec * flake.swayFreq + flake.phase) *
                flake.swayAmp) *
            dt;

          if (flake.y > height + 12) {
            flakes[i] = createFlake(false);
            continue;
          }
          if (flake.x > width + 12) flake.x = -12;
          else if (flake.x < -12) flake.x = width + 12;

          ctx.beginPath();
          ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);

          // Soft icy-lavender outline/glow keeps flakes visible on both white and dark sections
          ctx.shadowColor = "rgba(109, 63, 234, 0.28)";
          ctx.shadowBlur = flake.isCrisp ? 4 : 7;
          ctx.fillStyle = flake.isCrisp
            ? `rgba(255, 255, 255, ${flake.opacity})`
            : `rgba(219, 212, 252, ${flake.opacity})`;
          ctx.fill();
        }
      }

      animationId = window.requestAnimationFrame(render);
    };

    animationId = window.requestAnimationFrame(render);

    const handleMotionChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        window.cancelAnimationFrame(animationId);
        ctx.clearRect(0, 0, width, height);
      }
    };

    window.addEventListener("resize", resize);
    motionQuery.addEventListener("change", handleMotionChange);

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
      motionQuery.removeEventListener("change", handleMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40"
    />
  );
}
