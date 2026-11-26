"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import { certificates } from "@/data/resume";

export default function CertificatesPage() {
  const cursorRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const cursor = cursorRef.current; if (!cursor) return;
    const move = (e: MouseEvent) => { cursor.style.left = e.clientX+"px"; cursor.style.top = e.clientY+"px"; };
    document.addEventListener("mousemove", move);
    const els = document.querySelectorAll(".ie");
    const on = () => cursor.classList.add("hover-active");
    const off= () => cursor.classList.remove("hover-active");
    els.forEach(el => { el.addEventListener("mouseenter",on); el.addEventListener("mouseleave",off); });
    return () => {
      document.removeEventListener("mousemove", move);
      els.forEach(el => { el.removeEventListener("mouseenter",on); el.removeEventListener("mouseleave",off); });
    };
  },[]);

  return (
    <>
      <div id="custom-cursor" ref={cursorRef} />
      <header className="header ie">
        <Link href="/" className="header-logo ie" style={{textDecoration:"none",color:"inherit"}}>HK Hearts</Link>
        <nav className="header-nav">
          <Link href="/" className="ie">← Home</Link>
          <Link href="/projects" className="ie">Projects</Link>
          <a href="/resume/Hari_Krishnan_C_Resume.pdf" target="_blank" rel="noopener noreferrer" className="ie resume-link">Resume</a>
        </nav>
        <div style={{fontSize:".8rem",fontWeight:700,opacity:.5,textTransform:"uppercase",letterSpacing:"1px"}}>Certifications</div>
      </header>

      <div style={{paddingTop:"72px"}}>
        <div className="section-title-bar">Verified Credentials &amp; Certifications — {certificates.length} Total</div>

        <div className="cert-grid">
          {certificates.map((c, i) => (
            <div key={i} className="cert-card ie" style={{cursor:"default"}}>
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

        <footer className="footer">
          <div>© 2026 Hari Krishnan C · XR &amp; Game Developer</div>
          <Link href="/" style={{textDecoration:"none",color:"inherit"}}>← Portfolio</Link>
        </footer>
      </div>
    </>
  );
}
