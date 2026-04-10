import { useEffect, useRef } from "react";
import { subscribeConfetti } from "./useConfetti";

export default function ConfettiCanvas() {
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const runningRef = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
    };
    resize();
    window.addEventListener("resize", resize);

    const spawn = (amount) => {
      resize();
      const w = canvas.width;
      const h = canvas.height;

      for (let i = 0; i < amount; i++) {
        particlesRef.current.push({
          x: w / 2 + (Math.random() - 0.5) * w * 0.3,
          y: h * 0.25 + (Math.random() - 0.5) * h * 0.1,
          vx: (Math.random() - 0.5) * 10,
          vy: Math.random() * -8 - 6,
          g: 0.35 + Math.random() * 0.25,
          r: 3 + Math.random() * 4,
          a: 1,
          spin: (Math.random() - 0.5) * 0.2,
        });
      }
      runningRef.current = true;
    };

    const unsub = subscribeConfetti((amount) => spawn(amount));

    const tick = () => {
      requestAnimationFrame(tick);
      if (!runningRef.current) return;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const ps = particlesRef.current;
      for (const p of ps) {
        p.vy += p.g;
        p.x += p.vx;
        p.y += p.vy;
        p.a *= 0.994;

        ctx.save();
        ctx.globalAlpha = Math.max(0, Math.min(1, p.a));
        ctx.translate(p.x, p.y);
        ctx.rotate((p.x + p.y) * p.spin);
        ctx.fillStyle = "rgba(255,255,255,0.85)";
        ctx.fillRect(-p.r, -p.r, p.r * 2, p.r * 2);
        ctx.restore();
      }

      particlesRef.current = ps.filter(
        (p) => p.a > 0.05 && p.y < canvas.height + 80,
      );
      if (particlesRef.current.length === 0) runningRef.current = false;
    };

    tick();

    return () => {
      unsub();
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 80 }}
    />
  );
}
