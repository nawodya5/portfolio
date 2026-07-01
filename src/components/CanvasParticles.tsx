'use strict';
'use client';

import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  originX: number;
  originY: number;
  vx: number;
  vy: number;
  radius: number;
  hue: number;
  orbit: number;
}

type CanvasParticlesProps = {
  className?: string;
  opacity?: number;
};

export default function CanvasParticles({ className, opacity = 0.5 }: CanvasParticlesProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef<{ x: number; y: number; active: boolean }>({ x: 0, y: 0, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    let time = 0;
    const maxParticles = 140;
    const connectionDist = 150;
    const mouseConnectionDist = 220;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const getBounds = () => {
      const rect = canvas.getBoundingClientRect();
      return {
        width: rect.width || window.innerWidth,
        height: rect.height || window.innerHeight,
        left: rect.left,
        top: rect.top,
      };
    };

    const handleResize = () => {
      const { width, height } = getBounds();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initParticles();
    };

    const initParticles = () => {
      const { width, height } = getBounds();
      particles = [];
      const density = (width * height) / 10500;
      const count = Math.min(Math.max(Math.floor(density), 42), maxParticles);
      
      for (let i = 0; i < count; i++) {
        const x = Math.random() * width;
        const y = Math.random() * height;
        particles.push({
          x,
          y,
          originX: x,
          originY: y,
          vx: (Math.random() - 0.5) * 0.55,
          vy: (Math.random() - 0.5) * 0.55,
          radius: Math.random() * 1.8 + 0.8,
          hue: 205 + Math.random() * 70,
          orbit: Math.random() * Math.PI * 2
        });
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      const { left, top } = getBounds();
      mouseRef.current.x = e.clientX - left;
      mouseRef.current.y = e.clientY - top;
      mouseRef.current.active = true;
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseout', handleMouseLeave);
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(canvas);

    handleResize();

    const draw = () => {
      const { width, height } = getBounds();
      time += prefersReducedMotion ? 0.001 : 0.008;

      ctx.clearRect(0, 0, width, height);

      const scrollPulse = window.scrollY * 0.018;
      const gradient = ctx.createRadialGradient(
        width * 0.5,
        height * 0.25,
        0,
        width * 0.5,
        height * 0.35,
        Math.max(width, height) * 0.75
      );
      gradient.addColorStop(0, 'rgba(26, 115, 232, 0.16)');
      gradient.addColorStop(0.45, 'rgba(126, 87, 194, 0.08)');
      gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      const mouse = mouseRef.current;

      particles.forEach((p) => {
        const waveX = Math.cos(time + p.orbit + p.originY * 0.01) * 0.12;
        const waveY = Math.sin(time * 1.4 + p.orbit + scrollPulse) * 0.14;
        p.vx += waveX * 0.025;
        p.vy += waveY * 0.025;

        if (mouse.active) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy) || 1;
          if (dist < mouseConnectionDist) {
            const force = (1 - dist / mouseConnectionDist) * 0.035;
            p.vx += (dx / dist) * force;
            p.vy += (dy / dist) * force;
          }
        }

        p.vx *= 0.992;
        p.vy *= 0.992;
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < -20) p.x = width + 20;
        if (p.x > width + 20) p.x = -20;
        if (p.y < -20) p.y = height + 20;
        if (p.y > height + 20) p.y = -20;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue}, 82%, 48%, 0.38)`;
        ctx.fill();
      });

      for (let i = 0; i < particles.length; i++) {
        const pi = particles[i];

        if (mouse.active) {
          const dx = pi.x - mouse.x;
          const dy = pi.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < mouseConnectionDist) {
            const alpha = (1 - dist / mouseConnectionDist) * 0.26;
            ctx.beginPath();
            ctx.moveTo(pi.x, pi.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(26, 115, 232, ${alpha})`;
            ctx.lineWidth = 1.2;
            ctx.stroke();
          }
        }

        for (let j = i + 1; j < particles.length; j++) {
          const pj = particles[j];
          const dx = pi.x - pj.x;
          const dy = pi.y - pj.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < connectionDist) {
            const alpha = (1 - dist / connectionDist) * 0.12;
            ctx.beginPath();
            ctx.moveTo(pi.x, pi.y);
            ctx.lineTo(pj.x, pj.y);
            ctx.strokeStyle = `rgba(26, 115, 232, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseout', handleMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        pointerEvents: 'none',
        opacity,
      }}
    />
  );
}
