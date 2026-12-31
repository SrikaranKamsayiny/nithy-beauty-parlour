"use client";

import { ChevronLeftIcon, ChevronRightIcon, XIcon } from "lucide-react";
import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";
import type { GalleryPhoto } from "@/lib/api/catalogue";

const control = "grid size-12 cursor-pointer place-items-center bg-ivory text-ink hover:bg-petal";

/** Photos that open larger, with buttons and arrow keys to move between them. */
export function GalleryGrid({ photos, canFilter }: { photos: GalleryPhoto[]; canFilter?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [album, setAlbum] = useState<string | null>(null);
  const [openIndex, setOpenIndex] = useState(0);

  // Next.js keeps a page after the visitor leaves it. A photo left open would come back inside the page, under the footer.
  useLayoutEffect(() => {
    const viewer = dialog.current;
    return () => viewer?.close();
  }, []);

  const albums = [...new Map(photos.filter((p) => p.serviceSlug).map((p) => [p.serviceSlug, p.serviceName])).entries()];
  const shown = album ? photos.filter((p) => p.serviceSlug === album) : photos;
  const open = shown[openIndex];
  const move = (step: number) => setOpenIndex((i) => (i + step + shown.length) % shown.length);

  return (
    <>
      {canFilter && albums.length > 1 && (
        <div role="group" aria-label="Choose an album" className="mb-8 flex flex-wrap gap-2">
          {[[null, "All"] as const, ...albums].map(([slug, name]) => (
            <button
              key={slug ?? "all"} type="button" aria-pressed={album === slug} onClick={() => setAlbum(slug)}
              className="min-h-11 cursor-pointer border border-muted px-5 hover:bg-sand aria-pressed:bg-ink aria-pressed:text-ivory"
            >
              {name}
            </button>
          ))}
        </div>
      )}
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
        {shown.map((photo, index) => (
          <li key={photo.id}>
            <button
              type="button" aria-label={`Open photo: ${photo.imageAlt}`}
              onClick={() => { setOpenIndex(index); dialog.current?.showModal(); }}
              className="group relative block aspect-3/4 w-full cursor-pointer overflow-hidden bg-sand"
            >
              <Image
                src={photo.imagePath} alt="" fill sizes="(min-width: 768px) 25vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
              />
            </button>
          </li>
        ))}
      </ul>
      <dialog
        ref={dialog} aria-label="Photo"
        onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") move(-1);
          if (event.key === "ArrowRight") move(1);
        }}
        className="on-dark m-auto h-dvh max-h-none w-full max-w-none backdrop:bg-ink"
      >
        {open && (
          <figure className="flex h-full flex-col gap-4 p-4">
            <div className="relative min-h-0 flex-1">
              <Image src={open.imagePath} alt={open.imageAlt} fill sizes="100vw" className="object-contain" />
            </div>
            <figcaption className="flex items-center justify-between gap-4">
              <span>{open.serviceName}</span>
              <span className="flex gap-2">
                {shown.length > 1 && (
                  <>
                    <button type="button" aria-label="Previous photo" onClick={() => move(-1)} className={control}><ChevronLeftIcon aria-hidden /></button>
                    <button type="button" aria-label="Next photo" onClick={() => move(1)} className={control}><ChevronRightIcon aria-hidden /></button>
                  </>
                )}
                <button type="button" aria-label="Close" onClick={() => dialog.current?.close()} className={control}><XIcon aria-hidden /></button>
              </span>
            </figcaption>
          </figure>
        )}
      </dialog>
    </>
  );
}
