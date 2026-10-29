"use client";

import { useEffect, useRef, useState } from "react";

type ScrollSequenceProps = {
  count: number;
  basePath: string;
  ext?: string;
};

const captions = [
  { at: 0, title: "Empieza con un vaso", text: "Elote fresco, recién desgranado." },
  { at: 0.22, title: "Capa por capa", text: "Mayonesa, queso y chile al gusto." },
  { at: 0.72, title: "Y explota el sabor", text: "Bañado en queso, como solo Tostichatos." },
];

const frameSrc = (basePath: string, ext: string, i: number) =>
  `${basePath}${String(i + 1).padStart(4, "0")}${ext}`;

export default function ScrollSequence({ count, basePath, ext = ".webp" }: ScrollSequenceProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const framesRef = useRef<HTMLImageElement[]>([]);
  const [progress, setProgress] = useState(0);
  const [loaded, setLoaded] = useState(0);

  // Preload every frame once
  useEffect(() => {
    framesRef.current = Array.from({ length: count }, (_, i) => {
      const img = new Image();
      img.src = frameSrc(basePath, ext, i);
      img.onload = () => setLoaded((n) => n + 1);
      return img;
    });
  }, [count, basePath, ext]);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!section || !canvas || !ctx) return;

    let raf = 0;
    let lastIndex = -1;

    const draw = (index: number) => {
      const img = framesRef.current[index];
      if (!img?.complete || !img.naturalWidth) return;
      const { width: cw, height: ch } = canvas;
      // "contain" on wide screens; on tall ones fill ~60% of the height so the cup stays centered
      const tall = cw / ch <= 1;
      const scale = tall
        ? (ch * 0.6) / img.naturalHeight
        : Math.min(cw / img.naturalWidth, ch / img.naturalHeight) * 0.75;
      const w = img.naturalWidth * scale;
      const h = img.naturalHeight * scale;
      // Frames sit on pure black; fill around them so there's no visible edge
      ctx.fillStyle = "#000";
      ctx.fillRect(0, 0, cw, ch);
      ctx.drawImage(img, (cw - w) / 2, (ch - h) / 2 - (tall ? ch * 0.08 : 0), w, h);
      lastIndex = index;
    };

    const update = () => {
      raf = 0;
      const rect = section.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      const p = Math.min(1, Math.max(0, -rect.top / total));
      setProgress(p);
      const index = Math.min(count - 1, Math.round(p * (count - 1)));
      if (index !== lastIndex) draw(index);
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = canvas.clientWidth * dpr;
      canvas.height = canvas.clientHeight * dpr;
      lastIndex = -1;
      update();
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    resize();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", resize);
    };
  }, [count, loaded]);

  const ready = loaded >= Math.min(count, 12);

  return (
    <section ref={sectionRef} className="relative h-[400vh]">
      <div className="sticky top-0 h-svh overflow-hidden">
        <canvas
          ref={canvasRef}
          className={`absolute inset-0 h-full w-full transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`}
        />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,var(--background)_95%)]" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-background/60 md:bg-gradient-to-r md:from-background/80 md:via-transparent md:to-background/80" />

        {captions.map((c, i) => {
          const next = captions[i + 1]?.at ?? 1.05;
          const visible = progress >= c.at && progress < next - 0.03;
          return (
            <div
              key={c.title}
              className={`absolute inset-x-5 bottom-16 mx-auto max-w-md text-center md:max-w-xs lg:max-w-sm transition-all duration-700 md:inset-x-auto md:bottom-auto md:top-1/2 md:-translate-y-1/2 md:text-left ${
                i % 2 === 0 ? "md:left-[4%]" : "md:right-[4%]"
              } ${visible ? "opacity-100" : "translate-y-6 opacity-0"}`}
            >
              <p className="font-display text-4xl font-black leading-tight sm:text-5xl xl:text-6xl">
                <span className="text-gradient">{c.title}</span>
              </p>
              <p className="mt-3 text-lg text-foreground/75 [text-shadow:0_2px_16px_rgba(0,0,0,0.9)]">{c.text}</p>
            </div>
          );
        })}

        <div className="absolute bottom-6 left-1/2 h-1 w-40 -translate-x-1/2 overflow-hidden rounded-full bg-white/10">
          <div className="bg-brand h-full" style={{ width: `${progress * 100}%` }} />
        </div>
      </div>
    </section>
  );
}
