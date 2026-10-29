import Image from "next/image";
import Navbar from "./components/Navbar";
import Reveal from "./components/Reveal";
import Branches from "./components/Branches";
import ScrollSequence from "./components/ScrollSequence";
import frames from "../public/frames/tosti/manifest.json";
import { SITE_URL, site } from "./lib/site";

const WHATSAPP_DELIVERY = "https://wa.me/526692351109";
const WHATSAPP_EVENTS = "https://wa.me/5216692121932";
const INSTAGRAM = "https://www.instagram.com/tostichatos.mzt";
const FACEBOOK = "https://www.facebook.com/TostiChatosMzt";

const marqueeWords = ["Tostielotes", "Elotes", "Esquites", "Bien preparados", "Hechos al momento", "Mazatlán"];

const antojos = [
  { src: "/images/tosti.jpeg", title: "Tostielote clásico", tag: "El favorito", span: "md:row-span-2" },
  { src: "/images/tosti-2.jpeg", title: "Bañado en queso", tag: "Cremoso", span: "" },
  { src: "/images/tosti-6.jpg", title: "Directo en la bolsa", tag: "Para llevar", span: "" },
  { src: "/images/tosti-3.jpeg", title: "Bien preparado", tag: "Con todo", span: "" },
  { src: "/images/tosti-4.jpg", title: "Hecho al momento", tag: "Fresco", span: "" },
];

const stats = [
  { value: "19", label: "Sucursales en Mazatlán" },
  { value: "100%", label: "Elote fresco" },
  { value: <CornIcon className="h-8 w-8" />, label: "Sabor que enchila" },
];

function CornIcon({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={`inline-block shrink-0 bg-current ${className}`}
      style={{
        mask: "url(/icons/corn-svgrepo-com.svg) center / contain no-repeat",
        WebkitMask: "url(/icons/corn-svgrepo-com.svg) center / contain no-repeat",
      }}
    />
  );
}

function Icon({ name, className = "h-5 w-5" }: { name: "whatsapp" | "instagram" | "facebook" | "phone" | "pin"; className?: string }) {
  const paths: Record<string, React.ReactNode> = {
    whatsapp: (
      <path fill="currentColor" stroke="none" d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm5.8 14.03c-.24.68-1.42 1.3-1.95 1.35-.5.05-.97.23-3.27-.68-2.77-1.09-4.52-3.92-4.66-4.1-.13-.18-1.11-1.48-1.11-2.83 0-1.34.7-2 .95-2.28.25-.27.54-.34.72-.34h.52c.17 0 .4-.06.62.47.24.56.8 1.94.87 2.08.07.14.12.3.02.48-.09.18-.14.3-.27.46-.14.16-.29.36-.41.48-.14.14-.28.29-.12.56.16.27.71 1.17 1.52 1.89 1.05.93 1.93 1.22 2.2 1.36.27.14.43.11.59-.07.16-.18.68-.79.86-1.06.18-.27.36-.23.61-.14.25.09 1.59.75 1.86.89.27.14.45.2.52.32.07.11.07.66-.17 1.32Z" />
    ),
    instagram: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
      </>
    ),
    facebook: <path d="M15 3h-2.5A3.5 3.5 0 0 0 9 6.5V10H6.5v3.5H9V21h3.5v-7.5H15l.5-3.5h-3V7a1 1 0 0 1 1-1H15V3Z" />,
    phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />,
    pin: (
      <>
        <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z" />
        <circle cx="12" cy="9.5" r="2.5" />
      </>
    ),
  };
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {paths[name]}
    </svg>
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
  image: `${SITE_URL}/opengraph-image.jpg`,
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
    { "@type": "ContactPoint", telephone: site.phoneEvents, contactType: "reservations", areaServed: "MX", availableLanguage: "es" },
    { "@type": "ContactPoint", telephone: site.phoneDelivery, contactType: "customer service", areaServed: "MX", availableLanguage: "es" },
  ],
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
        <section id="inicio" className="grain relative flex min-h-svh items-center pt-28 pb-16">
          <div className="pointer-events-none absolute inset-0 -z-0">
            <div className="animate-blob absolute -left-32 top-20 h-96 w-96 rounded-full bg-orange/25 blur-[120px]" />
            <div className="animate-blob absolute right-0 top-1/3 h-[28rem] w-[28rem] rounded-full bg-chili/20 blur-[140px] [animation-delay:-5s]" />
            <div className="animate-blob absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-corn/15 blur-[120px] [animation-delay:-9s]" />
          </div>

          <div className="relative mx-auto grid w-full max-w-7xl items-center gap-14 px-5 lg:grid-cols-2">
            <div>
              <h1 className="animate-rise font-display text-5xl font-black leading-[0.95] tracking-tight [animation-delay:120ms] sm:text-7xl xl:text-8xl">
                Los mejores <span className="text-gradient">elotes</span> de Mazatlán
              </h1>
              <p className="animate-rise mt-6 max-w-lg text-lg font-light text-foreground/70 [animation-delay:240ms]">
                El lugar donde se crean los tostielotes más antojables del puerto. Elote fresco,
                queso, salsas y mucho sabor, preparado al momento en nuestras 19 sucursales.
              </p>

              <div className="animate-rise mt-9 flex flex-wrap gap-4 [animation-delay:360ms]">
                <a
                  href={WHATSAPP_DELIVERY}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-brand group inline-flex items-center gap-2 rounded-full px-7 py-4 font-bold text-black shadow-[0_10px_40px_-10px_var(--orange)] transition-transform duration-300 hover:scale-105"
                >
                  <Icon name="whatsapp" />
                  Pide a domicilio
                  <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </a>
                <a
                  href="#sucursales"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 px-7 py-4 font-semibold transition-colors duration-300 hover:border-corn hover:text-corn"
                >
                  Ver sucursales
                </a>
              </div>

              <dl className="animate-rise mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-white/10 pt-8 [animation-delay:480ms]">
                {stats.map((s) => (
                  <div key={s.label}>
                    <dt className="flex h-9 items-center font-display text-3xl font-extrabold text-corn">{s.value}</dt>
                    <dd className="mt-1 text-xs leading-snug text-foreground/55">{s.label}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Collage */}
            <div className="relative mx-auto h-[460px] w-full max-w-md sm:h-[560px] lg:max-w-none">
              <div
                className="animate-float absolute left-[6%] top-[4%] w-[58%] overflow-hidden rounded-[2rem] border-4 border-white/10 shadow-2xl [--r:-6deg]"
              >
                <Image
                  src="/images/tosti.jpeg"
                  alt="Tostielote preparado con queso y salsa"
                  width={620}
                  height={716}
                  preload
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
              <div
                className="animate-float absolute bottom-[2%] right-[2%] w-[52%] overflow-hidden rounded-[2rem] border-4 border-white/10 shadow-2xl [--r:5deg] [animation-delay:-3s]"
              >
                <Image
                  src="/images/tosti-2.jpeg"
                  alt="Tostielote bañado en queso amarillo"
                  width={520}
                  height={693}
                  preload
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>

              {/* Rotating badge */}
              <div className="absolute bottom-[18%] left-0 grid h-32 w-32 place-items-center sm:h-36 sm:w-36">
                <svg viewBox="0 0 200 200" className="animate-spin-slow absolute inset-0 h-full w-full">
                  <defs>
                    <path id="circle" d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0" />
                  </defs>
                  <circle cx="100" cy="100" r="98" fill="var(--corn)" />
                  <text className="font-display" fill="#000" fontSize="19" fontWeight="800" letterSpacing="4">
                    <textPath href="#circle" textLength="495" lengthAdjust="spacing">19 SUCURSALES • MAZATLÁN • </textPath>
                  </text>
                </svg>
                <CornIcon className="relative h-12 w-12 text-black" />
              </div>

              <Image
                src="/images/tosti-logo.png"
                alt=""
                width={140}
                height={140}
                className="animate-float absolute right-[4%] top-0 h-28 w-28 drop-shadow-[0_10px_30px_rgba(247,148,29,0.5)] [--r:8deg] [animation-delay:-1.5s] sm:h-32 sm:w-32"
              />
            </div>
          </div>
        </section>

        {/* MARQUEE */}
        <div className="relative z-10 -my-4 -rotate-2 py-2">
          <div className="bg-brand flex overflow-hidden py-4">
            <div className="animate-marquee flex shrink-0 items-center gap-8 pr-8">
              {[...marqueeWords, ...marqueeWords].map((w, i) => (
                <span key={i} className="flex items-center gap-8 whitespace-nowrap font-display text-2xl font-black uppercase text-black sm:text-3xl">
                  {w} <CornIcon className="h-7 w-7" />
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* SCROLL SEQUENCE */}
        <ScrollSequence count={frames.count} basePath={frames.path} ext={frames.ext} />

        {/* ANTOJOS */}
        <section id="antojos" className="relative py-28">
          <div className="mx-auto max-w-7xl px-5">
            <Reveal className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <h2 className="max-w-xl font-display text-4xl font-black leading-tight sm:text-6xl">
                  Preparados <span className="text-gradient">a tu manera</span>
                </h2>
              </div>
              <p className="max-w-sm text-foreground/60">
                Granos dorados, queso derretido, salsas de la casa y ese toque picosito que ya
                conoces. Cada uno se arma al momento.
              </p>
            </Reveal>

            <div className="grid auto-rows-[260px] grid-cols-1 gap-4 sm:grid-cols-2 md:auto-rows-[280px] md:grid-cols-3">
              {antojos.map((a, i) => (
                <Reveal key={a.src} delay={i * 90} className={`${a.span} h-full`}>
                  <figure className="group relative h-full overflow-hidden rounded-3xl">
                    <Image
                      src={a.src}
                      alt={a.title}
                      fill
                      sizes="(min-width: 768px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent transition-opacity duration-500 group-hover:opacity-90" />
                    <figcaption className="absolute inset-x-0 bottom-0 translate-y-2 p-6 transition-transform duration-500 group-hover:translate-y-0">
                      <span className="mb-2 inline-block rounded-full bg-corn px-3 py-1 text-xs font-bold text-black">
                        {a.tag}
                      </span>
                      <p className="font-display text-2xl font-bold">{a.title}</p>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section className="relative py-20">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2">
            <Reveal className="relative">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem]">
                <Image
                  src="/images/tosti-clientes-2.jpeg"
                  alt="Clientes disfrutando en un puesto de Tostichatos de noche"
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="animate-float absolute -bottom-10 -right-2 w-40 overflow-hidden rounded-3xl border-4 border-background shadow-2xl [--r:6deg] sm:w-52">
                <Image
                  src="/images/tosti-enjoy.jpeg"
                  alt="Cliente disfrutando un tostielote"
                  width={300}
                  height={392}
                  className="aspect-[3/4] w-full object-cover"
                />
              </div>
            </Reveal>

            <Reveal delay={150}>
              <h2 className="font-display text-4xl font-black leading-tight sm:text-5xl">
                Más que un antojo, <span className="text-gradient">un clásico mazatleco</span>
              </h2>
              <p className="mt-6 text-lg font-light text-foreground/70">
                De día o de noche, en el malecón o en tu colonia, siempre hay un Tostichatos cerca.
                Familias, amigos y turistas se juntan por el mismo motivo: el sabor de siempre,
                hecho con cariño.
              </p>
              <div className="mt-8 flex items-center gap-4">
                <div className="flex -space-x-3">
                  {["/images/tosti-clientes.jpeg", "/images/tosti-5.jpeg", "/images/tosti-enjoy.jpeg"].map((src) => (
                    <Image
                      key={src}
                      src={src}
                      alt=""
                      width={48}
                      height={48}
                      className="h-12 w-12 rounded-full border-2 border-background object-cover"
                    />
                  ))}
                </div>
                <p className="text-sm text-foreground/60">
                  Síguenos en{" "}
                  <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="font-semibold text-corn hover:underline">
                    @tostichatos.mzt
                  </a>
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* SUCURSALES */}
        <section id="sucursales" className="relative py-28">
          <div className="mx-auto max-w-7xl px-5">
            <Reveal className="mb-12 text-center">
              <h2 className="font-display text-4xl font-black leading-tight sm:text-6xl">
                Siempre hay uno <span className="text-gradient">cerca de ti</span>
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-foreground/60">
                19 sucursales de Tostichatos en Mazatlán, Sinaloa. Elige una para ver su ubicación en el mapa.
              </p>
              <p className="mt-3 text-sm font-semibold text-corn">Abiertos {site.hoursText.toLowerCase()}</p>
            </Reveal>
            <Reveal delay={150}>
              <Branches />
            </Reveal>
          </div>
        </section>

        {/* EVENTOS + DOMICILIO */}
        <section id="eventos" className="relative py-20">
          <div className="mx-auto grid max-w-7xl gap-6 px-5 md:grid-cols-2">
            <Reveal className="h-full">
              <div className="bg-brand group relative h-full overflow-hidden rounded-[2rem] p-10 text-black">
                <CornIcon className="pointer-events-none absolute -right-8 -top-6 h-48 w-48 opacity-15 transition-transform duration-700 group-hover:rotate-12 group-hover:scale-110" />
                <p className="text-xs font-bold uppercase tracking-[0.2em]">Contrataciones</p>
                <h3 className="mt-3 font-display text-4xl font-black leading-tight sm:text-5xl">
                  Llevamos el carrito a tu evento
                </h3>
                <p className="mt-4 max-w-sm font-medium text-black/75">
                  Bodas, cumpleaños, fiestas de empresa o reuniones. Tus invitados lo van a agradecer.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href="tel:+526692121932"
                    className="inline-flex items-center gap-2 rounded-full bg-black px-6 py-3.5 font-bold text-corn transition-transform duration-300 hover:scale-105"
                  >
                    <Icon name="phone" /> 669 212 1932
                  </a>
                  <a
                    href={WHATSAPP_EVENTS}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border-2 border-black px-6 py-3 font-bold transition-colors duration-300 hover:bg-black hover:text-corn"
                  >
                    <Icon name="whatsapp" /> WhatsApp
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal delay={150} className="h-full">
              <div className="group relative h-full overflow-hidden rounded-[2rem] border border-white/10 bg-surface p-10">
                <Image
                  src="/images/tosti-5.jpeg"
                  alt=""
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover opacity-25 transition-all duration-700 group-hover:scale-105 group-hover:opacity-35"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-surface via-surface/80 to-transparent" />
                <div className="relative">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-corn">Servicio a domicilio</p>
                  <h3 className="mt-3 font-display text-4xl font-black leading-tight sm:text-5xl">
                    Tu antojo, <br />hasta tu puerta
                  </h3>
                  <p className="mt-4 max-w-sm text-foreground/70">
                    Mándanos mensaje por WhatsApp y te lo llevamos calientito.
                  </p>
                  <a
                    href={WHATSAPP_DELIVERY}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 font-bold text-black transition-transform duration-300 hover:scale-105"
                  >
                    <Icon name="whatsapp" /> 669 235 1109
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer id="contacto" className="relative mt-16 overflow-hidden border-t border-white/10 pt-20 pb-10">
        <div className="pointer-events-none absolute -bottom-40 left-1/2 h-80 w-[50rem] -translate-x-1/2 rounded-full bg-orange/15 blur-[120px]" />
        <div className="relative mx-auto max-w-7xl px-5">
          <Reveal className="flex flex-col items-center text-center">
            <Image src="/images/tosti-logo.png" alt="Tostichatos" width={120} height={120} className="h-28 w-28" />
            <p className="mt-6 max-w-3xl font-display text-4xl font-black leading-tight sm:text-6xl">
              ¿Se te antojó? <span className="text-gradient">Ven por el tuyo.</span>
            </p>
            <div className="mt-10 flex gap-4">
              {[
                { href: INSTAGRAM, icon: "instagram" as const, label: "Instagram" },
                { href: FACEBOOK, icon: "facebook" as const, label: "Facebook" },
                { href: WHATSAPP_EVENTS, icon: "whatsapp" as const, label: "WhatsApp" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="grid h-14 w-14 place-items-center rounded-full border border-white/15 transition-all duration-300 hover:-translate-y-1 hover:border-corn hover:bg-corn hover:text-black"
                >
                  <Icon name={s.icon} className="h-6 w-6" />
                </a>
              ))}
            </div>
          </Reveal>

          <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-sm text-foreground/50 sm:flex-row">
            <p className="flex items-center gap-1.5">© Tostichatos Mazatlán. Hecho con <CornIcon className="h-4 w-4 text-corn" /></p>
            <p>{site.hoursText} · Eventos: 669 212 1932 · Domicilio: 669 235 1109</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp */}
      <a
        href={WHATSAPP_DELIVERY}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Pedir por WhatsApp"
        className="animate-pulse-ring fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-black shadow-xl transition-transform duration-300 hover:scale-110"
      >
        <Icon name="whatsapp" className="h-7 w-7" />
      </a>
    </>
  );
}
