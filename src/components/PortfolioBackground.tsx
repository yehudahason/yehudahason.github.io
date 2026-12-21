import { useEffect, useRef } from "react";

export default function PortfolioBackground({ dark }: { dark: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const colors = ["#90ceef", "#61bde2", "#909ce3"];
    const particles = Array.from({ length: 90 }, () => ({
      x: Math.random(),
      y: Math.random(),
      radius: 0.5 + Math.random() * 1.5,
      vx: (Math.random() - 0.5) * 22,
      vy: (Math.random() - 0.5) * 22,
      color: colors[Math.floor(Math.random() * colors.length)],
    }));

    let width = 1;
    let height = 1;
    let count = 0;
    let pointer: { x: number; y: number } | undefined;
    const trackPointer = (event: MouseEvent) => {
      pointer = { x: event.clientX, y: event.clientY };
    };
    const clearPointer = () => { pointer = undefined; };
    let frame = 0;
    let previousTime: number | undefined;

    const draw = (time: number) => {
      const elapsed = previousTime === undefined
        ? 0
        : Math.min((time - previousTime) / 1000, 0.05);
      previousTime = time;
      context.clearRect(0, 0, width, height);
      for (let i = 0; i < count; i++) {
        const p = particles[i];
        let dx = p.vx;
        let dy = p.vy;
        if (pointer) {
          const x = p.x * width - pointer.x;
          const y = p.y * height - pointer.y;
          const distance = Math.hypot(x, y);
          if (distance > 0 && distance < 155) {
            const push = 72 * (1 - distance / 155) / distance;
            dx += x * push;
            dy += y * push;
          }
        }
        p.x += dx * elapsed / width;
        p.y += dy * elapsed / height;
        if (p.x < 0 || p.x > 1) p.vx = p.x < 0 ? Math.abs(p.vx) : -Math.abs(p.vx);
        if (p.y < 0 || p.y > 1) p.vy = p.y < 0 ? Math.abs(p.vy) : -Math.abs(p.vy);
        p.x = Math.max(0, Math.min(1, p.x));
        p.y = Math.max(0, Math.min(1, p.y));
        const x = p.x * width;
        const y = p.y * height;
        context.fillStyle = p.color;
        context.globalAlpha = 0.65;
        context.beginPath();
        context.arc(x, y, p.radius, 0, Math.PI * 2);
        context.fill();

        context.strokeStyle = p.color;
        context.lineWidth = 0.8;
        for (let j = 0; j < i; j++) {
          const other = particles[j];
          const endX = other.x * width;
          const endY = other.y * height;
          const distance = Math.hypot(x - endX, y - endY);
          if (distance >= 135) continue;
          context.globalAlpha = 0.24 * (1 - distance / 135);
          context.beginPath();
          context.moveTo(x, y);
          context.lineTo(endX, endY);
          context.stroke();
        }
      }

      if (!reducedMotion.matches) frame = window.requestAnimationFrame(draw);
    };

    const restart = () => {
      window.cancelAnimationFrame(frame);
      previousTime = undefined;
      width = Math.max(1, canvas.clientWidth);
      height = Math.max(1, canvas.clientHeight);
      count = Math.max(28, Math.min(particles.length, Math.round(width / 19)));
      const scale = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      context.setTransform(scale, 0, 0, scale, 0, 0);
      draw(performance.now());
    };

    window.addEventListener("mousemove", trackPointer);
    document.documentElement.addEventListener("mouseleave", clearPointer);
    window.addEventListener("resize", restart);
    reducedMotion.addEventListener("change", restart);
    restart();

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("mousemove", trackPointer);
      document.documentElement.removeEventListener("mouseleave", clearPointer);
      window.removeEventListener("resize", restart);
      reducedMotion.removeEventListener("change", restart);
    };
  }, [dark]);

  return (
    <div className="portfolio-background" aria-hidden="true">
      {dark ? <canvas ref={canvasRef} /> : <div className="portfolio-sun" />}
    </div>
  );
}
