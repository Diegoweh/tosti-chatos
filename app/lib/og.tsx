import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const ogSize = { width: 1200, height: 630 };
export const ogAlt = "Tostichatos: los mejores elotes de Mazatlán";

const toDataUri = (buf: Buffer, type: string) => `data:${type};base64,${buf.toString("base64")}`;

const photo = readFile(join(process.cwd(), "public/images/animated/tosti-animated-end.jpg")).then((b) =>
  toDataUri(b, "image/jpeg")
);
const logo = readFile(join(process.cwd(), "public/images/tosti-logo.png")).then((b) => toDataUri(b, "image/png"));

export async function renderOgImage() {
  const [photoSrc, logoSrc] = await Promise.all([photo, logo]);

  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: "#faf8f4" }}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: 700,
            padding: "64px 72px",
            color: "#1c1917",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={logoSrc} width={72} height={72} alt="" />
            <span style={{ fontSize: 30, letterSpacing: -0.5 }}>Tostichatos</span>
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14, color: "#6b645c", fontSize: 20, letterSpacing: 3 }}>
              <div style={{ width: 32, height: 2, background: "#f2b300" }} />
              MAZATLÁN, SINALOA
            </div>
            <div style={{ display: "flex", marginTop: 24, fontSize: 76, lineHeight: 1.04, letterSpacing: -2.5 }}>
              Los mejores elotes de Mazatlán.
            </div>
          </div>

          <div style={{ display: "flex", fontSize: 24, color: "#6b645c" }}>
            19 sucursales · Eventos · Lunes a sábado
          </div>
        </div>

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={photoSrc} width={500} height={630} alt="" style={{ objectFit: "cover" }} />
      </div>
    ),
    ogSize
  );
}
