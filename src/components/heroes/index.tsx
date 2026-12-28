import { useState } from "react";
import HeroMeadow from "./HeroMeadow";
import HeroVale from "./HeroVale";
import HeroHelix from "./HeroHelix";

// The site has several faces and shows a different one on each load.
// Add ?v=meadow|vale|helix to the URL to pick one.
const VARIANTS = { meadow: HeroMeadow, vale: HeroVale, helix: HeroHelix } as const;
export type Variant = keyof typeof VARIANTS;
const names = Object.keys(VARIANTS) as Variant[];

export const pickVariant = (): Variant => {
  const asked = new URLSearchParams(window.location.search).get("v") as Variant | null;
  if (asked && asked in VARIANTS) return asked;
  return names[Math.floor(Math.random() * names.length)];
};

const Hero = () => {
  const [variant] = useState(pickVariant);
  const Picked = VARIANTS[variant];
  return <Picked />;
};

export default Hero;
