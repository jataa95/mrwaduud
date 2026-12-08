import type { ReactNode } from "react";

/**
 * Sharp-edged button: an ink fill wipes up from the bottom on hover while the
 * label rolls up to a duplicate and the arrow travels out and back in.
 */
export function Button({
  href,
  children,
  variant = "solid",
  size = "md",
  external = false,
  arrow = "→",
  className = "",
}: {
  href: string;
  children: string;
  variant?: "solid" | "line";
  size?: "sm" | "md" | "lg";
  external?: boolean;
  arrow?: ReactNode;
  className?: string;
}) {
  return (
    <a
      href={href}
      className={`btn btn-${variant} btn-${size} ${className}`}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
    >
      <span className="btn-fill" aria-hidden="true" />
      <span className="btn-label" data-text={children}>
        <span>{children}</span>
      </span>
      <span className="btn-arrow" aria-hidden="true">
        <span>{arrow}</span>
        <span>{arrow}</span>
      </span>
    </a>
  );
}
