"use client";

import { useEffect, useRef } from "react";

/** Muted looping clip that only plays while on screen (and never for reduced motion). */
export function LoopVideo({ slug, label, className = "", eager = false }: { slug: string; label: string; className?: string; eager?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          if (v.preload === "none") v.preload = "auto";
          v.play().catch(() => {});
        } else v.pause();
      },
      { threshold: 0.25 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <video
      ref={ref}
      className={`clip ${className}`}
      src={`/video/${slug}.mp4`}
      poster={`/video/${slug}.webp`}
      muted
      loop
      playsInline
      preload={eager ? "auto" : "none"}
      aria-label={label}
    />
  );
}
