import type { CSSProperties } from "react";
import { statSync } from "node:fs";
import { join } from "node:path";
import Reveal from "./Reveal";
import { education, intro, languages, profile, projects, skills } from "./content";

// Read at build time, so the label stays correct when the CV file changes.
const cvSizeKb = Math.round(statSync(join(process.cwd(), "public", profile.cv)).size / 1024);

// Order of an element in a staggered animation.
const step = (i: number) => ({ "--i": i }) as CSSProperties;

function Stack({ items }: { items: string }) {
  return (
    <ul className="tags" aria-label="Built with">
      {items.split(", ").map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}

export default function Home() {
  const [featured, ...others] = projects;

  return (
    <main className="page">
      <Reveal />

      <header className="hero">
        <div className="hero-top rise" style={step(0)}>
          <img className="portrait" src="/images/ognjen.webp" alt="Portrait of Ognjen Sovilj" width={160} height={160} />
          <div>
            <h1 className="name">{profile.name}</h1>
            <p className="role">
              {profile.role} · <span className="nowrap">{profile.location}</span>
            </p>
          </div>
        </div>

        <p className="lede rise" style={step(1)}>
          Finishing an M.Sc. in Applied Software Engineering. I work mostly with C#/.NET and Python, and I am
          looking for a junior role in web development or machine learning.
        </p>

        <p className="statement rise" style={step(2)}>
          {intro.join(" ")}
        </p>

        <nav className="contact rise" style={step(3)} aria-label="Contact">
          <a className="button" href={`mailto:${profile.email}`}>Email me</a>
          <a className="cv-link" href={profile.cv} download>
            Download CV <span className="file-meta">(PDF, {cvSizeKb} KB)</span>
          </a>
          <a href={profile.github}>GitHub</a>
          <a href={profile.linkedin}>LinkedIn</a>
        </nav>
      </header>

      <section className="section" aria-labelledby="projects-title">
        <h2 id="projects-title" data-reveal>Projects</h2>

        <article id={featured.id} className="project project-featured">
          <h3>{featured.title}</h3>
          <p className="summary">{featured.summary}</p>
          <figure className="shot">
            {/* The answer panel only, so the text stays readable beside the description. */}
            <img
              src="/images/doccite-answer-crop.webp"
              alt="DocCite answering a question about vacation days, with two quotes from two different documents and their page numbers"
              width={936}
              height={648}
            />
            <figcaption>
              One question, answered from two documents. Each quote shows its file and page.{" "}
              <a href="/images/doccite-answer.webp">Open full size</a>
            </figcaption>
          </figure>
          <ul className="details">
            {featured.details.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
          <Stack items={featured.stack} />
          <a className="repo" href={featured.repo}>See the code on GitHub</a>
        </article>

        <div className="project-grid">
          {others.map((p, i) => (
            <article key={p.id} id={p.id} className="project card" data-reveal style={step(i % 2)}>
              {p.image && (
                <img
                  className="card-image"
                  src={p.image.src}
                  alt={p.image.alt}
                  width={p.image.width}
                  height={p.image.height}
                  loading="lazy"
                />
              )}
              <h3>{p.title}</h3>
              <p className="summary">{p.summary}</p>
              <ul className="details">
                {p.details.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
              <Stack items={p.stack} />
              <a className="repo" href={p.repo}>See the code on GitHub</a>
            </article>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="skills-title">
        <h2 id="skills-title" data-reveal>Skills</h2>
        <dl className="skills">
          {skills.map((s, i) => (
            <div key={s.area} className="skill-row" data-reveal style={step(i)}>
              <dt>{s.area}</dt>
              <dd>{s.items}</dd>
            </div>
          ))}
          <div className="skill-row" data-reveal style={step(skills.length)}>
            <dt>Languages</dt>
            <dd>{languages}</dd>
          </div>
        </dl>
      </section>

      <section className="section" aria-labelledby="education-title">
        <h2 id="education-title" data-reveal>Education</h2>
        <ul className="education">
          {education.map((e, i) => (
            <li key={e.degree} data-reveal style={step(i)}>
              <p className="degree">{e.degree}</p>
              <p>{e.school}</p>
              <p className="muted">
                {e.years}. {e.note}.
              </p>
            </li>
          ))}
        </ul>
      </section>

      <footer className="footer">
        <div className="contact-card" data-reveal>
          <div className="contact-card-text">
            <h2>Get in touch</h2>
            <p>
              The fastest way to reach me is by email at{" "}
              <a href={`mailto:${profile.email}`}>{profile.email}</a>.
            </p>
          </div>
          <nav className="contact-card-links" aria-label="Contact links">
            <a className="button button-light" href={`mailto:${profile.email}`}>Email me</a>
            <a href={profile.linkedin}>LinkedIn</a>
            <a href={profile.github}>GitHub</a>
            <a href={profile.cv} download>Download CV</a>
          </nav>
        </div>
        <p className="colophon">
          Source code for this site is on <a href={profile.siteRepo}>GitHub</a>.
        </p>
      </footer>
    </main>
  );
}
