import { useEffect, useRef } from "react";

type Props = { size?: number; dots?: number; cycle?: number; className?: string };

/** A slowly turning double helix of dots. Transparent; takes the CSS text colour. */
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
    ctx.fillStyle = getComputedStyle(canvas).color || "currentColor";
    const t = motion.matches ? 0 : ((now - start) / 1000 / duration) % 1;
    const radius = 22, height = 72;
    const pts: { x: number; y: number; z: number }[] = [];
    for (let strand = 0; strand < 2; strand++) {
      for (let i = 0; i < count; i++) {
        const u = i / (count - 1);
        const a = u * tau * 1.5 + t * tau + strand * Math.PI;
        const x = Math.cos(a) * radius, z = Math.sin(a) * radius, y0 = (u - 0.5) * height;
        // Tilt the axis towards the viewer.
        pts.push({ x, y: y0 * c - z * s, z: y0 * s + z * c });
      }
    }
    pts.sort((p, q) => p.z - q.z);
    for (const p of pts) {
      const d = (p.z + radius) / (2 * radius);
      ctx.globalAlpha = 0.25 + 0.75 * d;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 1.6 + 1.9 * d, 0, tau);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    if (!motion.matches) frame = requestAnimationFrame(draw);
  }
  frame = requestAnimationFrame(draw);
  const onMotion = () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(draw);
  };
  motion.addEventListener("change", onMotion);
  return () => {
    cancelAnimationFrame(frame);
    motion.removeEventListener("change", onMotion);
  };
}
