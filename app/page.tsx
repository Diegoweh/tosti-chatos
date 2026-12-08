import Image from "next/image";
import Navbar from "./components/Navbar";
import Reveal from "./components/Reveal";
import Branches from "./components/Branches";
import EventForm from "./components/EventForm";
import ScrollSequence from "./components/ScrollSequence";
import HeroVideo from "./components/HeroVideo";
import frames from "../public/frames/tosti/manifest.json";
import { SITE_URL, site } from "./lib/site";

const WHATSAPP_EVENTS = "https://wa.me/5216692121932";
const INSTAGRAM = "https://www.instagram.com/tostichatos.mzt";
const FACEBOOK = "https://www.facebook.com/TostiChatosMzt";

const menu = [
  { src: "/images/fotos/caja-05.webp", title: "Tosti Ramen", text: "Preparado con salsas de la casa.", big: true },
  { src: "/images/tosti-2.jpeg", title: "Charola", text: "Bañada en queso amarillo, para compartir.", big: true },
  { src: "/images/tosti-6.jpg", title: "Tostielotes", text: "Elote y tostitos directo en la bolsa.", big: false },
  { src: "/images/fotos/vaso-07.webp", title: "Chelote", text: "Elote preparado en vaso, capa por capa.", big: false },
  { src: "/images/tosti-4.jpg", title: "Hecho al momento", text: "Elote fresco, recién desgranado.", big: false },
];

const socials: { href: string; label: string; icon: IconName }[] = [
  { href: INSTAGRAM, label: "Instagram", icon: "instagram" },
  { href: FACEBOOK, label: "Facebook", icon: "facebook" },
  { href: WHATSAPP_EVENTS, label: "WhatsApp", icon: "whatsapp" },
];

const eventRules = [
  "Eventos de 50 a 90 piezas duran 2 horas; de 100 piezas en adelante, 3 horas.",
  "Eventos después de las 8:00 p.m. duran 2 horas.",
  "El horario más tarde de servicio es de 9:00 a 11:00 p.m.",
  "Los domingos no laboramos en eventos.",
  "Cambios y cancelaciones con mínimo 15 días de anticipación; si no, el depósito no se reembolsa.",
];

const facts = [
  { value: "19", label: "sucursales en Mazatlán" },
  { value: "Lun – Sáb", label: "4:30 – 9:30 p.m." },
  { value: "Eventos", label: "bodas, fiestas y empresas" },
];

type IconName = "whatsapp" | "arrow" | "instagram" | "facebook";

function Icon({ name, className = "h-4 w-4" }: { name: IconName; className?: string }) {
  if (name === "instagram") {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (name === "facebook") {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden>
        <path
          fill="currentColor"
          d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.87.25-1.46 1.5-1.46h1.55V4.47A20 20 0 0 0 14.3 4.3c-2.24 0-3.8 1.37-3.8 3.88v2.32H8v3h2.5V21h3Z"
        />
      </svg>
    );
  }
  if (name === "whatsapp") {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden>
        <path
          fill="currentColor"
          d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm5.8 14.03c-.24.68-1.42 1.3-1.95 1.35-.5.05-.97.23-3.27-.68-2.77-1.09-4.52-3.92-4.66-4.1-.13-.18-1.11-1.48-1.11-2.83 0-1.34.7-2 .95-2.28.25-.27.54-.34.72-.34h.52c.17 0 .4-.06.62.47.24.56.8 1.94.87 2.08.07.14.12.3.02.48-.09.18-.14.3-.27.46-.14.16-.29.36-.41.48-.14.14-.28.29-.12.56.16.27.71 1.17 1.52 1.89 1.05.93 1.93 1.22 2.2 1.36.27.14.43.11.59-.07.16-.18.68-.79.86-1.06.18-.27.36-.23.61-.14.25.09 1.59.75 1.86.89.27.14.45.2.52.32.07.11.07.66-.17 1.32Z"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function Eyebrow({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`flex items-center gap-3 text-xs font-medium uppercase tracking-[0.18em] text-muted ${className}`}>
      <span aria-hidden className="h-px w-6 bg-corn-strong" />
      {children}
    </p>
  );
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  "@id": `${SITE_URL}/#restaurant`,
  name: site.name,
  description: site.description,
  url: SITE_URL,
  logo: `${SITE_URL}/images/tosti-logo.png`,
  image: `${SITE_URL}/opengraph-image`,
  telephone: site.phoneEvents,
  servesCuisine: ["Mexicana", "Antojitos", "Elotes"],
  priceRange: "$",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Mazatlán",
    addressRegion: "Sinaloa",
    addressCountry: "MX",
  },
  areaServed: { "@type": "City", name: "Mazatlán" },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "16:30",
      closes: "21:30",
    },
  ],
  contactPoint: [
    { "@type": "ContactPoint", telephone: site.phoneEvents, contactType: "reservations", areaServed: "MX", availableLanguage: "es" },  ],
  sameAs: [site.instagram, site.facebook],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Navbar />

      <main className="overflow-x-clip">
        {/* HERO */}
        <section id="inicio" className="pb-20 md:pb-28">
          <div className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-ink text-white">
            <HeroVideo />
            {/* Scrim: keeps the copy legible over any frame of the montage */}
            <div
              aria-hidden
              className="absolute inset-0 bg-linear-to-t from-black/85 via-black/45 to-black/25 md:bg-linear-to-r md:from-black/80 md:via-black/45 md:to-black/10"
            />

            <div className="relative mx-auto w-full max-w-6xl px-5 pt-28 pb-16 md:pt-36 md:pb-24">
              <div className="max-w-2xl">
                <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.18em] text-white/75">
                  <span aria-hidden className="h-px w-6 bg-corn" />
                  Mazatlán, Sinaloa
                </p>
                <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl xl:text-7xl">
                  Los mejores elotes de Mazatlán.
                </h1>
                <p className="mt-6 max-w-md text-lg leading-relaxed text-white/80">
                  Tostielotes, elotes y esquites preparados al momento con elote fresco, queso y
                  salsas de la casa.
                </p>

                <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
                  <a
                    href="#eventos"
                    className="inline-flex items-center gap-2.5 rounded-md bg-corn px-6 py-3.5 font-medium text-ink transition-colors hover:bg-corn-strong"
                  >
                    Cotiza tu evento
                  </a>
                  <a
                    href="#sucursales"
                    className="group inline-flex items-center gap-2 font-medium text-white"
                  >
                    Ver sucursales
                    <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="mx-auto mt-16 max-w-6xl px-5 md:mt-20">
            <dl className="grid grid-cols-1 border-y border-line sm:grid-cols-3">
              {facts.map((f, i) => (
                <div
                  key={f.label}
                  className={`py-6 sm:px-8 ${i > 0 ? "border-t border-line sm:border-t-0 sm:border-l" : "sm:pl-0"}`}
                >
                  <dt className="font-display text-2xl font-semibold tracking-tight">{f.value}</dt>
                  <dd className="mt-1 text-sm text-muted">{f.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* SCROLL SEQUENCE */}
        <ScrollSequence count={frames.count} basePath={frames.path} ext={frames.ext} />

        {/* MENÚ */}
        <section id="menu" className="py-24 md:py-32">
          <div className="mx-auto max-w-6xl px-5">
            <Reveal className="mb-14 grid gap-6 md:grid-cols-2 md:items-end">
              <div>
                <Eyebrow>Menú</Eyebrow>
                <h2 className="mt-5 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
                  Preparados a tu manera
                </h2>
              </div>
              <p className="max-w-md text-muted md:justify-self-end">
                Granos dorados, queso derretido, salsas de la casa y ese toque picosito que ya
                conoces. Cada uno se arma al momento.
              </p>
            </Reveal>

            <div className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-6">
              {menu.map((m, i) => (
                <Reveal
                  key={m.src}
                  delay={i * 60}
                  className={m.big ? "col-span-2 md:col-span-3" : "col-span-1 last:col-span-2 md:col-span-2 md:last:col-span-2"}
                >
                  <figure>
                    <div className={`relative overflow-hidden rounded-lg bg-surface ${m.big ? "aspect-[4/3]" : "aspect-square"}`}>
                      <Image
                        src={m.src}
                        alt={m.title}
                        fill
                        sizes={m.big ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 33vw, 50vw"}
                        className="object-cover"
                      />
                    </div>
                    <figcaption className="mt-4">
                      <p className="font-display text-lg font-semibold">{m.title}</p>
                      <p className="mt-1 text-sm text-muted">{m.text}</p>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* NOSOTROS */}
        <section className="border-t border-line py-24 md:py-32">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-2 lg:gap-20">
            <Reveal>
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-surface">
                <Image
                  src="/images/tosti-clientes-2.jpeg"
                  alt="Clientes disfrutando en un puesto de Tostichatos de noche"
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
            </Reveal>

            <Reveal delay={100}>
              <Eyebrow>Nosotros</Eyebrow>
              <h2 className="mt-5 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
                Un clásico mazatleco
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-muted">
                De día o de noche, en el malecón o en tu colonia, siempre hay un Tostichatos cerca.
                Familias, amigos y turistas se juntan por el mismo motivo: el sabor de siempre,
                hecho con cariño.
              </p>
              <a
                href={INSTAGRAM}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-8 inline-flex items-center gap-2 font-medium"
              >
                Síguenos en Instagram
                <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
            </Reveal>
          </div>
        </section>

        {/* SUCURSALES */}
        <section id="sucursales" className="border-t border-line py-24 md:py-32">
          <div className="mx-auto max-w-6xl px-5">
            <Reveal className="mb-12 grid gap-6 md:grid-cols-2 md:items-end">
              <div>
                <Eyebrow>Sucursales</Eyebrow>
                <h2 className="mt-5 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
                  Siempre hay uno cerca
                </h2>
              </div>
              <p className="max-w-md text-muted md:justify-self-end">
                19 sucursales en Mazatlán. Abiertos {site.hoursText.toLowerCase()}
              </p>
            </Reveal>
            <Reveal delay={100}>
              <Branches />
            </Reveal>
          </div>
        </section>

        {/* EVENTOS */}
        <section id="eventos" className="border-t border-line py-24 md:py-32">
          <div className="mx-auto grid max-w-6xl gap-14 px-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
            <Reveal>
              <Eyebrow>Eventos</Eyebrow>
              <h2 className="mt-5 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
                Llevamos el carrito a tu evento
              </h2>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
                Bodas, cumpleaños, fiestas de empresa o reuniones. Llena el formulario y te
                respondemos por WhatsApp para agendar.
              </p>

              <div className="mt-10 border-t border-line pt-8">
                <p className="text-sm font-medium">Antes de agendar</p>
                <ul className="mt-4 space-y-2.5 text-sm text-muted">
                  {eventRules.map((rule) => (
                    <li key={rule} className="flex gap-3">
                      <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted" />
                      {rule}
                    </li>
                  ))}
                </ul>
              </div>

              <p className="mt-8 text-sm text-muted">
                ¿Prefieres llamar?{" "}
                <a href="tel:+526692121932" className="font-medium text-foreground underline decoration-line underline-offset-4 hover:decoration-foreground">
                  669 212 1932
                </a>
              </p>
            </Reveal>

            <Reveal delay={100}>
              <div className="rounded-lg border border-line bg-white/60 p-6 sm:p-8">
                <EventForm />
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer id="contacto" className="bg-ink text-white">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-[1.4fr_1fr_1fr_1fr] md:py-20">
          <div>
            <div className="flex items-center gap-2.5">
              <Image src="/images/tosti-logo.png" alt="" width={44} height={44} className="h-17 w-17" />
              <span className="font-display text-lg font-semibold">Tostichatos</span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">
              El lugar donde se crean los mejores elotes de Mazatlán.
            </p>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-white/40">Horario</p>
            <p className="mt-4 text-sm text-white/80">Lunes a sábado</p>
            <p className="text-sm text-white/80">4:30 – 9:30 p.m.</p>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-white/40">Contacto</p>
            <ul className="mt-4 space-y-2 text-sm text-white/80">
              <li>
                Eventos{" "}
                <a href="tel:+526692121932" className="text-white hover:text-corn">669 212 1932</a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-white/40">Síguenos</p>
            <ul className="mt-4 flex gap-3">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    title={s.label}
                    className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-corn hover:bg-corn hover:text-ink"
                  >
                    <Icon name={s.icon} className="h-4.5 w-4.5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10">
          <p className="mx-auto max-w-6xl px-5 py-6 text-xs text-white/40">
            © Tostichatos Mazatlán
          </p>
        </div>
      </footer>

      {/* Floating WhatsApp */}
      <a
        href={WHATSAPP_EVENTS}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contactar por WhatsApp"
        className="fixed bottom-5 right-5 z-40 grid h-12 w-12 place-items-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105"
      >
        <Icon name="whatsapp" className="h-6 w-6" />
      </a>
    </>
  );
}
