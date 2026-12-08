"use client";

import { useRef, useState, type MouseEvent } from "react";

type Row = { slug: string; title: string; meta: string; kind: string };

/** Exhibition index: rows reveal a floating preview image that follows the cursor (desktop). */
export function IndexList({ rows }: { rows: Row[] }) {
  const [active, setActive] = useState<number | null>(null);
  const preview = useRef<HTMLDivElement>(null);

  const move = (e: MouseEvent) => {
    const el = preview.current;
    if (!el) return;
    el.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
  };

  return (
    <div className="index" onMouseMove={move} onMouseLeave={() => setActive(null)}>
      <ul>
        {rows.map((r, i) => (
          <li key={r.slug} className={`index-row ${active === i ? "is-active" : ""}`} onMouseEnter={() => setActive(i)}>
            <span className="index-num">{String(i + 1).padStart(2, "0")}</span>
            <span className="index-title">{r.title}</span>
            <span className="index-kind">{r.kind}</span>
            <span className="index-meta">{r.meta}</span>
            <img className="index-thumb" src={`/art/${r.slug}-640.webp`} alt="" loading="lazy" decoding="async" width={640} height={800} />
          </li>
        ))}
      </ul>
      <div ref={preview} className={`index-preview ${active !== null ? "is-on" : ""}`} aria-hidden="true">
        {rows.map((r, i) => (
          <img key={r.slug} src={`/art/${r.slug}-640.webp`} alt="" className={active === i ? "is-on" : ""} loading="lazy" decoding="async" />
        ))}
      </div>
    </div>
  );
}
