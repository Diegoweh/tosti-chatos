"use client";

import Image from "next/image";
import { useState } from "react";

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
    `https://www.google.com/maps?q=${encodeURIComponent(`Tostichatos ${branch.name} Mazatlán`)}&output=embed`
  );
}

function directionsFor(branch: Branch) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `Tostichatos ${branch.name} Mazatlán`
  )}`;
}

export default function Branches() {
  const [active, setActive] = useState(0);
  const pending = TOTAL_BRANCHES - branches.length;
  const current = branches[active];

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      {/* List */}
      <div className="min-w-0">
        <ul className="max-h-[440px] overflow-y-auto border-t border-line">
          {branches.map((b, i) => {
            const selected = active === i;
            return (
              <li key={b.name} className="border-b border-line">
                <button
                  onClick={() => setActive(i)}
                  aria-pressed={selected}
                  className="group flex w-full items-center gap-4 py-3.5 text-left"
                >
                  <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded bg-surface">
                    {b.image && (
                      <Image
                        src={b.image}
                        alt=""
                        fill
                        sizes="48px"
                        className="object-cover"
                      />
                    )}
                  </span>
                  <span className="flex-1">
                    <span
                      className={`block font-display text-lg transition-colors ${
                        selected ? "font-semibold text-foreground" : "text-muted group-hover:text-foreground"
                      }`}
                    >
                      {b.name}
                    </span>
                  </span>
                  <span
                    aria-hidden
                    className={`h-2 w-2 rounded-full transition-colors ${selected ? "bg-corn-strong" : "bg-transparent"}`}
                  />
                </button>
              </li>
            );
          })}
        </ul>
        {pending > 0 && (
          <p className="mt-4 text-sm text-muted">
            +{pending} sucursales más en Mazatlán. Muy pronto en esta lista.
          </p>
        )}
      </div>

      {/* Map */}
      <div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-line bg-surface">
          <iframe
            key={current.name}
            src={mapFor(current)}
            title={`Mapa Tostichatos ${current.name}`}
            className="absolute inset-0 h-full w-full"
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
        <div className="mt-4 flex items-center justify-between gap-4">
          <p className="font-display text-lg font-semibold">Tostichatos {current.name}</p>
          <a
            href={directionsFor(current)}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium underline decoration-line underline-offset-4 transition-colors hover:decoration-foreground"
          >
            Cómo llegar
          </a>
        </div>
      </div>
    </div>
  );
}
