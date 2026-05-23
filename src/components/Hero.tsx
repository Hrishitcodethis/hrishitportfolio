"use client";

import { useEffect, useRef, useState } from 'react';
import { CONSTANTS } from '@/lib/constants';

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [typedText, setTypedText] = useState('');

  // Typewriter effect
  useEffect(() => {
    let phraseIdx = 0;
    let charIdx = 0;
    let isDeleting = false;
    let timeoutId: NodeJS.Timeout;
    const phrases = CONSTANTS.SUBTITLES;

    const typeEffect = () => {
      const currentPhrase = phrases[phraseIdx];
      if (isDeleting) {
        setTypedText(currentPhrase.substring(0, charIdx - 1));
        charIdx--;
      } else {
        setTypedText(currentPhrase.substring(0, charIdx + 1));
        charIdx++;
      }
      let speed = isDeleting ? 40 : 90;
      if (!isDeleting && charIdx === currentPhrase.length) {
        isDeleting = true;
        speed = 1800;
      } else if (isDeleting && charIdx === 0) {
        isDeleting = false;
        phraseIdx = (phraseIdx + 1) % phrases.length;
        speed = 300;
      }
      timeoutId = setTimeout(typeEffect, speed);
    };

    timeoutId = setTimeout(typeEffect, 500);
    return () => clearTimeout(timeoutId);
  }, []);

  // Particle constellation canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width: number, height: number;
    let animId: number;
    let particles: Array<{ x: number; y: number; size: number; speedX: number; speedY: number; alpha: number }> = [];
    const mouse = { x: 0, y: 0, active: false };

    const resize = () => {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
      particles = [];
      for (let i = 0; i < 80; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          size: Math.random() * 2 + 0.8,
          speedX: (Math.random() - 0.5) * 0.4,
          speedY: (Math.random() - 0.5) * 0.4,
          alpha: Math.random() * 0.4 + 0.15,
        });
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      particles.forEach((p, idx) => {
        p.x += p.speedX;
        p.y += p.speedY;
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.fillStyle = `rgba(173,198,255,${p.alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        for (let j = idx + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
          if (dist < 110) {
            ctx.strokeStyle = `rgba(173,198,255,${(1 - dist / 110) * 0.12})`;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }

        if (mouse.active) {
          const mdist = Math.hypot(p.x - mouse.x, p.y - mouse.y);
          if (mdist < 180) {
            ctx.strokeStyle = `rgba(173,198,255,${(1 - mdist / 180) * 0.18})`;
            ctx.lineWidth = 0.6;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }
      });
      animId = requestAnimationFrame(animate);
    };

    const onMove = (e: MouseEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
      mouse.active = true;
    };
    const onLeave = () => { mouse.active = false; };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseleave', onLeave);
    resize();
    animate();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseleave', onLeave);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <section id="hero" className="relative min-h-screen flex flex-col items-center justify-center text-center overflow-hidden">
      {/* Background canvas + glows */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-primary/8 rounded-full blur-[140px]"></div>
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-secondary/5 rounded-full blur-[120px]"></div>
        <canvas ref={canvasRef} className="w-full h-full opacity-30" />
      </div>

      {/* Content */}
      <div className="relative z-10 px-5 sm:px-8 max-w-5xl mx-auto">
        <p className="font-label-mono text-sm sm:text-base text-primary mb-6 tracking-wider">
          Hi, I&apos;m
        </p>

        <h1
          className="font-display-lg text-on-surface tracking-tighter font-bold mb-5"
          style={{ fontSize: 'clamp(3rem, 8vw, 7rem)', lineHeight: 1.05 }}
        >
          {CONSTANTS.FULL_NAME}
        </h1>

        <h2
          className="font-display-lg text-primary/90 tracking-tight leading-tight mb-10"
          style={{ fontSize: 'clamp(1.5rem, 4vw, 3.2rem)', minHeight: '1.3em' }}
        >
          <span className="gradient-text typewriter-caret">{typedText}</span>
        </h2>

        <p className="font-body-lg text-base sm:text-lg md:text-xl text-on-surface-variant max-w-2xl mx-auto mb-14 leading-relaxed">
          Building intelligent products and AI-driven systems that turn complex problems into scalable, user-focused solutions
        </p>

        {/* CTA buttons */}
        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="#projects"
            className="group relative px-8 py-4 bg-primary text-on-primary font-label-caps text-xs font-bold rounded-xl overflow-hidden transition-transform active:scale-95 shadow-lg shadow-primary/10"
          >
            <span className="relative z-10 flex items-center gap-2">
              View Projects
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-primary to-primary-container opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </a>

          <a
            href="#contact"
            className="group flex items-center gap-2 px-6 py-4 text-on-surface font-label-caps text-xs font-bold hover:text-primary transition-colors"
          >
            Contact Me

          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <div className="w-[1px] h-8 bg-on-surface-variant/20"></div>
        <div className="w-6 h-10 rounded-full border-2 border-on-surface-variant/25 flex justify-center pt-2">
          <div className="w-1 h-2.5 bg-primary rounded-full animate-pulse"></div>
        </div>
      </div>
    </section>
  );
}
