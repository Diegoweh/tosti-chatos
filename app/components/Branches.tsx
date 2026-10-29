"use client";

import Image from "next/image";
import { useRef, useState } from "react";

type Branch = {
  name: string;
  image?: string;
  mapSrc?: string;
};

// Agrega aquí las sucursales restantes (19 en total).
const branches: Branch[] = [
  {
    name: "López Mateos",
    image: "/images/tosti-sucursal-lopez-mateos.jpeg",
    mapSrc:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d58656.89238244043!2d-106.49467267832031!3d23.241057400000003!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x869f53a9be9b7d99%3A0x73c28caa9b890bb0!2sTostichatos%20L%C3%B3pez%20Mateos!5e0!3m2!1ses-419!2smx!4v1793243683254!5m2!1ses-419!2smx",
  },
  {
    name: "Carlos Canseco",
    image: "/images/tosti-sucursal-carlos-canseco.jpg",
    mapSrc:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d58656.89238244043!2d-106.49467267832031!3d23.241057400000003!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x869f530057be07a7%3A0xeacb1120b2c4c60a!2sTostichatos!5e0!3m2!1ses-419!2smx!4v1793243740544!5m2!1ses-419!2smx",
  },
  {
    name: "Villa Galaxia",
    image: "/images/tosti-sucursal-villa-galaxia.jpeg",
    mapSrc:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d29328.7679182382!2d-106.44870118916015!3d23.239593800000005!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x869f53051c7e7c61%3A0xa5f5fbf7870a46cf!2sTostichatos%20villa%20galaxia!5e0!3m2!1ses-419!2smx!4v1793244037850!5m2!1ses-419!2smx",
  },
  { name: "Pradera Dorada", image: "/images/tosti-sucursal-pradera-dorada.jpeg" },
  { name: "Valentinos", image: "/images/tosti-sucursal-valentinos.jpeg" },
];

const TOTAL_BRANCHES = 19;

function mapFor(branch: Branch) {
  return (
    branch.mapSrc ??
    `https://www.google.com/maps?q=${encodeURIComponent(
      `Tostichatos ${branch.name} Mazatlán`
    )}&output=embed`
  );
}

export default function Branches() {
  const [active, setActive] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const pending = TOTAL_BRANCHES - branches.length;

  const scrollBy = (dir: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({ left: dir * track.clientWidth * 0.8, behavior: "smooth" });
  };

  const current = branches[active];

  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-stretch">
      {/* Carousel */}
      <div className="min-w-0">
        <div className="mb-5 flex items-center justify-between">
          <p className="text-sm text-foreground/60">
            <span className="font-display text-2xl font-bold text-corn">
              {String(active + 1).padStart(2, "0")}
            </span>{" "}
            / {TOTAL_BRANCHES}
          </p>
          <div className="flex gap-2">
            {([-1, 1] as const).map((dir) => (
              <button
                key={dir}
                aria-label={dir === -1 ? "Anterior" : "Siguiente"}
                onClick={() => scrollBy(dir)}
                className="grid h-11 w-11 place-items-center rounded-full border border-white/15 transition-all duration-300 hover:border-corn hover:bg-corn hover:text-black"
              >
                <svg viewBox="0 0 24 24" className={`h-5 w-5 ${dir === -1 ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </button>
            ))}
          </div>
        </div>

        <div
          ref={trackRef}
          className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2"
        >
          {branches.map((b, i) => (
            <button
              key={b.name}
              onClick={() => setActive(i)}
              className={`group relative aspect-[3/4] w-[62%] shrink-0 snap-start overflow-hidden rounded-3xl text-left transition-all duration-500 sm:w-[42%] ${
                active === i
                  ? "ring-2 ring-corn ring-offset-4 ring-offset-background"
                  : "opacity-70 hover:opacity-100"
              }`}
            >
              {b.image && (
                <Image
                  src={b.image}
                  alt={`Sucursal Tostichatos ${b.name}`}
                  fill
                  sizes="(min-width: 1024px) 22vw, (min-width: 640px) 40vw, 62vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-corn">
                  Sucursal
                </p>
                <p className="font-display text-2xl font-bold leading-tight">{b.name}</p>
              </div>
            </button>
          ))}

          {pending > 0 && (
            <div className="relative grid aspect-[3/4] w-[62%] shrink-0 snap-start place-items-center overflow-hidden rounded-3xl border border-dashed border-corn/40 bg-surface p-6 text-center sm:w-[42%]">
              <div>
                <p className="font-display text-6xl font-black text-gradient">+{pending}</p>
                <p className="mt-2 font-display text-lg font-bold">sucursales más</p>
                <p className="mt-1 text-sm text-foreground/60">Muy pronto en esta lista</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Map */}
      <div className="relative min-h-[380px] overflow-hidden rounded-3xl border border-white/10 bg-surface">
        <iframe
          key={current.name}
          src={mapFor(current)}
          title={`Mapa Tostichatos ${current.name}`}
          className="absolute inset-0 h-full w-full grayscale-[35%] invert-[0.9] hue-rotate-180 animate-rise"
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
        <div className="pointer-events-none absolute left-4 top-4 rounded-full bg-black/70 px-4 py-2 backdrop-blur">
          <p className="font-display text-sm font-bold">
            <span className="mr-2 inline-block h-2 w-2 animate-pulse rounded-full bg-chili" />
            Tostichatos {current.name}
          </p>
        </div>
      </div>
    </div>
  );
}
