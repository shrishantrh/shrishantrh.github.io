import { useEffect, useState } from "react";
import MarbleSprite from "./MarbleSprite";

const pageBackground = () =>
  `hsl(${getComputedStyle(document.documentElement).getPropertyValue("--background").trim()})`;

/** The sprite, sized for the hero, with its glass tinted by the current theme. */
const HeroSprite = () => {
  const [background, setBackground] = useState(pageBackground);

  useEffect(() => {
    const update = () => setBackground(pageBackground());
    update();
    // ThemeToggle switches themes by toggling a class on <html>
    const observer = new MutationObserver(update);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  return (
    <div style={{ width: "clamp(180px, 34vh, 300px)", aspectRatio: "1" }}>
      <MarbleSprite background={background} scale={120} follow="page" />
    </div>
  );
};

export default HeroSprite;
