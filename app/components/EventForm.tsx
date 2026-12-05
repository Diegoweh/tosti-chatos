"use client";

import { useState, type FormEvent } from "react";

const WHATSAPP_EVENTS_NUMBER = "5216692121932";
const LATEST_START = "21:00";

const fieldClass =
  "mt-2 block w-full rounded-md border border-line bg-white px-3.5 py-2.5 text-[15px] text-foreground placeholder:text-muted/60 transition-colors focus:border-foreground focus:outline-none";
const labelClass = "block text-sm font-medium";

function formatDate(value: string) {
  const [y, m, d] = value.split("-").map(Number);
  return new Intl.DateTimeFormat("es-MX", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(y, m - 1, d));
}

function formatTime(value: string) {
  const [h, min] = value.split(":").map(Number);
  const suffix = h >= 12 ? "p.m." : "a.m.";
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return `${hour12}:${String(min).padStart(2, "0")} ${suffix}`;
}

function validate(date: string, time: string): string | null {
  const [y, m, d] = date.split("-").map(Number);
  const day = new Date(y, m - 1, d);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  if (day < today) return "La fecha del evento ya pasó. Elige una fecha futura.";
  if (day.getDay() === 0) return "Los domingos no laboramos en eventos. Elige otro día.";
  if (time > LATEST_START) return "El horario más tarde para iniciar el servicio es 9:00 p.m.";
  return null;
}

export default function EventForm() {
  const [error, setError] = useState<string | null>(null);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();

    const date = get("fecha");
    const time = get("hora");
    const problem = validate(date, time);
    if (problem) {
      setError(problem);
      return;
    }
    setError(null);

    const message = [
      "Hola, quiero cotizar un evento con Tostichatos:",
      "",
      `* FECHA DE SU EVENTO: ${formatDate(date)}`,
      `* MOTIVO DE SU EVENTO: ${get("motivo")}`,
      `* HORA DE INICIO DEL SERVICIO: ${formatTime(time)}`,
      `* LUGAR DEL EVENTO: ${get("lugar")}`,
      `* PAQUETE ELEGIDO: ${get("paquete") || "Por definir"}`,
      `* NOMBRE DE QUIEN SOLICITA EL SERVICIO: ${get("nombre")}`,
      `* CONTACTO DE REFERENCIA: ${get("referencia")}`,
    ].join("\n");

    window.open(
      `https://wa.me/${WHATSAPP_EVENTS_NUMBER}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
      <div>
        <label htmlFor="ev-fecha" className={labelClass}>Fecha del evento</label>
        <input id="ev-fecha" name="fecha" type="date" required className={fieldClass} />
      </div>
      <div>
        <label htmlFor="ev-hora" className={labelClass}>Hora de inicio del servicio</label>
        <input id="ev-hora" name="hora" type="time" max={LATEST_START} required className={fieldClass} />
      </div>

      <div>
        <label htmlFor="ev-motivo" className={labelClass}>Motivo del evento</label>
        <input id="ev-motivo" name="motivo" type="text" required placeholder="Boda, cumpleaños, empresa…" className={fieldClass} />
      </div>
      <div>
        <label htmlFor="ev-paquete" className={labelClass}>
          Paquete elegido <span className="font-normal text-muted">(opcional)</span>
        </label>
        <input id="ev-paquete" name="paquete" type="text" placeholder="Ej. 100 piezas" className={fieldClass} />
      </div>

      <div className="sm:col-span-2">
        <label htmlFor="ev-lugar" className={labelClass}>Lugar del evento</label>
        <input id="ev-lugar" name="lugar" type="text" required placeholder="Dirección o nombre del salón" className={fieldClass} />
      </div>

      <div>
        <label htmlFor="ev-nombre" className={labelClass}>Nombre de quien solicita</label>
        <input id="ev-nombre" name="nombre" type="text" required autoComplete="name" className={fieldClass} />
      </div>
      <div>
        <label htmlFor="ev-referencia" className={labelClass}>Contacto de referencia</label>
        <input
          id="ev-referencia"
          name="referencia"
          type="text"
          required
          placeholder="Nombre y teléfono"
          aria-describedby="ev-referencia-help"
          className={fieldClass}
        />
        <p id="ev-referencia-help" className="mt-1.5 text-xs text-muted">
          Por si no logramos contactarte a ti.
        </p>
      </div>

      <div className="sm:col-span-2">
        {error && (
          <p role="alert" className="mb-4 rounded-md border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-800">
            {error}
          </p>
        )}
        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2.5 rounded-md bg-corn px-6 py-3.5 font-medium text-ink transition-colors hover:bg-corn-strong sm:w-auto"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden>
            <path
              fill="currentColor"
              d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm5.8 14.03c-.24.68-1.42 1.3-1.95 1.35-.5.05-.97.23-3.27-.68-2.77-1.09-4.52-3.92-4.66-4.1-.13-.18-1.11-1.48-1.11-2.83 0-1.34.7-2 .95-2.28.25-.27.54-.34.72-.34h.52c.17 0 .4-.06.62.47.24.56.8 1.94.87 2.08.07.14.12.3.02.48-.09.18-.14.3-.27.46-.14.16-.29.36-.41.48-.14.14-.28.29-.12.56.16.27.71 1.17 1.52 1.89 1.05.93 1.93 1.22 2.2 1.36.27.14.43.11.59-.07.16-.18.68-.79.86-1.06.18-.27.36-.23.61-.14.25.09 1.59.75 1.86.89.27.14.45.2.52.32.07.11.07.66-.17 1.32Z"
            />
          </svg>
          Enviar por WhatsApp
        </button>
        <p className="mt-3 text-xs text-muted">
          Se abrirá WhatsApp con tu información lista para enviar.
        </p>
      </div>
    </form>
  );
}
