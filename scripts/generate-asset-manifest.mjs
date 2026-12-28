import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const publicDir = path.join(root, "public");
const outFile = path.join(root, "content", "asset-manifest.json");
const IMAGE_EXT = /\.(webp|png|jpe?g|avif)$/i;

function readQuoted(source, key) {
  const match = source.match(new RegExp(`${key}:\\s*"([^"]+)"`));
  if (!match) throw new Error(`Missing ${key}`);
  return match[1];
}

function readStringArray(source, key) {
  const match = source.match(new RegExp(`${key}:\\s*\\[([^\\]]*)\\]`));
  if (!match) return [];
  return [...match[1].matchAll(/"([^"]+)"/g)].map((item) => item[1]);
}

function publicFileExists(publicPath) {
  return fs.existsSync(path.join(publicDir, publicPath.replace(/^\/+/, "")));
}

function rank(order, fileName) {
  const index = order.indexOf(fileName);
  return index === -1 ? order.length + 1 : index;
}

const avatarSource = fs.readFileSync(path.join(root, "content", "avatar.ts"), "utf8");
const projectsSource = fs.readFileSync(path.join(root, "content", "projects.ts"), "utf8");

const portraitPath = readQuoted(avatarSource, "portraitPath");
const modelPath = readQuoted(avatarSource, "modelPath");
const resumePath = readQuoted(avatarSource, "resumePath");

const projectBlocks = projectsSource.split(/\n\s*\{\s*\n\s*slug:/).slice(1);
const screenshots = {};

for (const block of projectBlocks) {
  const slug = block.match(/^\s*"([^"]+)"/)?.[1];
  if (!slug) continue;

  const screenshotDir = readQuoted(block, "screenshotDir");
  const displayScreenshots = /displayScreenshots:\s*true/.test(block);
  const imageOrder = readStringArray(block, "imageOrder");
  const directory = path.join(publicDir, ...screenshotDir.split("/"));

  if (!displayScreenshots || !fs.existsSync(directory)) {
    screenshots[slug] = [];
    continue;
  }

  screenshots[slug] = fs
    .readdirSync(directory)
    .filter((fileName) => IMAGE_EXT.test(fileName) && !fileName.startsWith("."))
    .sort(
      (a, b) =>
        rank(imageOrder, a) - rank(imageOrder, b) || a.localeCompare(b),
    )
    .map((fileName) => ({
      fileName,
      src: `/${screenshotDir}/${fileName}`,
    }));
}

const manifest = {
  portrait: publicFileExists(portraitPath),
  model: publicFileExists(modelPath),
  resume: publicFileExists(resumePath),
  screenshots,
};

fs.writeFileSync(outFile, `${JSON.stringify(manifest, null, 2)}\n`);
console.log(`Wrote ${path.relative(root, outFile)}`);
