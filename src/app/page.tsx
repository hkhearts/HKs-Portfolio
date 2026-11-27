"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import {
  personalInfo, education, internships,
  skillCategories, flagshipProjects, allProjects,
  certificates, hackathonDetails, stats, extraCurricular,
} from "@/data/resume";

export default function Home() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current; if (!cursor) return;
    const move = (e: MouseEvent) => { cursor.style.left = e.clientX+"px"; cursor.style.top = e.clientY+"px"; };
    document.addEventListener("mousemove", move);
    const portrait = document.querySelector(".portrait-img");
    const on  = () => cursor.classList.add("hover-active");
    const off = () => cursor.classList.remove("hover-active");
    const ion = () => cursor.classList.add("image-hover");
    const ioff= () => cursor.classList.remove("image-hover");
    document.querySelectorAll(".ie").forEach(el => {
      el.addEventListener("mouseenter", on); el.addEventListener("mouseleave", off);
    });
    portrait?.addEventListener("mouseenter", ion);
    portrait?.addEventListener("mouseleave", ioff);
    const obs = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) e.target.classList.add("reveal-active");
      else e.target.classList.remove("reveal-active");
    }), { threshold: 0.06 });
    document.querySelectorAll(".reveal-left,.reveal-right,.reveal-up,.reveal-scale").forEach(el => obs.observe(el));
    return () => {
      document.removeEventListener("mousemove", move);
      document.querySelectorAll(".ie").forEach(el => {
        el.removeEventListener("mouseenter", on); el.removeEventListener("mouseleave", off);
      });
      portrait?.removeEventListener("mouseenter", ion);
      portrait?.removeEventListener("mouseleave", ioff);
      obs.disconnect();
    };
  }, []);

  const statsx4 = [...stats, ...stats, ...stats, ...stats];
  const flagColors = ["blue", "red", "black", "red", "blue", "black", "blue", "red"] as const;
  const topHacks = hackathonDetails.slice(0, 6);
  const featuredCerts = certificates.slice(0, 6);

  return (
    <>
      <div id="custom-cursor" ref={cursorRef} />

      {/* HEADER / NAVIGATION */}
      <header className="header ie">
        <Link href="/" className="header-logo ie" style={{ textDecoration: "none", color: "inherit" }}>
          HK Hearts
        </Link>
        <nav className="header-nav">
          <a href="#about" className="ie">About</a>
          <a href="#work" className="ie">Work</a>
          <Link href="/projects" className="ie">Projects</Link>
          <a href="#experience" className="ie">Experience</a>
          <a href="#skills" className="ie">Skills</a>
          <a href="#certificates" className="ie">Certs</a>
          <a href="#contact" className="ie">Contact</a>
          <a href="/resume/Hari_Krishnan_C_Resume.pdf" target="_blank" rel="noopener noreferrer" className="ie resume-link">Resume</a>
        </nav>
        <div style={{ fontSize: ".8rem", fontWeight: 700, opacity: .5, textTransform: "uppercase", letterSpacing: "1px" }}>
          {personalInfo.location}
        </div>
      </header>

      {/* HERO */}
      <section className="hero">
        <div className="hero-main">
          <img src="/hero.png" alt="Hari Krishnan Portrait" className="portrait-img ie" />
          <div className="hero-content">
            <h1 className="hero-title ie">Engineering<br />Immersive<br /><span>Worlds.</span></h1>
            <p className="hero-tagline ie">{personalInfo.tagline}</p>
            <div className="hero-badges">
              {personalInfo.roles.map(r => (
                <span className="hero-badge ie" key={r}>{r}</span>
              ))}
            </div>
            <div className="hero-actions">
              <a href="#work" className="hero-action-btn primary ie">Explore Projects ↓</a>
              <Link href="/resume" className="hero-action-btn ie">View Resume ↗</Link>
              <a href="#contact" className="hero-action-btn ie">Contact Me →</a>
            </div>
          </div>
        </div>
        <a href="#about" className="scroll-cta ie">Explore Developer Profile ↓</a>
      </section>

      {/* STATS TICKER */}
      <div className="stats-bar">
        <div className="stats-track">
          {statsx4.map((s, i) => (
            <div className="stat-item" key={i}>
              <span className="stat-value">{s.value}</span>
              <span className="stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ABOUT / DEVELOPER PROFILE */}
      <div className="section-title-bar reveal-left" id="about">Developer Profile</div>
      <section className="about-grid reveal-left">
        <div className="about-main">
          <div className="about-lead ie">
            {personalInfo.summary}
          </div>
          <p className="about-body ie">
            {personalInfo.about}
          </p>
          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginTop: ".5rem" }}>
            <a href="#work" className="hero-action-btn primary ie">View Flagship Work ↓</a>
            <a href={personalInfo.itch} target="_blank" rel="noopener noreferrer" className="hero-action-btn ie">Itch.io Games ↗</a>
            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="hero-action-btn ie">GitHub Repos ↗</a>
            <a href={personalInfo.youtube} target="_blank" rel="noopener noreferrer" className="hero-action-btn ie">YouTube Channel ↗</a>
          </div>
        </div>
        <div className="about-sidebar">
          <div className="about-spec-list">
            <div className="about-spec-item">
              <div className="about-spec-label">Core Specialization</div>
              <div className="about-spec-val">XR, Game Dev &amp; Spatial Computing</div>
            </div>
            <div className="about-spec-item">
              <div className="about-spec-label">Primary Stack</div>
              <div className="about-spec-val">Unity 3D · C# · WebXR · Meta XR SDK · AR Foundation</div>
            </div>
            <div className="about-spec-item">
              <div className="about-spec-label">Professional Experience</div>
              <div className="about-spec-val">1 Year Junior Developer at 4Friends · Sairam Incubator · Magnion</div>
            </div>
            <div className="about-spec-item">
              <div className="about-spec-label">R&amp;D Center &amp; Innovation</div>
              <div className="about-spec-val">
                <a href="https://hkhearts.github.io/RIT-XR-R-D-Center/" target="_blank" rel="noopener noreferrer" style={{ color: "var(--red)", textDecoration: "underline", fontWeight: 800 }}>
                  RIT XR R&amp;D Center ↗
                </a>
              </div>
            </div>
            <div className="about-spec-item">
              <div className="about-spec-label">Target Hardware &amp; Runtimes</div>
              <div className="about-spec-val">Meta Quest 3 (72 FPS) · WebXR Browsers · Android · Multi-Screen Simulators</div>
            </div>
            <div className="about-spec-item">
              <div className="about-spec-label">Digital Twin &amp; Simulation</div>
              <div className="about-spec-val">Industrial Disaster Management · Home Telemetry · Energy Systems</div>
            </div>
          </div>
        </div>
      </section>

      {/* FLAGSHIP PROJECTS */}
      <div className="section-title-bar reveal-right" id="work">Featured Projects — XR, Game Dev &amp; Simulations</div>
      <div className="flagship-grid reveal-right">
        {flagshipProjects.map((p, i) => (
          <div key={p.slug} className={`flagship-cell ie ${flagColors[i % 8]} ${i < 2 ? "big" : ""}`}>
            <div className="flagship-cell-inner">
              <div className="flagship-num">0{i+1} · {p.year} — {p.category}</div>
              <Link href={`/projects/${p.slug}`} style={{ textDecoration: "none", color: "inherit" }}>
                <div className="flagship-name">{p.name}</div>
              </Link>
              <div className="flagship-desc">{p.description}</div>
              <div className="flagship-tech">
                {p.tech.split(", ").map(t => (
                  <span className="flagship-tag" key={t}>{t}</span>
                ))}
              </div>
              <div className="flagship-links">
                <Link href={`/projects/${p.slug}`} className="flagship-link-btn ie">
                  <span>Details ↗</span>
                </Link>
                {p.playStore && (
                  <a href={p.playStore} target="_blank" rel="noopener noreferrer" className="flagship-link-btn ie">
                    <span>Play Store ↗</span>
                  </a>
                )}
                {p.itch && (
                  <a href={p.itch} target="_blank" rel="noopener noreferrer" className="flagship-link-btn ie">
                    <span>Itch.io ↗</span>
                  </a>
                )}
                {p.repo && (
                  <a href={p.repo} target="_blank" rel="noopener noreferrer" className="flagship-link-btn ie">
                    <span>GitHub ↗</span>
                  </a>
                )}
                {p.demo && (
                  <a href={p.demo} target="_blank" rel="noopener noreferrer" className="flagship-link-btn ie">
                    <span>Live Demo ↗</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* CLOTHESLINE ALL PROJECTS */}
      <div className="section-title-bar reveal-left">All Projects — On The Line ({allProjects.length} Works)</div>
      <section className="clothesline-section reveal-scale">
        <div className="clothesline-wrapper">
          <div className="rope-line" />
          <div className="clothesline-scroll">
            {allProjects.map((p, i) => (
              <Link href={`/projects/${p.slug}`} key={p.slug} style={{ textDecoration: "none", color: "inherit" }}>
                <article className="cloth-card ie">
                  <div className="cloth-pin" />
                  <div className="cloth-year">{p.year} — {p.category}</div>
                  <div className="cloth-title">{p.name}</div>
                  <div className="cloth-desc">{p.description}</div>
                  <div className="cloth-tags">
                    {p.tech.split(", ").slice(0, 3).map(t => (
                      <span className="cloth-tag" key={t}>{t}</span>
                    ))}
                  </div>
                  <div className="cloth-num">{String(i+1).padStart(2, "0")}</div>
                </article>
              </Link>
            ))}
          </div>
        </div>
        <div style={{ padding: "1rem 2.5rem", borderTop: "var(--border)", display: "flex", justifyContent: "flex-end" }}>
          <Link href="/projects" className="contact-btn ie" style={{ textDecoration: "none" }}>
            <span>Explore All {allProjects.length} Projects Gallery →</span>
          </Link>
        </div>
      </section>

      {/* EXPERIENCE */}
      <div className="section-title-bar reveal-left bordered-top" id="experience">Professional Experience</div>
      <div className="timeline-grid reveal-left">
        {/* TRUSTGRID.AI experience commented out from the home page experience section */}
        {internships
          .filter((it) => it.org !== "TRUSTGRID.AI")
          .map((it, i) => (
          <div className="timeline-item ie" key={i}>
            <div className="t-role" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: ".5rem" }}>
              <span>
                {it.title}
                {it.link && (
                  <a href={it.link} target="_blank" rel="noopener noreferrer"
                    style={{ marginLeft: "10px", textDecoration: "none", color: "var(--red)", fontSize: ".8rem", fontWeight: 900 }}>
                    ↗ Offer Letter
                  </a>
                )}
              </span>
              {it.employmentType && (
                <span style={{ fontSize: ".65rem", fontWeight: 900, textTransform: "uppercase", letterSpacing: "1px", padding: ".2rem .55rem", border: "1.5px solid currentColor", opacity: .7 }}>
                  {it.employmentType}
                </span>
              )}
            </div>
            <div className="t-company">{it.org}</div>
            <div className="t-meta">{it.from} → {it.to} · {it.location} · {it.mode}</div>
            {it.description && <div className="t-desc" style={{ marginBottom: ".75rem" }}>{it.description}</div>}
            {it.highlights && it.highlights.length > 0 && (
              <ul className="timeline-highlights">
                {it.highlights.map((h, hIdx) => (
                  <li key={hIdx}>{h}</li>
                ))}
              </ul>
            )}
            {it.technologies && it.technologies.length > 0 && (
              <div style={{ display: "flex", flexWrap: "wrap", gap: ".35rem", marginTop: ".9rem" }}>
                {it.technologies.map(t => (
                  <span key={t} style={{ fontSize: ".65rem", fontWeight: 800, padding: ".2rem .5rem", border: "1.5px solid var(--text)", textTransform: "uppercase", letterSpacing: ".5px", background: "rgba(255,255,255,.6)" }}>
                    {t}
                  </span>
                ))}
              </div>
            )}
            {it.connectedProjects && it.connectedProjects.length > 0 && (
              <div className="exp-connected-wrap">
                <div className="exp-connected-label">Associated Projects &amp; Work:</div>
                <div className="exp-project-pills">
                  {it.connectedProjects.map(cp => (
                    <Link href={`/projects/${cp.slug}`} key={cp.slug} className="exp-project-pill ie">
                      <span>{cp.name} ↗</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* EDUCATION */}
      <div className="section-title-bar reveal-right">Education</div>
      <div className="grid-3 reveal-right">
        {education.map((e, i) => (
          <div key={i} className={`gcell ie ${["black", "red", "blue"][i % 3]}`}>
            <div className="gcell-inner">
              <div className="gcell-title" style={{ fontSize: "1.4rem" }}>{e.degree}</div>
              <div className="gcell-desc">{e.institution}<br />{e.score} · {e.duration}</div>
            </div>
          </div>
        ))}
      </div>

      {/* SKILLS SECTION */}
      <div className="section-title-bar reveal-up" id="skills">Technical Arsenal</div>
      <div className="skills-cat-grid reveal-up">
        {skillCategories.map((cat, i) => (
          <div key={i} className="skills-cat-block ie">
            <div className="skills-cat-title">{cat.title}</div>
            <div className="skills-pill-wrap">
              {cat.skills.map(sk => (
                <span className="skills-pill ie" key={sk}>{sk}</span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* HACKATHONS & HONORS PREVIEW */}
      <div className="section-title-bar reveal-right" id="hackathons">
        Honors &amp; Hackathon Chronicle
        <Link href="/hackathons" style={{ marginLeft: "2rem", fontSize: "1rem", fontWeight: 700, textDecoration: "none", color: "var(--red)", letterSpacing: "1px", textTransform: "uppercase" }}>
          View All →
        </Link>
      </div>
      <div className="hack-table reveal-right">
        <div className="hack-header">
          <span>Event</span><span>Organiser</span><span>Year</span><span style={{ textAlign: "right" }}>Result</span>
        </div>
        {topHacks.map((h, i) => (
          <Link key={i} href={`/hackathons/${h.slug}`} className="hack-row clickable ie">
            <div className="hack-name">{h.name} ↗</div>
            <div className="hack-org">{h.organizer}</div>
            <div className="hack-year">{h.year}</div>
            <div className={`hack-award ${h.award.includes("Runner") || h.award.includes("1st") || h.award === "First Place" ? "winner" : h.award === "Finalist" ? "finalist" : ""}`}>
              {h.award}
            </div>
          </Link>
        ))}
      </div>

      {/* CERTIFICATES PREVIEW */}
      <div className="section-title-bar reveal-left" id="certificates">
        Certifications
        <Link href="/certificates" style={{ marginLeft: "2rem", fontSize: "1rem", fontWeight: 700, textDecoration: "none", color: "var(--blue)", letterSpacing: "1px", textTransform: "uppercase" }}>
          View All ({certificates.length}) →
        </Link>
      </div>
      <div className="cert-grid reveal-left">
        {featuredCerts.map((c, i) => (
          <div key={i} className="cert-card ie">
            <div className="cert-img-wrap">
              <img src={`/certificates/${c.folder}/${c.file}`} alt={c.name} loading="lazy" />
            </div>
            <div className="cert-info">
              <div className="cert-name">{c.name}</div>
              <div className="cert-issuer">{c.issuer} · {c.year}</div>
              {c.grade && <div className="cert-grade">{c.grade}</div>}
            </div>
          </div>
        ))}
      </div>

      {/* BEYOND CODE */}
      <div className="section-title-bar reveal-right">Beyond Code</div>
      <div className="grid-4 reveal-right">
        {extraCurricular.map((ec, i) => (
          <div key={i} className={`gcell ie ${["red", "blue", "black", "red"][i % 4]}`}>
            <div className="gcell-inner">
              <div className="gcell-title" style={{ fontSize: "1.3rem" }}>{ec.domain}</div>
              <div className="gcell-desc">{ec.activities.slice(0, 2).join(" · ")}</div>
              {ec.achievements.length > 0 && (
                <div style={{ fontSize: ".75rem", marginTop: ".5rem", opacity: .7, fontWeight: 700 }}>
                  {ec.achievements[0]}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* CONTACT */}
      <section className="contact-section reveal-up" id="contact">
        <h2 className="contact-heading ie">Let&apos;s<br />Build<br /><span>Together</span></h2>
        <div className="contact-row">
          <a href={`mailto:${personalInfo.email}`} className="contact-btn ie"><span>Email</span></a>
          <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="contact-btn ie"><span>GitHub</span></a>
          <a href={personalInfo.itch} target="_blank" rel="noopener noreferrer" className="contact-btn ie"><span>Itch.io</span></a>
          <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="contact-btn blue-btn ie"><span>LinkedIn</span></a>
          <a href={personalInfo.youtube} target="_blank" rel="noopener noreferrer" className="contact-btn ie"><span>YouTube</span></a>
          <a href={`tel:${personalInfo.phone}`} className="contact-btn ie"><span>Call</span></a>
        </div>
      </section>

      <footer className="footer">
        <div>© 2026 Hari Krishnan C · XR &amp; Game Developer</div>
        <div>Sivakasi &amp; Rajapalayam, Tamil Nadu</div>
      </footer>
    </>
  );
}
