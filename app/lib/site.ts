// Set NEXT_PUBLIC_SITE_URL (e.g. https://tostichatos.com) once the domain is live.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

export const site = {
  name: "Tostichatos",
  title: "Tostichatos | Los mejores elotes y tostielotes de Mazatlán",
  description:
    "El lugar donde se crean los mejores elotes de Mazatlán. Tostielotes, elotes y esquites en 19 sucursales, servicio a domicilio y contrataciones para eventos.",
  phoneEvents: "+526692121932",
  phoneDelivery: "+526692351109",
  instagram: "https://www.instagram.com/tostichatos.mzt",
  facebook: "https://www.facebook.com/TostiChatosMzt",
  hoursText: "Lunes a sábado, 4:30 – 9:30 p.m.",
};
