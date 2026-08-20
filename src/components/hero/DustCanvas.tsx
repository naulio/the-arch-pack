"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

/**
 * Poussière en suspension dans le jour, devant l'Arche.
 *
 * Canvas plutôt que DOM : une cinquantaine de particules animées en
 * éléments HTML feraient recalculer la mise en page soixante fois par
 * seconde. Ici, une seule surface, aucune réaction du layout.
 *
 * Trois garde-fous : rien ne tourne sous prefers-reduced-motion, rien ne
 * tourne quand l'onglet est en arrière-plan, rien ne tourne quand la
 * section est sortie de l'écran.
 */

type Mote = {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  alpha: number;
  phase: number;
};

export function DustCanvas({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let motes: Mote[] = [];
    let frame = 0;
    let running = true;
    let visible = true;

    // Sur un écran très dense, doubler la résolution suffit : au-delà on
    // paie du remplissage pour un grain que personne ne voit.
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const seed = () => {
      // Densité proportionnelle à la surface, plafonnée : un ultra-large
      // ne doit pas coûter dix fois un portable.
      const count = Math.min(70, Math.round((width * height) / 26000));
      motes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 0.4 + Math.random() * 1.35,
        vx: (Math.random() - 0.5) * 0.09,
        vy: -0.035 - Math.random() * 0.1,
        alpha: 0.1 + Math.random() * 0.3,
        phase: Math.random() * Math.PI * 2,
      }));
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
    };

    const draw = () => {
      if (!running) return;
      frame = requestAnimationFrame(draw);
      if (!visible) return;

      ctx.clearRect(0, 0, width, height);

      for (const m of motes) {
        m.x += m.vx;
        m.y += m.vy;
        m.phase += 0.008;

        // Réinjection par le bas quand la particule sort par le haut.
        if (m.y < -8) {
          m.y = height + 8;
          m.x = Math.random() * width;
        }
        if (m.x < -8) m.x = width + 8;
        if (m.x > width + 8) m.x = -8;

        // Le scintillement évite le rendu « champ figé ».
        const twinkle = 0.6 + 0.4 * Math.sin(m.phase);

        // Au centre, la poussière est dans le jour qui passe entre les
        // montants : elle s'éclaircit au lieu de s'assombrir.
        const centered = 1 - Math.min(1, Math.abs(m.x - width / 2) / (width * 0.42));
        const lift = Math.round(centered * 52);

        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${118 + lift}, ${122 + lift}, ${130 + lift}, ${m.alpha * twinkle * (0.9 - centered * 0.4)})`;
        ctx.fill();
      }
    };

    const onVisibility = () => {
      visible = document.visibilityState === "visible";
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    // Hors de l'écran, on arrête de peindre : la page d'accueil est longue.
    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting && document.visibilityState === "visible";
      },
      { threshold: 0 },
    );
    io.observe(canvas);

    document.addEventListener("visibilitychange", onVisibility);

    resize();
    frame = requestAnimationFrame(draw);

    return () => {
      running = false;
      cancelAnimationFrame(frame);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [reduced]);

  if (reduced) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className={className}
      // La toile est purement décorative : elle ne doit jamais intercepter
      // un clic ni apparaître dans l'ordre de tabulation.
      tabIndex={-1}
    />
  );
}
