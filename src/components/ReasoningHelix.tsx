import { useEffect, useRef } from "react";

type Props = { size?: number; dots?: number; cycle?: number; className?: string };

/** A pulse running up a turning helix of beads. Transparent; takes the CSS text colour. */
export function ReasoningHelix({ size = 96, dots = 16, cycle = 3.2, className }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (ref.current) return animateHelix(ref.current, size, dots, cycle);
  }, [size, dots, cycle]);
  return <canvas aria-hidden="true" ref={ref} className={className} style={{ width: size, height: size, display: "block" }} />;
}

export default ReasoningHelix;

function animateHelix(canvas: HTMLCanvasElement, size: number, dots: number, cycle: number) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const count = Math.max(2, Math.round(dots));
  const duration = Math.max(0.1, cycle);
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const tau = 2 * Math.PI;
  const tilt = Math.PI / 6;
  const c = Math.cos(tilt), s = Math.sin(tilt);
  const start = performance.now();
  let frame = 0;

  function draw(now: number) {
    if (!ctx) return;
    const pixels = Math.round(size * Math.max(2, window.devicePixelRatio));
    if (canvas.width !== pixels || canvas.height !== pixels) {
      canvas.width = canvas.height = pixels;
    }
    ctx.setTransform(pixels / 96, 0, 0, pixels / 96, pixels / 2, pixels / 2);
    ctx.clearRect(-48, -48, 96, 96);
    ctx.fillStyle = getComputedStyle(canvas).color;

    const t = motion.matches ? duration * 0.48 : (now - start) / 1000;
    // Ease through the ends without stopping at the loop boundary.
    const phase = (t / duration) % 1;
    const head = 1.12 * (phase - 0.022 * Math.sin(tau * phase)) - 0.06;
    const spin = (tau * t) / ((duration * 8) / 3);
    const twist = spin + 0.045 * Math.sin(tau * phase);
    const points: number[][] = [];
    for (let i = 0; i < count; i++) {
      const u = i / (count - 1);
      const axis = (u - 0.5) * 78;
      const angle = tau * 1.55 * u - twist + 0.5;
      const lateral = 13.4 * Math.sin(angle);
      const depth = Math.cos(angle);
      const lag = ((head - u + 1.68) % 1.12) - 0.56;
      const pulse = Math.exp(-Math.pow(lag / (lag < 0 ? 0.067 : 0.18), 2));

      for (const side of [-1, 1]) {
        const z = side * depth;
        const r = (1.98 + 0.33 * z) * (1 + 0.32 * pulse);
        // Preserve depth at peak brightness so the far strand never turns solid.
        const opacity = 0.29 + 0.155 * z;
        const peak = 0.68 + 0.17 * z;
        points.push([side * lateral, axis * (1 + 0.095 * z), z, r, opacity + (peak - opacity) * pulse]);
      }
      if (i % 2 === 0) {
        for (const f of [-0.5, 0, 0.5]) {
          points.push([f * lateral, axis * (1 + 0.095 * f * depth), f * depth, 1.14 + 0.4 * pulse, 0.145 + 0.05 * f * depth + 0.32 * pulse]);
        }
      }
    }
    // Project the rotated cylinder, painting the nearest beads last.
    points.sort((a, b) => a[2] - b[2]);
    for (const [x, y, , radius, alpha] of points) {
      ctx.globalAlpha = alpha;
      ctx.beginPath();
      ctx.arc(c * x + s * y, s * x - c * y, radius, 0, tau);
      ctx.fill();
    }
    if (!motion.matches) frame = requestAnimationFrame(draw);
  }

  function restart() {
    cancelAnimationFrame(frame);
    draw(performance.now());
  }
  motion.addEventListener("change", restart);
  restart();
  return () => {
    motion.removeEventListener("change", restart);
    cancelAnimationFrame(frame);
  };
}
