import { statSync } from "node:fs";
import { join } from "node:path";
import Intro from "./Intro";
import { education, languages, profile, projects, skills } from "./content";

// Read at build time, so the label stays correct when the CV file changes.
const cvSizeKb = Math.round(statSync(join(process.cwd(), "public", profile.cv)).size / 1024);

export default function Home() {
  const [featured, ...others] = projects;

  return (
    <main className="page">
      <header className="hero">
        <div className="hero-top">
          <h1 className="name">
            Ognjen
            <br />
            Sovilj
          </h1>
          <img className="portrait" src="/images/ognjen.webp" alt="Portrait of Ognjen Sovilj" width={160} height={160} />
        </div>
        <p className="lede">
          Software engineer in {profile.location.split(",")[0]}, finishing an M.Sc. in Applied Software
          Engineering. I work mostly with C#/.NET and Python, and I am looking for a junior role in web
          development or machine learning.
        </p>
        <Intro />
        <nav className="contact" aria-label="Contact">
          <a className="button" href={`mailto:${profile.email}`}>Email me</a>
          <a href={profile.cv} download>
            Download CV <span className="file-meta">(PDF, {cvSizeKb} KB)</span>
          </a>
          <a href={profile.github}>GitHub</a>
          <a href={profile.linkedin}>LinkedIn</a>
        </nav>
      </header>

      <section className="section" aria-labelledby="projects-title">
        <h2 id="projects-title">Projects</h2>

        <article id={featured.id} className="project project-featured">
          <h3>{featured.title}</h3>
          <p className="summary">{featured.summary}</p>
          <figure className="shot">
            <img
              src="/images/doccite-answer.webp"
              alt="DocCite answering a question about vacation days, with two quotes from two different documents and their page numbers"
              width={1600}
              height={813}
            />
            <figcaption>
              One question, answered from two documents. Each quote shows its file and page.
            </figcaption>
          </figure>
          <ul className="details">
            {featured.details.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
          <p className="stack">Built with {featured.stack}.</p>
          <a className="repo" href={featured.repo}>See the code on GitHub</a>
        </article>

        <div className="project-grid">
        {others.map((p) => (
          <article key={p.id} id={p.id} className="project">
            <h3>{p.title}</h3>
            <p className="summary">{p.summary}</p>
            <ul className="details">
              {p.details.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
            <p className="stack">Built with {p.stack}.</p>
            <a className="repo" href={p.repo}>See the code on GitHub</a>
          </article>
        ))}
        </div>
      </section>

      <section className="section" aria-labelledby="skills-title">
        <h2 id="skills-title">Skills</h2>
        <dl className="skills">
          {skills.map((s) => (
            <div key={s.area} className="skill-row">
              <dt>{s.area}</dt>
              <dd>{s.items}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="section" aria-labelledby="education-title">
        <h2 id="education-title">Education</h2>
        <ul className="education">
          {education.map((e) => (
            <li key={e.degree}>
              <p className="degree">{e.degree}</p>
              <p>{e.school}</p>
              <p className="muted">
                {e.years}. {e.note}.
              </p>
            </li>
          ))}
        </ul>
        <p className="languages">{languages}</p>
      </section>

      <footer className="footer">
        <h2>Get in touch</h2>
        <p>
          The fastest way to reach me is by email at{" "}
          <a href={`mailto:${profile.email}`}>{profile.email}</a>. You can also find me on{" "}
          <a href={profile.linkedin}>LinkedIn</a> and <a href={profile.github}>GitHub</a>.
        </p>
      </footer>
    </main>
  );
}
