"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useId, useRef } from "react";
import type { GalleryImage } from "@/content/types";

export function ImageViewer({
  images,
  index,
  onIndex,
  onClose,
}: {
  images: GalleryImage[];
  index: number;
  onIndex: (index: number) => void;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const image = images[index];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!dialog.open) dialog.showModal();
    closeRef.current?.focus();
    return () => {
      if (dialog.open) dialog.close();
    };
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !image) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        onIndex((index + 1) % images.length);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        onIndex((index - 1 + images.length) % images.length);
      }
    };
    const onCancel = (event: Event) => {
      event.preventDefault();
      onClose();
    };
    dialog.addEventListener("keydown", onKey);
    dialog.addEventListener("cancel", onCancel);
    return () => {
      dialog.removeEventListener("keydown", onKey);
      dialog.removeEventListener("cancel", onCancel);
    };
  }, [image, images.length, index, onClose, onIndex]);

  if (!image) return null;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      className="w-[min(1100px,calc(100vw-2rem))] border border-line surface-glass-strong p-0 text-ink backdrop:bg-[#07080b]/80"
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose();
      }}
    >
      <div className="flex items-center justify-between gap-4 border-b border-line px-4 py-3">
        <p id={titleId} className="text-sm text-ink-soft">
          {image.caption}
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="inline-flex h-10 w-10 items-center justify-center border border-line"
        >
          <X className="h-4 w-4" aria-hidden="true" />
          <span className="sr-only">Close image</span>
        </button>
      </div>
      <div className="relative h-[min(70vh,720px)] bg-black">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="100vw"
          className="object-contain"
        />
      </div>
      {images.length > 1 ? (
        <div className="flex items-center justify-between border-t border-line px-4 py-3">
          <button
            type="button"
            className="inline-flex items-center gap-2 text-sm"
            onClick={() => onIndex((index - 1 + images.length) % images.length)}
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            Previous
          </button>
          <p className="font-mono text-[11px] text-ink-faint">
            {index + 1} / {images.length}
          </p>
          <button
            type="button"
            className="inline-flex items-center gap-2 text-sm"
            onClick={() => onIndex((index + 1) % images.length)}
          >
            Next
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      ) : (
        <p className="border-t border-line px-4 py-3 text-sm text-ink-soft">{image.caption}</p>
      )}
    </dialog>
  );
}
