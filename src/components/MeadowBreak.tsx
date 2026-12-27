import { lazy, Suspense, useEffect, useRef, useState } from "react";

// The 3D meadow is heavy, so its code only loads once the section is near.
const MeadowSundown = lazy(() => import("./MeadowSundown"));

/** A full-bleed 3D meadow. Scrolling it off the page runs the day into night. */
const MeadowBreak = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([en]) => {
        if (en.isIntersecting) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: "600px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <section ref={ref} className="relative h-[85vh] min-h-[520px] w-full overflow-hidden bg-black" aria-label="Meadow scene">
      {near && (
        <Suspense fallback={null}>
          <MeadowSundown
            day={{ start: 1, scroll: "page" }}
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
          />
        </Suspense>
      )}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-background to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background to-transparent" />
      <p className="pointer-events-none absolute bottom-6 right-6 text-xs text-white/50">Move through the grass · click for a gust · click the tree</p>
    </section>
  );
};

export default MeadowBreak;
