// EMBERFALL loader: chain five cards and the sky falls on both boards.
// 720 card forms, 72 foes, 12 bosses, 48 relics, 36 events.
// Copies the static game bundle and builds its dossier.
import fs from"node:fs";
import path from"node:path";
import { fileURLToPath } from"node:url";
import { buildDossier } from"./vendor/makefun-game.ts";

const emberfallLoaderDir = path.dirname(fileURLToPath(import.meta.url));
const emberfallOutputDir = path.resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
const emberfallGameOut = path.join(emberfallOutputDir, "game");
const emberfallShotsOut = path.join(emberfallOutputDir, "screenshots");
const emberfallBuildDossier = buildDossier as (...emberfallArgs: unknown[]) => unknown;

function countEmberfallScreenshots(emberfallFolder: string): number {
  if (!fs.existsSync(emberfallFolder)) return 0;
  let emberfallShotTotal = 0;
  for (const emberfallEntry of fs.readdirSync(emberfallFolder, { withFileTypes: true })) {
    if (emberfallEntry.isDirectory()) {
      emberfallShotTotal += countEmberfallScreenshots(path.join(emberfallFolder, emberfallEntry.name));
    } else if (/\.(?:png|jpe?g|webp|gif)$/i.test(emberfallEntry.name)) {
      emberfallShotTotal += 1;
    }
  }
  return emberfallShotTotal;
}

fs.mkdirSync(emberfallOutputDir, { recursive: true });
fs.cpSync(path.join(emberfallLoaderDir, "game"), emberfallGameOut, { recursive: true });

const emberfallShotsSource = path.join(emberfallLoaderDir, "screenshots");
if (fs.existsSync(emberfallShotsSource)) {
  fs.cpSync(emberfallShotsSource, emberfallShotsOut, { recursive: true });
} else {
  fs.mkdirSync(emberfallShotsOut, { recursive: true });
}
const emberfallScreenshotCount = countEmberfallScreenshots(emberfallShotsOut);

const emberfallDossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  const emberfallDossierOptions = {
    outputDir: emberfallOutputDir,
    output_dir: emberfallOutputDir,
    outDir: emberfallOutputDir,
    root: emberfallOutputDir,
    gameDir: emberfallGameOut,
    screenshotsDir: emberfallShotsOut,
    ...emberfallDossierCaps,
    caps: emberfallDossierCaps,
    limits: emberfallDossierCaps,
  };
  const emberfallDossier = await (emberfallBuildDossier.length >= 2
    ? emberfallBuildDossier(emberfallOutputDir, emberfallDossierCaps)
    : emberfallBuildDossier(emberfallDossierOptions));
  const emberfallDossierPath = path.join(emberfallOutputDir, "dossier.json");
  if (typeof emberfallDossier === "string") {
    fs.writeFileSync(emberfallDossierPath, emberfallDossier.endsWith("\n") ? emberfallDossier : `${emberfallDossier}\n`);
  } else if (emberfallDossier instanceof Uint8Array) {
    fs.writeFileSync(emberfallDossierPath, emberfallDossier);
    if (emberfallDossier.length === 0 || emberfallDossier[emberfallDossier.length - 1] !== 10) {
      fs.appendFileSync(emberfallDossierPath, "\n");
    }
  } else if (emberfallDossier !== null && typeof emberfallDossier === "object") {
    fs.writeFileSync(emberfallDossierPath, `${JSON.stringify(emberfallDossier, null, 2)}\n`);
  } else if (!fs.existsSync(emberfallDossierPath)) {
    throw new Error("EMBERFALL dossier builder returned no dossier content");
  }
} catch (emberfallDossierError) {
  console.error(emberfallDossierError instanceof Error ? emberfallDossierError.stack ?? emberfallDossierError.message : String(emberfallDossierError));
  process.exit(1);
}

console.log(`EMBERFALL packaged with ${emberfallScreenshotCount} screenshot(s) in ${emberfallOutputDir}`);
