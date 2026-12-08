import type { ReactNode } from "react";
import { site, socials, discerning, works, statements, murals, process, exhibitions, talk, commissions } from "@/content/site";
import { Art } from "./Art";
import { Button } from "./Button";
import { Gallery } from "./Gallery";
import { IndexList } from "./IndexList";
import { LoopVideo } from "./LoopVideo";
import { Reveal } from "./Reveal";

function Label({ children }: { children: ReactNode }) {
  return <p className="label">({children})</p>;
}

function Head({ label, title, aside }: { label: string; title: ReactNode; aside?: ReactNode }) {
  return (
    <div className="head">
      <Label>{label}</Label>
      <Reveal as="h2" className="title">
        {title}
      </Reveal>
      {aside && (
        <Reveal className="head-aside" delay={120}>
          {aside}
        </Reveal>
      )}
    </div>
  );
}

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-top">
        <p>{site.role}</p>
        <p>{site.city}</p>
        <p className="hero-scroll">Scroll</p>
      </div>

      <div className="hero-mid">
        <p className="hero-line">
          Bold colour,
          <br />
          <em>honest stories.</em>
        </p>
        <div className="hero-media">
          <LoopVideo slug="reel" label="Time-lapse of MrWaduud painting murals" eager />
        </div>
        <div className="hero-side">
          <p className="hero-note">Paintings and murals about the people beneath our perceptions.</p>
          <div className="hero-actions">
            <Button href="#work" variant="line" arrow="↓">
              View the work
            </Button>
            <Button href="#commission">Commission</Button>
          </div>
        </div>
      </div>

      <h1 className="hero-mark" aria-label={site.name}>
        <span>Mr</span>Waduud
      </h1>
    </section>
  );
}

export function Intro() {
  return (
    <section className="intro">
      <div className="wrap intro-grid">
        <Label>Introduction</Label>
        <div>
          <Reveal as="p" className="intro-text">
            A painter and muralist from Lagos. Loud colour and pattern, set against quiet and difficult subjects:{" "}
            <em>masculinity, childhood, protection,</em> and what we choose to see in each other.
          </Reveal>
          <Reveal as="p" className="intro-quote" delay={120}>
            “{site.quote}” <span>MrWaduud</span>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Discerning() {
  const numerals = ["I", "II", "III"];
  return (
    <section className="discerning" id="work">
      <div className="wrap">
        <Head
          label="Featured series"
          title={<em>{discerning.title}</em>}
          aside={
            <>
              {discerning.lines.map((l) => (
                <p key={l}>{l}</p>
              ))}
              <p className="muted small">{discerning.meta}</p>
            </>
          }
        />
        <div className="disc-grid">
          {discerning.pieces.map((p, i) => (
            <Reveal as="figure" key={p.slug} className="disc" delay={i * 120}>
              <div className="disc-img">
                <Art slug={p.slug} alt={p.alt} ratio={p.ratio} sizes="(max-width: 760px) 92vw, 31vw" />
              </div>
              <figcaption>
                <span>{numerals[i]}.</span> {p.label}
              </figcaption>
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
        <Head label="Canvases" title="Selected works" aside={<p className="muted">Originals, prints and pieces at home with their collectors.</p>} />
        <Gallery items={works} className="gallery-edit" sizes="(max-width: 760px) 92vw, 50vw" />
      </div>
    </section>
  );
}

export function Statements() {
  return (
    <section className="statements dark">
      <div className="wrap">
        <Label>In his words</Label>
        {statements.map((s, i) => (
          <Reveal as="article" key={s.title} className="statement">
            <div className="statement-side">
              <span className="statement-num">{i === 0 ? "i" : "ii"}</span>
              <h3>{s.title}</h3>
              <p className="muted small">{s.meta}</p>
            </div>
            <div className="statement-main">
              <p className="statement-body">{s.excerpt}</p>
              <p className="statement-close">{s.close}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Murals() {
  return (
    <section className="murals" id="murals">
      <div className="wrap">
        <Head
          label="Walls, floors & streets"
          title="Murals"
          aside={<p className="muted">From gym walls to ground pieces you can only read from the sky. Every mural begins with a single line.</p>}
        />
        <Gallery items={murals} className="gallery-3" sizes="(max-width: 760px) 92vw, 31vw" />
      </div>

      <div className="process dark">
        <div className="wrap process-head">
          <Label>Process</Label>
          <h3 className="title-sm">
            Outline <em>to</em> finish
          </h3>
          <p className="muted small">Drag to explore →</p>
        </div>
        <div className="process-rail">
          {process.map((p, i) => (
            <figure key={p.slug} className="process-item">
              <LoopVideo slug={p.slug} label={`${p.title} — painting time-lapse`} />
              <figcaption>
                <span className="piece-num">{String(i + 1).padStart(2, "0")}</span>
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
  const rows = [
    ...exhibitions.map((e) => ({ slug: e.slug, title: e.title, kind: e.meta, meta: "Lagos" })),
    { slug: talk.photo.slug, title: "TEDx", kind: "Talk", meta: "Speaker" },
  ];
  return (
    <section className="exhibitions" id="exhibitions">
      <div className="wrap">
        <Head label="Shows & stages" title="Exhibitions" />
        <IndexList rows={rows} />
      </div>

      <div className="talk dark">
        <div className="wrap talk-grid">
          <Reveal className="talk-media">
            <LoopVideo slug="tedx" label="MrWaduud on the TEDx stage" />
          </Reveal>
          <div className="talk-copy">
            <Label>{talk.title}</Label>
            <Reveal as="blockquote" className="talk-quote">
              “{talk.lines[0]}”
            </Reveal>
            <Reveal as="p" className="talk-sub" delay={120}>
              <em>{talk.lines[1]}</em>
            </Reveal>
          </div>
          <Reveal className="talk-photo" delay={200}>
            <Art slug={talk.photo.slug} alt={talk.photo.alt} ratio={talk.photo.ratio} sizes="(max-width: 760px) 50vw, 24vw" />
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
          <Art slug="discerning-eye" alt="MrWaduud holding a round painting of an eye" ratio={1} sizes="(max-width: 760px) 92vw, 42vw" />
        </Reveal>
        <div className="about-copy">
          <Label>About</Label>
          <Reveal as="h2" className="title">
            The person <em>beneath</em> the perception.
          </Reveal>
          <Reveal as="p" delay={100}>
            MrWaduud paints portraits that ask you to look twice: at the man who has learnt to keep his guard up, at the woman
            whose walls were built to protect a child, at the stories that rarely make it into how we talk about the hood.
          </Reveal>
          <Reveal as="p" delay={160}>
            His canvases hang in homes and galleries, his murals cover walls and floors across the city, and his TEDx talk argues
            that art can make abstract issues tangible.
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Commission() {
  const wa = site.whatsapp ? `https://wa.me/${site.whatsapp}` : null;
  return (
    <section className="commission dark" id="commission">
      <div className="wrap">
        <Label>Work with MrWaduud</Label>
        <Reveal as="h2" className="title-xl">
          Commission <em>a piece</em>
        </Reveal>
        <ol className="offers">
          {commissions.map((c, i) => (
            <Reveal as="li" key={c.title} className="offer" delay={i * 70}>
              <span className="piece-num">{String(i + 1).padStart(2, "0")}</span>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </Reveal>
          ))}
        </ol>
        <div className="contact">
          <p className="muted small">Enquiries</p>
          <a className="contact-mail" href={`mailto:${site.email}?subject=Commission%20enquiry`}>
            {site.email}
          </a>
          <div className="contact-links">
            <Button href={`mailto:${site.email}?subject=Commission%20enquiry`} size="lg">
              Start an enquiry
            </Button>
            {wa && (
              <Button href={wa} variant="line" size="lg" external arrow="↗">
                WhatsApp
              </Button>
            )}
            {socials.map((s) => (
              <Button key={s.href} href={s.href} variant="line" size="lg" external arrow="↗">
                {s.label}
              </Button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer dark">
      <div className="wrap footer-row">
        <span>
          {site.role} — {site.city}
        </span>
        <Button href="#top" variant="line" size="sm" arrow="↑">
          Back to top
        </Button>
      </div>
      <p className="footer-mark" aria-hidden="true">
        MrWaduud
      </p>
    </footer>
  );
}
