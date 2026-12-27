import uiuc from "@/assets/logos/uiuc.png";
import argonne from "@/assets/logos/argonne.png";
import uic from "@/assets/logos/uic-robotics.png";
import jeev from "@/assets/logos/jeev.png";
import jvala from "@/assets/logos/jvala.png";
import founders from "@/assets/logos/founders.png";
import nobe from "@/assets/logos/nobe.png";

const logos = [
  { src: uiuc, name: "UIUC" },
  { src: jvala, name: "Jvala" },
  { src: argonne, name: "Argonne National Laboratory" },
  { src: uic, name: "UIC Robotics and Motion Lab" },
  { src: jeev, name: "Jeev Lifeworks" },
  { src: founders, name: "Founders @ Illinois" },
  { src: nobe, name: "NOBE" },
];

/** A slow, endless strip of the places behind the work. Pauses on hover. */
const Marquee = () => {
  const row = [...logos, ...logos];
  return (
    <div className="container-narrow pt-6 pb-2">
      <p className="text-xs text-muted-foreground text-center mb-6">Built with</p>
      <div
        className="group relative overflow-hidden"
        style={{ maskImage: "linear-gradient(90deg, transparent, black 15%, black 85%, transparent)", WebkitMaskImage: "linear-gradient(90deg, transparent, black 15%, black 85%, transparent)" }}
      >
        <div className="flex w-max gap-14 animate-marquee group-hover:[animation-play-state:paused]">
          {row.map((l, i) => (
            <div key={i} className="flex items-center gap-3 shrink-0 opacity-50 transition-opacity duration-300 hover:opacity-100">
              <img src={l.src} alt="" className="h-7 w-auto object-contain grayscale dark:invert dark:brightness-125" />
              <span className="text-sm text-foreground whitespace-nowrap">{l.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Marquee;
