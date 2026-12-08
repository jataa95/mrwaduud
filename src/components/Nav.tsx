"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { site } from "@/content/site";
import { Button } from "./Button";

const links = [
  { href: "#work", label: "Work" },
  { href: "#murals", label: "Murals" },
  { href: "#exhibitions", label: "Exhibitions" },
  { href: "#about", label: "About" },
];

export function Nav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <header className="nav">
        <a href="#top" className="nav-logo" onClick={close}>
          {site.name}
        </a>
        <nav aria-label="Main" className="nav-links">
          {links.map((l, i) => (
            <a key={l.href} href={l.href}>
              <sup>0{i + 1}</sup>
              {l.label}
            </a>
          ))}
        </nav>
        <Button href="#commission" size="sm" className="nav-cta">
          Commission
        </Button>
        <button className="nav-toggle" aria-expanded={open} aria-controls="menu" onClick={() => setOpen((o) => !o)}>
          {open ? "Close" : "Menu"}
        </button>
      </header>

      <div id="menu" className={`menu ${open ? "is-open" : ""}`} aria-hidden={!open}>
        <nav aria-label="Mobile">
          {[...links, { href: "#commission", label: "Commission" }].map((l, i) => (
            <a key={l.href} href={l.href} onClick={close} tabIndex={open ? 0 : -1} style={{ "--i": i } as CSSProperties}>
              <sup>0{i + 1}</sup>
              {l.label}
            </a>
          ))}
        </nav>
        <p className="menu-foot">
          <a href={`mailto:${site.email}`} tabIndex={open ? 0 : -1}>
            {site.email}
          </a>
          <a href={site.instagram} target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1}>
            Instagram
          </a>
        </p>
      </div>
    </>
  );
}
