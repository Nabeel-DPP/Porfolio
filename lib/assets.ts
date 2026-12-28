import "server-only";

import manifest from "@/content/asset-manifest.json";
import type { AssetFile } from "@/content/types";

export type PublicAssets = {
  portrait: boolean;
  model: boolean;
  resume: boolean;
  screenshots: Record<string, AssetFile[]>;
};

export async function getPublicAssets(): Promise<PublicAssets> {
  return {
    portrait: manifest.portrait,
    model: manifest.model,
    resume: manifest.resume,
    screenshots: manifest.screenshots,
  };
}
