"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const links = [
  { href: "#menu", label: "Menú" },
  { href: "#sucursales", label: "Sucursales" },
  { href: "#eventos", label: "Eventos" },
  { href: "#contacto", label: "Contacto" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-background/95 backdrop-blur transition-colors duration-300 ${
        scrolled || open ? "border-b border-line" : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:h-20">
        <a href="#inicio" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <Image src="/images/tosti-logo.png" alt="" width={44} height={44} className="h-13 w-13 md:h-15 md:w-15" />
          <span className="font-display text-lg font-semibold tracking-tight">Tostichatos</span>
        </a>

        <ul className="hidden items-center gap-9 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="text-sm text-muted transition-colors hover:text-foreground">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#eventos"
          className="hidden rounded-md bg-ink px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-ink/85 md:inline-block"
        >
          Cotiza tu evento
        </a>

        <button
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className="relative h-10 w-10 md:hidden"
        >
          <span
            className={`absolute left-2.5 right-2.5 h-px bg-foreground transition-all duration-300 ${
              open ? "top-1/2 rotate-45" : "top-3.75"
            }`}
          />
          <span
            className={`absolute left-2.5 right-2.5 h-px bg-foreground transition-all duration-300 ${
              open ? "top-1/2 -rotate-45" : "bottom-3.75"
            }`}
          />
        </button>
      </nav>

      <div
        className={`grid overflow-hidden transition-all duration-300 md:hidden ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <ul className="min-h-0 px-5">
          {links.map((l) => (
            <li key={l.href} className="border-t border-line">
              <a href={l.href} onClick={() => setOpen(false)} className="block py-4 text-lg">
                {l.label}
              </a>
            </li>
          ))}
          <li className="border-t border-line pb-6 pt-4">
            <a
              href="#eventos"
              onClick={() => setOpen(false)}
              className="block rounded-md bg-ink py-3 text-center font-medium text-white"
            >
              Cotiza tu evento
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
