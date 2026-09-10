import React, { useEffect, useRef } from "react";
import gsap from "gsap";

export const GlowingBackground: React.FC = () => {
  const orb1Ref = useRef<HTMLDivElement>(null);
  const orb2Ref = useRef<HTMLDivElement>(null);
  const orb3Ref = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    // 1. Floating Glowing Orbs
    const ctx = gsap.context(() => {
      if (orb1Ref.current) {
        gsap.to(orb1Ref.current, {
          x: "random(-120, 120, 10)",
          y: "random(-100, 100, 10)",
          scale: "random(1.0, 1.4)",
          duration: 7,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }

      if (orb2Ref.current) {
        gsap.to(orb2Ref.current, {
          x: "random(-140, 140, 10)",
          y: "random(-110, 110, 10)",
          scale: "random(0.9, 1.3)",
          duration: 8.5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: 0.5,
        });
      }

      if (orb3Ref.current) {
        gsap.to(orb3Ref.current, {
          x: "random(-100, 100, 10)",
          y: "random(-80, 80, 10)",
          duration: 9.5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: 1,
        });
      }
    });

    // 2. High-Contrast Interactive 60fps Canvas Mesh
    const canvas = canvasRef.current;
    if (!canvas) return () => ctx.revert();

    const dpr = window.devicePixelRatio || 1;
    let animId: number;
    let width = 0;
    let height = 0;
    let time = 0;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    };

    resize();
    window.addEventListener("resize", resize);

    const render = () => {
      const g = canvas.getContext("2d");
      if (!g) return;

      time += 0.02;

      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.clearRect(0, 0, width, height);

      const gridSize = 48;
      const cols = Math.ceil(width / gridSize) + 1;
      const rows = Math.ceil(height / gridSize) + 1;

      // Draw vertical grid lines (visible high-contrast cyan/indigo)
      for (let c = 0; c < cols; c++) {
        const x = c * gridSize;
        const wave = Math.sin(time + c * 0.25);
        const alpha = 0.12 + (wave + 1) * 0.08; // 0.12 to 0.28
        g.strokeStyle = `rgba(79, 107, 255, ${alpha})`;
        g.lineWidth = 1;
        g.beginPath();
        g.moveTo(x, 0);
        g.lineTo(x, height);
        g.stroke();
      }

      // Draw horizontal grid lines
      for (let r = 0; r < rows; r++) {
        const y = r * gridSize;
        const wave = Math.cos(time + r * 0.25);
        const alpha = 0.10 + (wave + 1) * 0.07; // 0.10 to 0.24
        g.strokeStyle = `rgba(6, 182, 212, ${alpha})`;
        g.lineWidth = 1;
        g.beginPath();
        g.moveTo(0, y);
        g.lineTo(width, y);
        g.stroke();
      }

      // Draw coordinate intersection nodes & traveling wave pulse points
      for (let c = 0; c < cols; c++) {
        for (let r = 0; r < rows; r++) {
          const x = c * gridSize;
          const y = r * gridSize;

          // Traveling energetic pulse
          const distanceWave = Math.sin(time * 2 + (x * 0.006 + y * 0.008));
          if (distanceWave > 0.6) {
            const intensity = (distanceWave - 0.6) / 0.4;
            g.fillStyle = `rgba(79, 107, 255, ${0.4 + intensity * 0.6})`;
            g.shadowColor = "#4F6BFF";
            g.shadowBlur = 8;
            g.beginPath();
            g.arc(x, y, 2 + intensity * 3, 0, Math.PI * 2);
            g.fill();
            g.shadowBlur = 0; // Reset
          } else {
            // Constant crisp coordinate intersection marker
            g.fillStyle = "rgba(148, 163, 184, 0.4)";
            g.fillRect(x - 1, y - 1, 2, 2);
          }
        }
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      ctx.revert();
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden select-none"
      style={{ zIndex: 0 }}
    >
      {/* High-Contrast Interactive Canvas Grid */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full block"
        style={{ zIndex: 1 }}
      />

      {/* Floating Glowing Orb 1: Primary Cyan/Blue Core */}
      <div
        ref={orb1Ref}
        className="absolute top-[18%] left-[28%] -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] rounded-full blur-[100px] opacity-60"
        style={{
          zIndex: 2,
          background: "radial-gradient(circle, rgba(79,107,255,0.7) 0%, rgba(6,182,212,0.45) 50%, transparent 75%)",
          mixBlendMode: "screen",
        }}
      />

      {/* Floating Glowing Orb 2: Violet/Purple Flow Wave */}
      <div
        ref={orb2Ref}
        className="absolute top-[35%] right-[18%] translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[110px] opacity-55"
        style={{
          zIndex: 2,
          background: "radial-gradient(circle, rgba(139,92,246,0.65) 0%, rgba(79,107,255,0.4) 50%, transparent 75%)",
          mixBlendMode: "screen",
        }}
      />

      {/* Floating Glowing Orb 3: Emerald/Teal Pulse */}
      <div
        ref={orb3Ref}
        className="absolute top-[65%] left-[45%] -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] rounded-full blur-[110px] opacity-45"
        style={{
          zIndex: 2,
          background: "radial-gradient(circle, rgba(16,185,129,0.55) 0%, rgba(6,182,212,0.3) 50%, transparent 70%)",
          mixBlendMode: "screen",
        }}
      />
    </div>
  );
};
