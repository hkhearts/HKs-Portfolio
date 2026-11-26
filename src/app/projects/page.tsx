"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { allProjects, projectCategories } from "@/data/resume";

export default function ProjectsPage() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState("All");

  useEffect(() => {
    const cursor = cursorRef.current; if (!cursor) return;
    const move = (e: MouseEvent) => { cursor.style.left = e.clientX+"px"; cursor.style.top = e.clientY+"px"; };
    document.addEventListener("mousemove", move);
    const els = document.querySelectorAll(".ie");
    const on = () => cursor.classList.add("hover-active");
    const off= () => cursor.classList.remove("hover-active");
    els.forEach(el => { el.addEventListener("mouseenter", on); el.addEventListener("mouseleave", off); });
    return () => {
      document.removeEventListener("mousemove", move);
      els.forEach(el => { el.removeEventListener("mouseenter", on); el.removeEventListener("mouseleave", off); });
    };
  }, []);

  const filtered = active === "All" ? allProjects : allProjects.filter(p => p.category === active);
  const colors = ["blue", "black", "red", "blue", "black", "red"] as const;

  return (
    <>
      <div id="custom-cursor" ref={cursorRef} />
      <header className="header ie">
        <Link href="/" className="header-logo ie" style={{ textDecoration: "none", color: "inherit" }}>
          HK Hearts
        </Link>
        <nav className="header-nav">
          <Link href="/" className="ie">← Home</Link>
          <Link href="/hackathons" className="ie">Hackathons</Link>
          <Link href="/certificates" className="ie">Certs</Link>
          <a href="/resume/Hari_Krishnan_C_Resume.pdf" target="_blank" rel="noopener noreferrer" className="ie resume-link">Resume</a>
        </nav>
        <div style={{ fontSize: ".8rem", fontWeight: 700, opacity: .5, textTransform: "uppercase", letterSpacing: "1px" }}>
          Projects
        </div>
      </header>

      <div style={{ paddingTop: "72px" }}>
        <div className="section-title-bar" style={{ borderBottom: "var(--border)" }}>
          Projects &amp; Experiences — {filtered.length} Works
        </div>

        {/* CATEGORY TABS */}
        <div style={{ display: "flex", flexWrap: "wrap", borderBottom: "var(--border)", background: "var(--bg)" }}>
          {projectCategories.map(cat => (
            <button key={cat} onClick={() => setActive(cat)}
              className="ie"
              style={{
                padding: "1rem 1.5rem", border: "none", background: "none",
                fontFamily: "inherit", fontWeight: 900, fontSize: ".82rem",
                textTransform: "uppercase", letterSpacing: "1px",
                cursor: "none", borderRight: "var(--border)",
                color: active === cat ? "var(--bg)" : "var(--text)",
                backgroundColor: active === cat ? "var(--text)" : "transparent",
                transition: "background .2s, color .2s",
              }}>
              {cat}
            </button>
          ))}
        </div>

        {/* PROJECT GRID */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", borderBottom: "var(--border)" }}>
          {filtered.map((p, i) => (
            <div key={p.slug}
              className={`flagship-cell ie ${colors[i % 6]}`}
              style={{ minHeight: "260px", aspectRatio: "auto", padding: "2.25rem 2rem", justifyContent: "space-between" }}>
              <div className="flagship-cell-inner">
                <div className="flagship-num">
                  {p.year} — {p.category} {p.associatedOrg ? (
                    p.associatedOrgUrl ? (
                      <> · [<a href={p.associatedOrgUrl} target="_blank" rel="noopener noreferrer" style={{ color: "inherit", textDecoration: "underline" }} onClick={(e) => e.stopPropagation()}>{p.associatedOrg} ↗</a>]</>
                    ) : (
                      `· [${p.associatedOrg}]`
                    )
                  ) : ""}
                </div>
                <Link href={`/projects/${p.slug}`} style={{ textDecoration: "none", color: "inherit" }}>
                  <div className="flagship-name" style={{ fontSize: "1.75rem" }}>{p.name}</div>
                </Link>
                <div className="flagship-desc" style={{ fontSize: ".88rem", marginBottom: "1rem" }}>{p.description}</div>
                <div className="flagship-tech" style={{ marginBottom: "1rem" }}>
                  {p.tech.split(", ").map(t => (
                    <span className="flagship-tag" key={t}>{t}</span>
                  ))}
                </div>
              </div>
              <div className="flagship-links" style={{ zIndex: 3, position: "relative" }}>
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
                {p.associatedOrgUrl && p.associatedOrgUrl !== p.demo && (
                  <a href={p.associatedOrgUrl} target="_blank" rel="noopener noreferrer" className="flagship-link-btn ie">
                    <span>{p.associatedOrg || "R&D Center"} ↗</span>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        <footer className="footer">
          <div>© 2026 Hari Krishnan C · XR &amp; Game Developer</div>
          <Link href="/" style={{ textDecoration: "none", color: "inherit" }}>← Return to Home</Link>
        </footer>
      </div>
    </>
  );
}
