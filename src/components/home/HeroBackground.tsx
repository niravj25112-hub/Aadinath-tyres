import { useEffect, useRef } from 'react';

interface Streak {
  x: number;
  y: number;
  length: number;
  speed: number;
  width: number;
  alpha: number;
  color: string;
}

interface Ember {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  color: string;
}

/**
 * 60fps HTML5 canvas backdrop simulating an automotive highway light-trail
 * commercial loop (diagonal speed streaks + glowing embers + subtle horizon glow).
 */
export default function HeroBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = 0;
    let height = 0;

    const colors = [
      'rgba(232, 22, 43,',   // brand red
      'rgba(255, 77, 94,',   // bright crimson
      'rgba(56, 189, 248,',  // cool headlight cyan
      'rgba(255, 255, 255,', // crisp white
    ];

    const streaks: Streak[] = [];
    const embers: Ember[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const makeStreak = (randomX = false): Streak => {
      const isRed = Math.random() < 0.62;
      const color = isRed
        ? colors[Math.random() < 0.7 ? 0 : 1]
        : colors[Math.random() < 0.5 ? 2 : 3];
      return {
        x: randomX ? Math.random() * (width + 300) - 150 : -250 - Math.random() * 200,
        y: Math.random() * height,
        length: 90 + Math.random() * 220,
        speed: 4.5 + Math.random() * 8.5,
        width: 1 + Math.random() * 2.2,
        alpha: 0.14 + Math.random() * 0.36,
        color,
      };
    };

    const makeEmber = (): Ember => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: 0.4 + Math.random() * 1.1,
      vy: -0.25 + (Math.random() - 0.5) * 0.4,
      radius: 1 + Math.random() * 2.2,
      alpha: 0.15 + Math.random() * 0.4,
      color: Math.random() < 0.7 ? 'rgba(232, 22, 43,' : 'rgba(255, 255, 255,',
    });

    resize();
    for (let i = 0; i < 34; i++) streaks.push(makeStreak(true));
    for (let i = 0; i < 28; i++) embers.push(makeEmber());

    window.addEventListener('resize', resize);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw diagonal highway light streaks (-8 deg tilt for motion feel)
      ctx.save();
      for (let i = 0; i < streaks.length; i++) {
        const s = streaks[i];
        s.x += s.speed;
        s.y -= s.speed * 0.08;

        if (s.x - s.length > width + 100 || s.y < -50) {
          streaks[i] = makeStreak(false);
          continue;
        }

        const x2 = s.x - s.length;
        const y2 = s.y + s.length * 0.08;

        const grad = ctx.createLinearGradient(s.x, s.y, x2, y2);
        grad.addColorStop(0, `${s.color} ${String(s.alpha)})`);
        grad.addColorStop(0.5, `${s.color} ${String(s.alpha * 0.45)})`);
        grad.addColorStop(1, `${s.color} 0)`);

        ctx.strokeStyle = grad;
        ctx.lineWidth = s.width;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }
      ctx.restore();

      // Draw drifting bokeh embers
      for (const e of embers) {
        e.x += e.vx;
        e.y += e.vy;
        if (e.x > width + 10) e.x = -10;
        if (e.y < -10) e.y = height + 10;
        if (e.y > height + 10) e.y = -10;

        ctx.fillStyle = `${e.color} ${String(e.alpha)})`;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      animId = window.requestAnimationFrame(render);
    };

    animId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Deep automotive vignette base */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 72% 48%, rgba(232, 22, 43, 0.22) 0%, rgba(26, 53, 96, 0.45) 38%, rgba(15, 31, 61, 0.98) 78%)',
        }}
      />

      {/* Perspective subtle asphalt/grid horizon */}
      <div
        className="absolute inset-x-0 bottom-0 h-56 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)',
          backgroundSize: '52px 32px',
          maskImage: 'linear-gradient(to top, black 0%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to top, black 0%, transparent 100%)',
        }}
      />

      {/* Live 60fps canvas speed streaks & embers */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
