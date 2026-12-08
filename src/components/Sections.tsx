import { site, socials, discerning, works, statements, murals, process, exhibitions, talk, commissions } from "@/content/site";
import type { ReactNode } from "react";
import { Art } from "./Art";
import { Gallery } from "./Gallery";
import { LoopVideo } from "./LoopVideo";
import { Reveal } from "./Reveal";

function Eyebrow({ n, children }: { n: string; children: ReactNode }) {
  return (
    <p className="eyebrow">
      <span>{n}</span>
      {children}
    </p>
  );
}

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-copy">
        <p className="hero-kicker">
          {site.role} · {site.city}
        </p>
        <h1 className="hero-name" aria-label={site.name}>
          <span>Mr</span>
          <span>Waduud</span>
        </h1>
        <p className="hero-line">
          Bold colour, honest stories. Paintings and murals about the people beneath our perceptions.
        </p>
        <div className="hero-actions">
          <a href="#work" className="btn">
            See the work
          </a>
          <a href="#commission" className="btn btn-ghost">
            Commission a piece
          </a>
        </div>
      </div>
      <div className="hero-media">
        <LoopVideo slug="reel" label="Time-lapse of MrWaduud painting murals" eager />
        <span className="hero-tag">Murals in progress, 2026</span>
      </div>
    </section>
  );
}

export function Marquee() {
  const words = ["Acrylic on canvas", "Murals", "Commissions", "Limited prints", "Talks", "Lagos"];
  const row = [...words, ...words];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {row.map((w, i) => (
          <span key={i}>
            {w}
            <i>✺</i>
          </span>
        ))}
      </div>
    </div>
  );
}

export function Discerning() {
  return (
    <section className="discerning" id="work">
      <div className="wrap">
        <Eyebrow n="01">Featured series</Eyebrow>
        <div className="discerning-head">
          <Reveal as="h2" className="display">
            {discerning.title}
          </Reveal>
          <Reveal as="div" className="discerning-lines" delay={120}>
            {discerning.lines.map((l) => (
              <p key={l}>{l}</p>
            ))}
            <span className="muted">{discerning.meta}</span>
          </Reveal>
        </div>
        <div className="discerning-grid">
          {discerning.pieces.map((p, i) => (
            <Reveal as="figure" key={p.slug} className="disc" delay={i * 120}>
              <Art slug={p.slug} alt={p.alt} ratio={p.ratio} sizes="(max-width: 760px) 90vw, 33vw" />
              <figcaption>{p.label}</figcaption>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Works() {
  return (
    <section className="works">
      <div className="wrap">
        <Eyebrow n="02">Canvases</Eyebrow>
        <Reveal as="h2" className="display">
          Selected works
        </Reveal>
        <Gallery items={works} className="gallery-3" sizes="(max-width: 760px) 100vw, 33vw" />
      </div>
    </section>
  );
}

export function Statements() {
  return (
    <section className="statements">
      <div className="wrap">
        <Eyebrow n="03">In his words</Eyebrow>
        <div className="statement-grid">
          {statements.map((s, i) => (
            <Reveal as="article" key={s.title} className="statement" delay={i * 120}>
              <p className="statement-meta">{s.meta}</p>
              <h3>{s.title}</h3>
              <p className="statement-body">{s.excerpt}</p>
              <p className="statement-close">{s.close}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Murals() {
  return (
    <section className="murals" id="murals">
      <div className="wrap">
        <Eyebrow n="04">Walls, floors & streets</Eyebrow>
        <div className="split-head">
          <Reveal as="h2" className="display">
            Murals
          </Reveal>
          <Reveal as="p" className="lede" delay={120}>
            From gym walls to ground pieces you can only read from the sky. Every mural starts with a line drawing and ends with
            colour.
          </Reveal>
        </div>
        <Gallery items={murals} className="gallery-3" sizes="(max-width: 760px) 100vw, 33vw" />
      </div>

      <div className="process">
        <div className="wrap">
          <h3 className="process-title">Outline to finish</h3>
        </div>
        <div className="process-rail">
          {process.map((p) => (
            <figure key={p.slug} className="process-item">
              <LoopVideo slug={p.slug} label={`${p.title} — painting time-lapse`} />
              <figcaption>
                <span className="piece-title">{p.title}</span>
                <span className="piece-meta">{p.meta}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Exhibitions() {
  return (
    <section className="exhibitions" id="exhibitions">
      <div className="wrap">
        <Eyebrow n="05">Shows & stages</Eyebrow>
        <Reveal as="h2" className="display">
          Exhibitions
        </Reveal>
        <Gallery items={exhibitions} className="gallery-3" sizes="(max-width: 760px) 100vw, 33vw" />

        <div className="talk">
          <Reveal className="talk-media">
            <LoopVideo slug="tedx" label="MrWaduud on the TEDx stage" />
          </Reveal>
          <Reveal className="talk-copy" delay={120}>
            <p className="eyebrow-small">{talk.title} speaker</p>
            {talk.lines.map((l) => (
              <p key={l} className="talk-line">
                {l}
              </p>
            ))}
          </Reveal>
          <Reveal className="talk-photo" delay={200}>
            <Art slug={talk.photo.slug} alt={talk.photo.alt} ratio={talk.photo.ratio} sizes="(max-width: 760px) 100vw, 30vw" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section className="about" id="about">
      <div className="wrap about-grid">
        <Reveal className="about-photo">
          <Art slug="discerning-eye" alt="MrWaduud holding a round painting of an eye" ratio={1} sizes="(max-width: 760px) 100vw, 45vw" />
        </Reveal>
        <div className="about-copy">
          <Eyebrow n="06">About</Eyebrow>
          <Reveal as="blockquote" className="about-quote">
            “{site.quote}”
          </Reveal>
          <Reveal as="p" delay={100}>
            MrWaduud is a painter and muralist working out of Lagos. His canvases pair loud, flat colour and pattern with quiet,
            difficult subjects: masculinity and vulnerability, childhood, protection, and what we choose to see in each other.
          </Reveal>
          <Reveal as="p" delay={160}>
            His work hangs in homes and galleries, covers walls across the city, and has taken him to the TEDx stage to argue that
            art can make abstract issues tangible.
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Commission() {
  const wa = site.whatsapp ? `https://wa.me/${site.whatsapp}` : null;
  return (
    <section className="commission" id="commission">
      <div className="wrap">
        <Eyebrow n="07">Work with MrWaduud</Eyebrow>
        <Reveal as="h2" className="display display-xl">
          Your wall is waiting.
        </Reveal>
        <div className="offer-grid">
          {commissions.map((c, i) => (
            <Reveal key={c.title} className="offer" delay={i * 80}>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </Reveal>
          ))}
        </div>
        <div className="contact-row">
          <a className="btn btn-big" href={`mailto:${site.email}?subject=Commission%20enquiry`}>
            {site.email}
          </a>
          {wa && (
            <a className="btn btn-ghost btn-big" href={wa} target="_blank" rel="noreferrer">
              Chat on WhatsApp
            </a>
          )}
          {socials.map((s) => (
            <a key={s.href} className="btn btn-ghost btn-big" href={s.href} target="_blank" rel="noreferrer">
              {s.handle}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-row">
        <span className="footer-name">{site.name}</span>
        <span>
          {site.role} · {site.city}
        </span>
        <a href={site.instagram} target="_blank" rel="noreferrer">Instagram</a>
      </div>
    </footer>
  );
}
