"use client";
import { useEffect, useRef } from "react";
import { personalInfo } from "../../data/data";

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Animated dot-grid background
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    let animId: number;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const dots: { x: number; y: number; r: number; speed: number; alpha: number }[] = [];
    for (let i = 0; i < 80; i++) {
      dots.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        r: Math.random() * 1.5 + 0.5,
        speed: Math.random() * 0.3 + 0.1,
        alpha: Math.random() * 0.5 + 0.1,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      dots.forEach((d) => {
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(57,255,20,${d.alpha})`;
        ctx.fill();
        d.y -= d.speed;
        if (d.y < 0) d.y = canvas.height;
      });
      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center bg-[#0a0a0a] overflow-hidden"
    >
      {/* Canvas background */}
      <canvas ref={canvasRef} className="absolute inset-0 opacity-40 pointer-events-none" />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(57,255,20,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(57,255,20,0.03) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <p
          className="text-[#39FF14] text-xs tracking-[0.4em] uppercase mb-6 animate-pulse"
          style={{ fontFamily: "'Space Mono', monospace" }}
        >
          ● Available for opportunities
        </p>

        <h1
          className="text-5xl md:text-8xl font-black text-white mb-4 leading-none tracking-tighter"
          style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "-0.02em" }}
        >
          {personalInfo.name.split(" ")[0]}
          <span className="text-[#39FF14]"> {personalInfo.name.split(" ")[1]}</span>
        </h1>

        <h2
          className="text-lg md:text-2xl text-[#555] mb-8 tracking-widest uppercase"
          style={{ fontFamily: "'Space Mono', monospace" }}
        >
          {personalInfo.title}
        </h2>

        <p
          className="text-[#888] text-base md:text-lg max-w-xl mx-auto mb-12 leading-relaxed"
          style={{ fontFamily: "'DM Sans', sans-serif" }}
        >
          {personalInfo.tagline}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="#projects"
            className="px-8 py-3 bg-[#39FF14] text-black font-bold text-sm tracking-widest uppercase hover:bg-white transition-colors duration-200"
            style={{ fontFamily: "'Space Mono', monospace" }}
          >
            View My Work
          </a>
          <a
            href="#contact"
            className="px-8 py-3 border border-[#333] text-[#888] font-bold text-sm tracking-widest uppercase hover:border-[#39FF14] hover:text-[#39FF14] transition-all duration-200"
            style={{ fontFamily: "'Space Mono', monospace" }}
          >
            Get In Touch
          </a>
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#444]">
          <span className="text-xs tracking-widest uppercase" style={{ fontFamily: "'Space Mono', monospace" }}>
            Scroll
          </span>
          <div className="w-px h-12 bg-gradient-to-b from-[#39FF14] to-transparent" />
        </div>
      </div>
    </section>
  );
}
