import { execFileSync } from "node:child_process";
import { readFile, stat } from "node:fs/promises";
import { relative, resolve } from "node:path";
import sharp from "sharp";

const root = resolve(import.meta.dirname, "..");
const cvPdf = resolve(root, "src/assets/yordy-carmona-cv.pdf");
const screenshots = [
  {
    path: "docs/screenshots/home-desktop.webp",
    width: 1440,
    height: 900,
  },
  {
    path: "docs/screenshots/home-mobile.webp",
    width: 375,
    height: 812,
  },
];

const errors = [];

const tracked = execFileSync(
  "git",
  ["ls-files", "--", "src/assets/yordy-carmona-cv.pdf", "docs/screenshots"],
  { cwd: root, encoding: "utf8" },
).trim();
if (tracked) {
  errors.push(`Artefactos derivados versionados en Git:\n${tracked}`);
}

const pdf = await readFile(cvPdf).catch(() => null);
if (pdf === null) {
  errors.push(`Falta el CV generado: ${relative(root, cvPdf)}`);
} else {
  if (!pdf.subarray(0, 5).equals(Buffer.from("%PDF-"))) {
    errors.push("El CV no tiene cabecera PDF válida");
  }
  if (!pdf.subarray(-64).includes(Buffer.from("%%EOF"))) {
    errors.push("El CV no termina con %%EOF");
  }
  if (pdf.length < 10_000) {
    errors.push(`El CV es demasiado pequeño (${pdf.length} bytes)`);
  }
}

for (const shot of screenshots) {
  const path = resolve(root, shot.path);
  try {
    const info = await stat(path);
    const meta = await sharp(path).metadata();
    if (meta.format !== "webp") {
      errors.push(`${shot.path}: formato ${meta.format ?? "?"}, se esperaba webp`);
    }
    if (meta.width !== shot.width || meta.height !== shot.height) {
      errors.push(
        `${shot.path}: ${meta.width}x${meta.height}, se esperaba ${shot.width}x${shot.height}`,
      );
    }
    if (info.size < 5_000) {
      errors.push(`${shot.path}: demasiado pequeño (${info.size} bytes)`);
    }
  } catch {
    errors.push(`Falta o es inválido: ${shot.path}`);
  }
}

if (errors.length > 0) {
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(
  "Artefactos derivados correctos: CV PDF y 2 screenshots, ninguno versionado.",
);
