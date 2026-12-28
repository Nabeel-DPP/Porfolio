import { ImageResponse } from "next/og";
import { OgCard } from "@/components/og-card";

export const alt = "Nabeel Hussain, Full-Stack Software Engineer in Lahore";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(<OgCard />, { ...size });
}
