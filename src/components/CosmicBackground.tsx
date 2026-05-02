"use client";

import { useEffect, useRef } from "react";

export default function CosmicBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let width = window.innerWidth;
    let height = window.innerHeight;

    // Resize handler
    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };
    resize();
    window.addEventListener("resize", resize);

    // --- Starfield ---
    interface Star {
      x: number;
      y: number;
      size: number;
      speed: number;
      opacity: number;
      twinkle: number;
      twinkleSpeed: number;
      hue: number;
    }

    const stars: Star[] = [];
    const STAR_COUNT = 200;

    for (let i = 0; i < STAR_COUNT; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 2 + 0.5,
        speed: Math.random() * 0.3 + 0.1,
        opacity: Math.random() * 0.8 + 0.2,
        twinkle: Math.random() * Math.PI * 2,
        twinkleSpeed: Math.random() * 0.02 + 0.005,
        hue: Math.random() < 0.7 ? 260 : Math.random() < 0.5 ? 190 : 330,
      });
    }

    // --- Energy particles / nebula flows ---
    interface Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      life: number;
      maxLife: number;
      size: number;
      hue: number;
    }

    let particles: Particle[] = [];
    const MAX_PARTICLES = 80;

    function spawnParticle() {
      const edge = Math.floor(Math.random() * 4);
      let x: number, y: number, vx: number, vy: number;

      switch (edge) {
        case 0: x = Math.random() * width; y = -10; vx = (Math.random() - 0.5) * 1.5; vy = Math.random() * 0.5 + 0.3; break;
        case 1: x = Math.random() * width; y = height + 10; vx = (Math.random() - 0.5) * 1.5; vy = -(Math.random() * 0.5 + 0.3); break;
        case 2: x = -10; y = Math.random() * height; vx = Math.random() * 0.5 + 0.3; vy = (Math.random() - 0.5) * 1.5; break;
        default: x = width + 10; y = Math.random() * height; vx = -(Math.random() * 0.5 + 0.3); vy = (Math.random() - 0.5) * 1.5; break;
      }

      particles.push({
        x,
        y,
        vx,
        vy,
        life: 0,
        maxLife: 200 + Math.random() * 300,
        size: Math.random() * 3 + 1,
        hue: [260, 190, 330, 280][Math.floor(Math.random() * 4)],
      });
    }

    // --- Shooting stars ---
    interface ShootingStar {
      x: number;
      y: number;
      vx: number;
      vy: number;
      life: number;
      maxLife: number;
      hue: number;
    }

    let shootingStars: ShootingStar[] = [];

    function spawnShootingStar() {
      shootingStars.push({
        x: Math.random() * width * 0.8,
        y: Math.random() * height * 0.3,
        vx: 4 + Math.random() * 4,
        vy: 1 + Math.random() * 2,
        life: 0,
        maxLife: 40 + Math.random() * 30,
        hue: [260, 190, 330][Math.floor(Math.random() * 3)],
      });
    }

    // Frame counter for spawn timing
    let frame = 0;

    function draw() {
      // Clear with deep space background
      ctx!.fillStyle = "rgba(5, 5, 16, 0.15)";
      ctx!.fillRect(0, 0, width, height);

      // --- Stars ---
      for (const star of stars) {
        star.twinkle += star.twinkleSpeed;
        const alpha = star.opacity * (0.6 + 0.4 * Math.sin(star.twinkle));

        ctx!.beginPath();
        ctx!.arc(star.x, star.y, star.size, 0, Math.PI * 2);

        // Glow
        const gradient = ctx!.createRadialGradient(star.x, star.y, 0, star.x, star.y, star.size * 4);
        gradient.addColorStop(0, `hsla(${star.hue}, 60%, 80%, ${alpha})`);
        gradient.addColorStop(0.3, `hsla(${star.hue}, 50%, 60%, ${alpha * 0.5})`);
        gradient.addColorStop(1, "transparent");
        ctx!.fillStyle = gradient;
        ctx!.fill();

        // Core
        ctx!.beginPath();
        ctx!.arc(star.x, star.y, star.size * 0.5, 0, Math.PI * 2);
        ctx!.fillStyle = `rgba(255, 255, 255, ${alpha})`;
        ctx!.fill();

        // Move
        star.y += star.speed;
        if (star.y > height + 10) {
          star.y = -10;
          star.x = Math.random() * width;
        }
      }

      // --- Energy Particles (nebula flows) ---
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life++;

        const progress = p.life / p.maxLife;
        const alpha = progress < 0.1 ? progress * 10 : progress > 0.7 ? (1 - progress) / 0.3 : 1;

        const gradient = ctx!.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 8);
        gradient.addColorStop(0, `hsla(${p.hue}, 80%, 65%, ${alpha * 0.6})`);
        gradient.addColorStop(0.5, `hsla(${p.hue}, 70%, 50%, ${alpha * 0.2})`);
        gradient.addColorStop(1, "transparent");

        ctx!.beginPath();
        ctx!.arc(p.x, p.y, p.size * 6, 0, Math.PI * 2);
        ctx!.fillStyle = gradient;
        ctx!.fill();

        if (p.life >= p.maxLife) {
          particles.splice(i, 1);
        }
      }

      // --- Shooting Stars ---
      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const s = shootingStars[i];
        s.x += s.vx;
        s.y += s.vy;
        s.life++;

        const progress = s.life / s.maxLife;
        const alpha = 1 - progress;

        // Trail
        ctx!.beginPath();
        ctx!.moveTo(s.x, s.y);
        ctx!.lineTo(s.x - s.vx * 15, s.y - s.vy * 15);
        ctx!.strokeStyle = `hsla(${s.hue}, 80%, 80%, ${alpha * 0.8})`;
        ctx!.lineWidth = 1.5;
        ctx!.stroke();

        // Head glow
        const g = ctx!.createRadialGradient(s.x, s.y, 0, s.x, s.y, 10);
        g.addColorStop(0, `rgba(255, 255, 255, ${alpha})`);
        g.addColorStop(1, "transparent");
        ctx!.beginPath();
        ctx!.arc(s.x, s.y, 6, 0, Math.PI * 2);
        ctx!.fillStyle = g;
        ctx!.fill();

        if (s.life >= s.maxLife || s.x > width + 20 || s.y > height + 20) {
          shootingStars.splice(i, 1);
        }
      }

      // Spawn new particles
      frame++;
      if (frame % 3 === 0 && particles.length < MAX_PARTICLES) {
        spawnParticle();
      }
      if (frame % 200 === 0 && Math.random() < 0.4) {
        spawnShootingStar();
      }

      animationId = requestAnimationFrame(draw);
    }

    draw();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 0 }}
    />
  );
}
