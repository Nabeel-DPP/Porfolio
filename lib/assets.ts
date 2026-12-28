import "server-only";

import type { AssetFile } from "@/content/types";
import { cacheLife } from "next/cache";
import fs from "node:fs";
import path from "node:path";
import { avatarAsset } from "@/content/avatar";
import { projects } from "@/content/projects";

export type PublicAssets = {
  portrait: boolean;
  model: boolean;
  resume: boolean;
  screenshots: Record<string, AssetFile[]>;
};

const IMAGE_EXT = /\.(webp|png|jpe?g|avif)$/i;

function rank(order: string[], fileName: string) {
  const index = order.indexOf(fileName);
  return index === -1 ? order.length + 1 : index;
}

function publicFileExists(publicDir: string, publicPath: string) {
  const relative = publicPath.replace(/^\/+/, "");
  return fs.existsSync(path.join(publicDir, relative));
}

export async function getPublicAssets(): Promise<PublicAssets> {
  "use cache";
  if (process.env.NODE_ENV === "development") {
    cacheLife("seconds");
  } else {
    cacheLife("max");
  }

  const publicDir = path.join(process.cwd(), "public");
  const screenshots: Record<string, AssetFile[]> = {};

  for (const project of projects) {
    const directory = path.join(publicDir, ...project.screenshotDir.split("/"));
    if (!project.displayScreenshots || !fs.existsSync(directory)) {
      screenshots[project.slug] = [];
      continue;
    }

    const files = fs
      .readdirSync(directory)
      .filter((fileName) => IMAGE_EXT.test(fileName) && !fileName.startsWith("."))
      .sort(
        (a, b) =>
          rank(project.imageOrder, a) - rank(project.imageOrder, b) ||
          a.localeCompare(b),
      );

    screenshots[project.slug] = files.map((fileName) => ({
      fileName,
      src: `/${project.screenshotDir}/${fileName}`,
    }));
  }

  return {
    portrait: publicFileExists(publicDir, avatarAsset.portraitPath),
    model: publicFileExists(publicDir, avatarAsset.modelPath),
    resume: publicFileExists(publicDir, avatarAsset.resumePath),
    screenshots,
  };
}
