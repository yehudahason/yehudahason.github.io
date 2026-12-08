import { useEffect, useRef } from "react";

export default function PortfolioBackground({ dark }: { dark: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const particles = Array.from({ length: 60 }, () => ({
      x: Math.random(),
      y: Math.random(),
      radius: 0.5 + Math.random() * 1.5,
      speed: 4 + Math.random() * 12,
    }));

    let width = 1;
    let height = 1;
    let frame = 0;
    let previousTime: number | undefined;

    const draw = (time: number) => {
      const elapsed = previousTime === undefined
        ? 0
        : Math.min((time - previousTime) / 1000, 0.05);
      previousTime = time;
      context.clearRect(0, 0, width, height);
      context.fillStyle = "rgba(148, 172, 194, 0.45)";

      for (const particle of particles) {
        particle.y = (particle.y - particle.speed * elapsed / height + 1) % 1;
        context.beginPath();
        context.arc(particle.x * width, particle.y * height, particle.radius, 0, 2 * Math.PI);
        context.fill();
      }

      if (!reducedMotion.matches) frame = window.requestAnimationFrame(draw);
    };

    const restart = () => {
      window.cancelAnimationFrame(frame);
      previousTime = undefined;
      width = Math.max(1, canvas.clientWidth);
      height = Math.max(1, canvas.clientHeight);
      const scale = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      context.setTransform(scale, 0, 0, scale, 0, 0);
      draw(performance.now());
    };

    window.addEventListener("resize", restart);
    reducedMotion.addEventListener("change", restart);
    restart();

    return () => {
      window.cancelAnimationFrame(frame);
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
