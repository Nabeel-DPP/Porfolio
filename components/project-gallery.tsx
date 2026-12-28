"use client";

import { useCallback, useState } from "react";
import { ImageViewer } from "@/components/image-viewer";
import { MediaFrame } from "@/components/media-frame";
import type { GalleryImage } from "@/content/types";

export function ProjectGallery({ images }: { images: GalleryImage[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const close = useCallback(() => setOpenIndex(null), []);

  return (
    <>
      <ul className="grid gap-6">
        {images.map((image, index) => (
          <li key={image.src} className="border border-line">
            <button
              type="button"
              className="block w-full text-left"
              onClick={() => setOpenIndex(index)}
              aria-label={`Open image: ${image.caption}`}
            >
              <MediaFrame
                src={image.src}
                alt={image.alt}
                sizes="(min-width: 1100px) 1100px, 100vw"
                aspect={
                  /hero|cover|dashboard|inquiry|ordering|booking/.test(image.src)
                    ? "wide"
                    : "tall"
                }
              />
            </button>
            <p className="border-t border-line px-4 py-3 text-sm text-ink-soft">{image.caption}</p>
          </li>
        ))}
      </ul>
      {openIndex !== null ? (
        <ImageViewer
          images={images}
          index={openIndex}
          onIndex={setOpenIndex}
          onClose={close}
        />
      ) : null}
    </>
  );
}
