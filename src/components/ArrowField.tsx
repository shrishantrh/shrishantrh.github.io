import { useEffect, useRef } from "react";

/* A field of small pixel arrows, all pointing onward. Two streams of them
   light up either side of the centre and climb. Ported from a Framer
   "agent stage" shader: the AI-state inputs are dropped, the streams, hover
   glow and light/dark palettes are kept. Draws transparent where the sky
   fades out, so the page shows through above. */

const COLORS = {
  dark: ["#030a1f", "#1f52dd", "#86bdff", "#e4fbff"],
  light: ["#ffffff", "#cfe0ff", "#4f86ff", "#1440d8"],
};

const VERT = `attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`;

const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform float uDpr, uT, uHover, uLight;
uniform vec2 uMouse;
uniform vec3 uCol[4];
float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float fromBox(vec2 at){ vec2 d = min(at, uRes - at); return min(d.x, d.y) / uDpr; }
void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  float cell = 14.0 * uDpr;
  vec2 id = floor(gl_FragCoord.xy / cell), at = (id + 0.5) * cell, p = at / uRes;
  float dome = uv.y + 0.16 * pow(abs(uv.x * 2.0 - 1.0), 2.0) - 0.015 * sin(uT * 0.5);
  vec3 sky = mix(uCol[1], uCol[0], smoothstep(0.30, 0.95, dome));
  sky = mix(uLight > 0.5 ? mix(uCol[1], uCol[2], 0.55) : uCol[2], sky, smoothstep(0.05, 0.42, dome));
  if (uLight < 0.5) sky = mix(uCol[3], sky, smoothstep(-0.04, 0.22, dome));
  float a = smoothstep(1.0, 0.60, dome);
  float x = abs(p.x * 2.0 - 1.0), r = h21(id), beat = h21(id + floor(uT * 3.0 + r * 8.0));
  float path = 0.66 + 0.13 * sin(p.y * 3.6 - 0.6) + 0.035 * sin(p.y * 9.0 - uT * 0.9 + sign(p.x - 0.5));
  float wide = 0.085, s = exp(-pow((x - path) / wide, 2.0));
  float climb = 0.55 + 0.45 * sin(p.y * 15.0 - uT * 2.2 + r * 1.6);
  float lit = s * climb * (0.55 + 0.45 * beat) + 0.10 * step(0.80, beat) * exp(-pow((x - path) / 0.34, 2.0));
  vec2 m = (at * 2.0 - uRes) / min(uRes.x, uRes.y) - uMouse;
  lit += 0.7 * uHover * exp(-dot(m, m) * 14.0) * beat;
  lit = clamp(floor(lit * 5.0 + r * 0.6) / 4.0 + 0.10 * exp(-pow((x - path) / 0.40, 2.0)), 0.0, 1.0) * smoothstep(0.0, 8.0, fromBox(at));
  vec2 g = floor(fract(gl_FragCoord.xy / cell) * 9.0) - 1.0;
  float on = 0.0;
  if (g.x >= 0.0 && g.y >= 0.0 && g.x <= 6.0 && g.y <= 6.0) on = max(step(abs(g.x - g.y), 0.5), max(step(5.5, g.y) * step(1.5, g.x), step(5.5, g.x) * step(1.5, g.y)));
  vec3 ink = mix(uCol[2], uCol[3], lit);
  float k = on * lit;
  float grain = (h21(gl_FragCoord.xy + fract(uT)) - 0.5) * (3.0 / 255.0);
  gl_FragColor = vec4(mix(sky, ink, k) + grain, 1.0) * max(a, k);
}`;

const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);

const ArrowField = ({ className = "" }: { className?: string }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const host = canvas.parentElement as HTMLElement;
    const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: "low-power" });
    if (!gl) return;

    const sh = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const u = (n: string) => gl.getUniformLocation(prog, n);
    const uRes = u("uRes"), uDpr = u("uDpr"), uT = u("uT"), uHover = u("uHover"), uLight = u("uLight"), uMouse = u("uMouse");
    const uCol = [0, 1, 2, 3].map((i) => u(`uCol[${i}]`));

    const mouse = { tx: 0, ty: 0, x: 0, y: 0, over: 0, o: 0 };
    let w = 1, h = 1, dpr = 1, raf = 0, last = 0, t = 0, visible = true;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(1, Math.round(host.clientWidth * dpr));
      h = Math.max(1, Math.round(host.clientHeight * dpr));
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    };
    const ro = new ResizeObserver(resize);
    ro.observe(host);
    resize();

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (!visible || document.visibilityState === "hidden") return;
      const dt = last ? Math.min((now - last) / 1000, 0.1) : 0;
      last = now;
      if (!reduce.matches) t += dt;
      const k = 1 - Math.exp(-dt / 0.3);
      mouse.x += (mouse.tx - mouse.x) * k;
      mouse.y += (mouse.ty - mouse.y) * k;
      mouse.o += (mouse.over - mouse.o) * k;
      const light = !document.documentElement.classList.contains("dark");
      const cols = light ? COLORS.light : COLORS.dark;
      gl.uniform2f(uRes, w, h);
      gl.uniform1f(uDpr, dpr);
      gl.uniform1f(uT, t);
      gl.uniform1f(uHover, mouse.o);
      gl.uniform1f(uLight, light ? 1 : 0);
      gl.uniform2f(uMouse, mouse.x, mouse.y);
      cols.forEach((c, i) => gl.uniform3fv(uCol[i], hex(c)));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const io = new IntersectionObserver((en) => {
      visible = en.some((e) => e.isIntersecting);
      last = 0;
    });
    io.observe(host);

    const onMove = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      const mn = Math.min(r.width, r.height);
      mouse.tx = ((e.clientX - r.left) * 2 - r.width) / mn;
      mouse.ty = (r.height - (e.clientY - r.top) * 2) / mn;
      mouse.over = 1;
    };
    const onLeave = () => (mouse.over = 0);
    host.addEventListener("pointermove", onMove, { passive: true });
    host.addEventListener("pointerleave", onLeave, { passive: true });
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className={`absolute inset-0 w-full h-full ${className}`} />;
};

export default ArrowField;
