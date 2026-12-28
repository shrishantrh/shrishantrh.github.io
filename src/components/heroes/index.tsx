import HeroMeadow from "./HeroMeadow";
import HeroVale from "./HeroVale";
import HeroHelix from "./HeroHelix";

// The site has several faces and shows a different one on each load.
// Add ?v=meadow|vale|helix to the URL to pick one.
const VARIANTS = { meadow: HeroMeadow, vale: HeroVale, helix: HeroHelix } as const;
export type Variant = keyof typeof VARIANTS;
const names = Object.keys(VARIANTS) as Variant[];

const pickVariant = (): Variant => {
  const asked = new URLSearchParams(window.location.search).get("v") as Variant | null;
  const v = asked && asked in VARIANTS ? asked : names[Math.floor(Math.random() * names.length)];
  // The 3D meadow is a night scene only: it locks the site to the dark theme.
  if (v === "meadow") {
    document.documentElement.dataset.lockTheme = "dark";
    document.documentElement.classList.add("dark");
  } else delete document.documentElement.dataset.lockTheme;
  return v;
};

// Decided once per page load, before anything renders, so the theme
// toggle can see whether this face locks the theme.
export const variant: Variant = pickVariant();
export const themeLocked = variant === "meadow";

const Hero = () => {
  const Picked = VARIANTS[variant];
  return <Picked />;
};

export default Hero;
