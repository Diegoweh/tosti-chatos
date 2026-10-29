"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const links = [
  { href: "#antojos", label: "Antojos" },
  { href: "#sucursales", label: "Sucursales" },
  { href: "#eventos", label: "Eventos" },
  { href: "#contacto", label: "Contacto" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open
          ? "bg-background/80 backdrop-blur-xl border-b border-white/5 py-2"
          : "py-4"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5">
        <a href="#inicio" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <Image
            src="/images/tosti-logo.png"
            alt="Tostichatos"
            width={56}
            height={56}
            className="h-16 w-16 transition-transform duration-500 hover:rotate-[-8deg] hover:scale-110"
          />
          <span className="font-display text-xl font-extrabold tracking-tight">
            Tosti<span className="text-corn">chatos</span>
          </span>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="group relative text-sm font-medium text-foreground/75 transition-colors hover:text-foreground"
              >
                {l.label}
                <span className="bg-brand absolute -bottom-1 left-0 h-0.5 w-0 rounded-full transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        <a
          href="https://wa.me/526692351109"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-brand hidden rounded-full px-5 py-2.5 text-sm font-bold text-black transition-transform duration-300 hover:scale-105 md:inline-block"
        >
          Pedir a domicilio
        </a>

        <button
          aria-label="Abrir menú"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className="relative h-10 w-10 md:hidden"
        >
          <span
            className={`absolute left-2 right-2 h-0.5 rounded bg-foreground transition-all duration-300 ${
              open ? "top-1/2 rotate-45" : "top-3"
            }`}
          />
          <span
            className={`absolute left-2 right-2 top-1/2 h-0.5 rounded bg-foreground transition-opacity duration-300 ${
              open ? "opacity-0" : ""
            }`}
          />
          <span
            className={`absolute left-2 right-2 h-0.5 rounded bg-foreground transition-all duration-300 ${
              open ? "top-1/2 -rotate-45" : "bottom-3"
            }`}
          />
        </button>
      </nav>

      <div
        className={`grid overflow-hidden transition-all duration-500 md:hidden ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <ul className="min-h-0 space-y-1 px-5">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block py-3 font-display text-2xl font-bold"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li className="pb-5 pt-2">
            <a
              href="https://wa.me/526692351109"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-brand block rounded-full py-3 text-center font-bold text-black"
            >
              Pedir a domicilio
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
