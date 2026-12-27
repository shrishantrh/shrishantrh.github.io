import { useEffect, useState } from "react";
import MathField from "./MathField";

const isDark = () => document.documentElement.classList.contains("dark");

/** A strip of hand-written maths drifting past between sections. */
const MathBand = () => {
  const [dark, setDark] = useState(isDark);
  useEffect(() => {
    setDark(isDark()); // the theme class may land after the first render
    const obs = new MutationObserver(() => setDark(isDark()));
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => obs.disconnect();
  }, []);
  return (
    <div
      className="relative h-56 md:h-72 w-full overflow-hidden"
      aria-hidden="true"
      style={{
        maskImage: "linear-gradient(180deg, transparent, black 25%, black 75%, transparent)",
        WebkitMaskImage: "linear-gradient(180deg, transparent, black 25%, black 75%, transparent)",
      }}
    >
      <MathField
        ink={dark ? "#ffffff" : "#000000"}
        scale={120}
        rewrites={8}
        stroke={3}
        advanced={{ inkOpacity: dark ? 28 : 22, flashColor: dark ? "#ffffff" : "#1400F6", hoverRadius: 12 }}
      />
    </div>
  );
};

export default MathBand;
