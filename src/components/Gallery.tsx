"use client";

import { useEffect, useRef, useState } from "react";
import { Art } from "./Art";
import { Reveal } from "./Reveal";
import type { Art as ArtItem } from "@/content/site";

/** A grid of artworks; clicking one opens it full size in a lightbox. */
export function Gallery({ items, className = "", sizes, start = 1 }: { items: ArtItem[]; className?: string; sizes?: string; start?: number }) {
  const [index, setIndex] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (index === null) {
      if (d.open) d.close();
      document.documentElement.classList.remove("menu-open");
    } else {
      if (!d.open) d.showModal();
      document.documentElement.classList.add("menu-open");
    }
  }, [index]);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") setIndex((i) => (i === null ? i : (i + 1) % items.length));
      if (e.key === "ArrowLeft") setIndex((i) => (i === null ? i : (i - 1 + items.length) % items.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, items.length]);

  const current = index === null ? null : items[index];
  const num = (i: number) => String(i + start).padStart(2, "0");

  return (
    <>
      <div className={`gallery ${className}`}>
        {items.map((a, i) => (
          <Reveal as="figure" key={a.slug} className="piece" delay={(i % 2) * 120}>
            <button className="piece-btn" onClick={() => setIndex(i)} aria-label={`View ${a.title} larger`}>
              <Art slug={a.slug} alt={a.alt} ratio={a.ratio} sizes={sizes} />
              <span className="piece-view" aria-hidden="true">
                View
              </span>
            </button>
            <figcaption>
              <span className="piece-num">{num(i)}</span>
              <span className="piece-title">{a.title}</span>
              {a.meta && <span className="piece-meta">{a.meta}</span>}
            </figcaption>
          </Reveal>
        ))}
      </div>

      <dialog ref={dialog} className="lightbox" onClose={() => setIndex(null)} onClick={(e) => e.target === e.currentTarget && setIndex(null)}>
        {current && index !== null && (
          <div className="lightbox-inner">
            <img src={`/art/${current.slug}-2000.webp`} alt={current.alt} />
            <div className="lightbox-bar">
              <p>
                <span className="piece-num">
                  {num(index)} / {num(items.length - 1)}
                </span>
                <em>{current.title}</em>
                {current.meta && <span className="piece-meta">{current.meta}</span>}
              </p>
              <div className="lightbox-ctrl">
                <button onClick={() => setIndex((index - 1 + items.length) % items.length)}>Prev</button>
                <button onClick={() => setIndex((index + 1) % items.length)}>Next</button>
                <button onClick={() => setIndex(null)}>Close</button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
