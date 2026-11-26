"use client";
import { useEffect, useRef, use } from "react";
import Link from "next/link";
import { allProjects, flagshipProjects } from "@/data/resume";
import { notFound } from "next/navigation";

export default function ProjectDetail({ params }: { params: Promise<{ slug: string }> }) {
  const cursorRef = useRef<HTMLDivElement>(null);
  const { slug } = use(params);
  const project = [...flagshipProjects, ...allProjects].find(p => p.slug === slug);
  if (!project) notFound();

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

  return (
    <>
      <div id="custom-cursor" ref={cursorRef} />
      <header className="header ie">
        <Link href="/" className="header-logo ie" style={{ textDecoration: "none", color: "inherit" }}>
          HK Hearts
        </Link>
        <nav className="header-nav">
          <Link href="/projects" className="ie">← All Projects</Link>
          <Link href="/hackathons" className="ie">Hackathons</Link>
          <a href="/resume/Hari_Krishnan_C_Resume.pdf" target="_blank" rel="noopener noreferrer" className="ie resume-link">Resume</a>
        </nav>
        <div style={{ fontSize: ".8rem", fontWeight: 700, opacity: .5, textTransform: "uppercase", letterSpacing: "1px" }}>
          {project.year}
        </div>
      </header>

      <div style={{ paddingTop: "72px" }}>
        {/* HERO */}
        <div style={{ padding: "5rem 2.5rem 3rem", borderBottom: "var(--border)", background: "var(--bg)" }}>
          <Link href="/projects" className="hack-detail-back ie">← All Projects</Link>
          <div style={{ fontSize: ".75rem", fontWeight: 900, textTransform: "uppercase", letterSpacing: "2px", opacity: .45, marginBottom: ".5rem" }}>
            {project.year} — {project.category} {project.associatedOrg ? (
              project.associatedOrgUrl ? (
                <> · [<a href={project.associatedOrgUrl} target="_blank" rel="noopener noreferrer" style={{ color: "inherit", textDecoration: "underline" }}>{project.associatedOrg} ↗</a>]</>
              ) : (
                `· [${project.associatedOrg}]`
              )
            ) : ""}
          </div>
          <div style={{ fontSize: "clamp(2rem,6vw,4.5rem)", fontWeight: 900, textTransform: "uppercase", letterSpacing: "-.04em", lineHeight: .92, marginBottom: "1.5rem" }}>
            {project.name}
          </div>
          <p style={{ fontSize: "1.2rem", fontWeight: 500, maxWidth: "750px", lineHeight: 1.6, opacity: .85, marginBottom: "2rem" }}>
            {project.description}
          </p>

          <div style={{ display: "flex", flexWrap: "wrap", gap: ".5rem", marginBottom: "2.5rem" }}>
            {project.tech.split(", ").map(t => (
              <span key={t} style={{ padding: ".4rem .9rem", border: "var(--border)", fontWeight: 800, fontSize: ".75rem", textTransform: "uppercase", letterSpacing: "1px", background: "#fff" }}>
                {t}
              </span>
            ))}
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem", alignItems: "center" }}>
            {project.playStore && (
              <a href={project.playStore} target="_blank" rel="noopener noreferrer" className="contact-btn ie" style={{ textDecoration: "none", backgroundColor: "#01875f", color: "#fff", borderColor: "#01875f" }}>
                <span>Get on Google Play ↗</span>
              </a>
            )}
            {project.itch && (
              <a href={project.itch} target="_blank" rel="noopener noreferrer" className="contact-btn ie" style={{ textDecoration: "none" }}>
                <span>Play on Itch.io ↗</span>
              </a>
            )}
            {project.repo && (
              <a href={project.repo} target="_blank" rel="noopener noreferrer" className="contact-btn blue-btn ie" style={{ textDecoration: "none" }}>
                <span>View on GitHub ↗</span>
              </a>
            )}
            {project.demo && (
              <a href={project.demo} target="_blank" rel="noopener noreferrer" className="contact-btn ie" style={{ textDecoration: "none" }}>
                <span>Live Demo ↗</span>
              </a>
            )}
            {project.associatedOrgUrl && project.associatedOrgUrl !== project.demo && (
              <a href={project.associatedOrgUrl} target="_blank" rel="noopener noreferrer" className="contact-btn ie" style={{ textDecoration: "none" }}>
                <span>{project.associatedOrg || "R&D Center"} ↗</span>
              </a>
            )}
          </div>
        </div>

        {/* TECHNICAL HIGHLIGHTS */}
        {project.highlights && project.highlights.length > 0 && (
          <>
            <div className="section-title-bar" style={{ borderTop: "var(--border)" }}>Engineering Highlights</div>
            <div style={{ padding: "2.5rem 2.5rem", borderBottom: "var(--border)", background: "#fff" }}>
              <ul style={{ listStyleType: "none", display: "flex", flexDirection: "column", gap: "1rem", maxWidth: "800px" }}>
                {project.highlights.map((h, i) => (
                  <li key={i} style={{ display: "flex", alignItems: "flex-start", gap: "1rem", fontSize: "1.05rem", lineHeight: 1.6, fontWeight: 500 }}>
                    <span style={{ display: "inline-block", width: "8px", height: "8px", background: "var(--red)", marginTop: "10px", flexShrink: 0 }} />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </>
        )}

        {/* IMAGES if any */}
        {project.images && project.images.length > 0 && (
          <>
            <div className="section-title-bar" style={{ borderTop: "var(--border)" }}>Project Visuals &amp; Media</div>
            <div className="hack-photo-grid">
              {project.images.map((img, i) => (
                <div className="hack-photo-cell" key={i}>
                  <img src={img} alt={`${project.name} — ${i+1}`} loading="lazy" />
                </div>
              ))}
            </div>
          </>
        )}

        {/* NAV */}
        <div style={{ display: "flex", justifyContent: "space-between", padding: "2rem 2.5rem", borderTop: "var(--border)" }}>
          <Link href="/projects" className="contact-btn ie" style={{ textDecoration: "none" }}>
            <span>← All Projects</span>
          </Link>
          <Link href="/" className="contact-btn ie" style={{ textDecoration: "none" }}>
            <span>Home Portfolio →</span>
          </Link>
        </div>

        <footer className="footer">
          <div>© 2026 Hari Krishnan C · XR &amp; Game Developer</div>
          <Link href="/" style={{ textDecoration: "none", color: "inherit" }}>← Portfolio</Link>
        </footer>
      </div>
    </>
  );
}
