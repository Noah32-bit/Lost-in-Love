import { useEffect, useRef } from 'react';

interface MarigoldPetalsProps {
  active: boolean;
  reducedMotion: boolean;
  className?: string;
}

interface Petal {
  x: number;
  y: number;
  size: number;
  rotation: number;
  rotationSpeed: number;
  vy: number;
  vxPhase: number;
  vxSpeed: number;
  color: string;
  opacity: number;
}

const PETAL_COLORS = [
  'rgba(225, 29, 72, 0.72)',  // Bright bridal crimson
  'rgba(220, 38, 38, 0.65)',  // Vivid sindoor red
  'rgba(245, 158, 11, 0.76)', // Golden marigold
  'rgba(234, 88, 12, 0.65)',  // Warm saffron
  'rgba(251, 113, 133, 0.68)', // Bright coral rose
];

/**
 * Gentle floating marigold and rose petals for The Ending scene.
 * Respects prefers-reduced-motion by rendering a tranquil still composition.
 */
export function MarigoldPetals({ active, reducedMotion, className = '' }: MarigoldPetalsProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !active) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    let width = 0;
    let height = 0;
    const petalCount = 34;
    const petals: Petal[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth || window.innerWidth;
      height = canvas.clientHeight || window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const initPetals = () => {
      petals.length = 0;
      for (let i = 0; i < petalCount; i++) {
        petals.push({
          x: Math.random() * width,
          y: Math.random() * height,
          size: 6 + Math.random() * 8,
          rotation: Math.random() * Math.PI * 2,
          rotationSpeed: (Math.random() - 0.5) * 0.015,
          vy: 0.35 + Math.random() * 0.55,
          vxPhase: Math.random() * Math.PI * 2,
          vxSpeed: 0.012 + Math.random() * 0.012,
          color: PETAL_COLORS[i % PETAL_COLORS.length],
          opacity: 0.45 + Math.random() * 0.4,
        });
      }
    };

    resize();
    initPetals();

    const drawPetal = (p: Petal) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.globalAlpha = p.opacity;
      ctx.fillStyle = p.color;

      // Soft organic marigold petal silhouette
      ctx.beginPath();
      ctx.moveTo(0, -p.size);
      ctx.bezierCurveTo(
        p.size * 0.72,
        -p.size * 0.5,
        p.size * 0.65,
        p.size * 0.65,
        0,
        p.size * 0.9
      );
      ctx.bezierCurveTo(
        -p.size * 0.65,
        p.size * 0.65,
        -p.size * 0.72,
        -p.size * 0.5,
        0,
        -p.size
      );
      ctx.fill();
      ctx.restore();
    };

    const renderFrame = (animate: boolean) => {
      ctx.clearRect(0, 0, width, height);
      for (const p of petals) {
        drawPetal(p);
        if (animate) {
          p.vxPhase += p.vxSpeed;
          p.x += Math.sin(p.vxPhase) * 0.42;
          p.y += p.vy;
          p.rotation += p.rotationSpeed;

          if (p.y > height + 24) {
            p.y = -20;
            p.x = Math.random() * width;
          }
        }
      }
    };

    if (reducedMotion) {
      renderFrame(false);
      window.addEventListener('resize', resize);
      return () => window.removeEventListener('resize', resize);
    }

    const loop = () => {
      renderFrame(true);
      animationFrameId = window.requestAnimationFrame(loop);
    };

    animationFrameId = window.requestAnimationFrame(loop);
    window.addEventListener('resize', resize);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
    };
  }, [active, reducedMotion]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none block h-full w-full ${className}`}
    />
  );
}
