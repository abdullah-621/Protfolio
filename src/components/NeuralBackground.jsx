import { useEffect, useRef } from 'react';

export default function NeuralBackground({ theme }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationFrameId = null;
    let width = 0;
    let height = 0;
    let nodes = [];

    const setup = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = width < 720 ? 22 : 42;
      nodes = Array.from({ length: count }, (_, idx) => {
        const seed = idx + 1;
        const fracX = (seed * 0.61803398875) % 1;
        const fracY = (seed * 0.38196601125 + 0.17) % 1;
        return {
          x: fracX * width,
          y: fracY * height,
          vx: (((seed % 5) - 2) * 0.14) || 0.12,
          vy: (((seed % 7) - 3) * 0.12) || -0.1,
          radius: (seed % 3) + 1.4,
          accent: seed % 3 === 0
        };
      });
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const isDark = theme !== 'light';
      const violetLine = isDark ? '139, 92, 246' : '124, 58, 237';
      const cyanDot = isDark ? '34, 211, 238' : '8, 145, 178';
      const violetDot = isDark ? '167, 139, 250' : '109, 40, 217';
      const maxDist = 152;

      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i];
        if (!prefersReducedMotion) {
          a.x += a.vx;
          a.y += a.vy;
          if (a.x <= 0 || a.x >= width) a.vx *= -1;
          if (a.y <= 0 || a.y >= height) a.vy *= -1;
        }

        for (let j = i + 1; j < nodes.length; j += 1) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * (isDark ? 0.24 : 0.18);
            ctx.strokeStyle = `rgba(${violetLine}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      for (const node of nodes) {
        ctx.fillStyle = node.accent
          ? `rgba(${cyanDot}, ${isDark ? 0.72 : 0.65})`
          : `rgba(${violetDot}, ${isDark ? 0.65 : 0.55})`;
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        animationFrameId = window.requestAnimationFrame(draw);
      }
    };

    setup();
    draw();

    const handleResize = () => {
      setup();
      if (prefersReducedMotion) draw();
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationFrameId) window.cancelAnimationFrame(animationFrameId);
    };
  }, [theme]);

  return <canvas ref={canvasRef} className="hero-canvas" aria-hidden="true" data-testid="neural-canvas" />;
}
