// Extracts frames from a video into WebP files for the scroll animation.
// Usage: node scripts/extract-frames.mjs <video.mp4> [fps=24] [width=900]
import { execFileSync } from "node:child_process";
import { mkdtempSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import sharp from "sharp";

const [video, fps = "24", width = "900"] = process.argv.slice(2);
if (!video) {
  console.error("Usage: node scripts/extract-frames.mjs <video.mp4> [fps] [width]");
  process.exit(1);
}

const outDir = path.join(process.cwd(), "public/frames/tosti");
const tmp = mkdtempSync(path.join(tmpdir(), "frames-"));

// ffmpeg here has no WebP encoder, so dump PNGs and let sharp do the WebP step.
execFileSync(
  "ffmpeg",
  ["-hide_banner", "-loglevel", "error", "-i", video, "-vf", `fps=${fps},scale=${width}:-2`, path.join(tmp, "%04d.png")],
  { stdio: "inherit" }
);

rmSync(outDir, { recursive: true, force: true });
mkdirSync(outDir, { recursive: true });

const pngs = readdirSync(tmp).filter((f) => f.endsWith(".png")).sort();
let meta;
for (const [i, file] of pngs.entries()) {
  const name = `frame-${String(i + 1).padStart(4, "0")}.webp`;
  const info = await sharp(path.join(tmp, file)).webp({ quality: 78 }).toFile(path.join(outDir, name));
  meta ??= { width: info.width, height: info.height };
}
rmSync(tmp, { recursive: true, force: true });

const manifest = { count: pngs.length, ...meta, path: "/frames/tosti/frame-", ext: ".webp" };
writeFileSync(path.join(outDir, "manifest.json"), JSON.stringify(manifest, null, 2));
console.log(`Wrote ${pngs.length} frames (${meta.width}x${meta.height}) to public/frames/tosti`);
