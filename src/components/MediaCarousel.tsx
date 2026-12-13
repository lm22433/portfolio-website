"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { ProjectMedia } from "@/types";
import { cn } from "@/utils/cn";

type MediaCarouselProps = {
  media: ProjectMedia[];
  title: string;
};

/** One slide (image or captioned video) filling a fixed 16:9 stage. */
export function MediaSlide({
  item,
  altFallback,
}: Readonly<{ item: ProjectMedia; altFallback: string }>) {
  if (item.type === "video") {
    return (
      <video
        className="absolute inset-0 size-full bg-crust object-contain"
        controls
        playsInline
        preload="metadata"
      >
        <source src={item.src} />
        <track
          kind="captions"
          srcLang="en"
          label={
            item.captions ? "English captions" : "No spoken audio captions"
          }
          src={item.captions ?? "/captions/no-spoken-audio.vtt"}
          default={!item.captions}
        />
        Your browser does not support the video tag.
      </video>
    );
  }
  return (
    <Image
      src={item.src}
      alt={item.alt || altFallback}
      fill
      sizes="(min-width: 60rem) 60rem, 100vw"
      className="object-contain"
    />
  );
}

export const stage =
  "relative aspect-video overflow-hidden rounded-md border border-surface1 bg-crust";

const navButton =
  "grid size-(--tap) shrink-0 cursor-pointer place-items-center rounded-full border border-surface2 bg-crust/80 text-foreground transition-colors duration-(--dur-fast) hover:border-accent/70 hover:bg-surface0 active:translate-y-px";

export default function MediaCarousel({
  media,
  title,
}: Readonly<MediaCarouselProps>) {
  const [index, setIndex] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const count = media.length;
  const go = (delta: number) => setIndex((i) => (i + delta + count) % count);

  // Arrow keys page through slides, unless a video has focus (it seeks).
  useEffect(() => {
    const el = ref.current;
    if (!el || count < 2) return;
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as Element).tagName === "VIDEO") return;
      if (e.key === "ArrowRight") setIndex((i) => (i + 1) % count);
      if (e.key === "ArrowLeft") setIndex((i) => (i - 1 + count) % count);
    };
    el.addEventListener("keydown", onKey);
    return () => el.removeEventListener("keydown", onKey);
  }, [count]);

  const item = media[index];
  if (!item) return null;

  return (
    <div ref={ref} className="@container">
      <div className={stage} aria-live="polite">
        <div key={item.src} className="fade-in absolute inset-0">
          <MediaSlide item={item} altFallback={title} />
        </div>
      </div>

      {count > 1 && (
        <div className="mt-(--space-2xs) grid grid-cols-2 items-center gap-x-(--space-xs) gap-y-(--space-3xs) @min-[22rem]:grid-cols-[auto_minmax(0,1fr)_auto]">
          <button
            type="button"
            aria-label="Previous"
            className={cn(
              navButton,
              "row-start-2 @min-[22rem]:col-start-1 @min-[22rem]:row-start-1",
            )}
            onClick={() => go(-1)}
          >
            <ChevronLeft className="size-5" aria-hidden="true" />
          </button>
          <div className="col-span-2 row-start-1 flex flex-nowrap justify-center @min-[22rem]:col-span-1 @min-[22rem]:col-start-2">
            {media.map((m, i) => (
              <button
                key={m.src}
                type="button"
                aria-label={`Go to slide ${i + 1}`}
                aria-current={i === index}
                className="group/dot grid size-(--tap) cursor-pointer place-items-center rounded-md"
                onClick={() => setIndex(i)}
              >
                <span
                  className={cn(
                    "h-1.5 rounded-full transition-[width,background-color] duration-(--dur-base)",
                    i === index
                      ? "w-5 bg-accent"
                      : "w-1.5 bg-overlay1 group-hover/dot:bg-subtext0",
                  )}
                />
              </button>
            ))}
          </div>
          <button
            type="button"
            aria-label="Next"
            className={cn(
              navButton,
              "row-start-2 justify-self-end @min-[22rem]:col-start-3 @min-[22rem]:row-start-1",
            )}
            onClick={() => go(1)}
          >
            <ChevronRight className="size-5" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
