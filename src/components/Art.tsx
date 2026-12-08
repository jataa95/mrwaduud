/** Pre-sized WebP with a hand-written srcset — no image optimiser involved. */
export function Art({
  slug,
  alt,
  ratio,
  sizes = "(max-width: 760px) 100vw, 50vw",
  priority = false,
  className = "",
}: {
  slug: string;
  alt: string;
  ratio: number;
  sizes?: string;
  priority?: boolean;
  className?: string;
}) {
  const w = 2000;
  const h = Math.round(w / ratio);
  return (
    <img
      className={`art ${className}`}
      src={`/art/${slug}-1280.webp`}
      srcSet={`/art/${slug}-640.webp 640w, /art/${slug}-1280.webp 1280w, /art/${slug}-2000.webp 2000w`}
      sizes={sizes}
      width={w}
      height={h}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
    />
  );
}
