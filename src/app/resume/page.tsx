"use client";
import { Suspense, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

const RESUME_ROLES = [
  {
    id: "xr",
    tab: "XR / Game Dev",
    title: "XR & Game Developer",
    pdf: "/resume/Hari_Krishnan_C_Resume.pdf",
    downloadName: "Hari_Krishnan_C_Resume.pdf",
  },
  {
    id: "fde",
    tab: "FDE",
    title: "Forward Deployed Engineer & Software Developer",
    pdf: "/resume/Hari_Krishnan_C_Software_Developer_Resume_5.pdf",
    downloadName: "Hari_Krishnan_C_Software_Developer_Resume_5.pdf",
  },
] as const;

type ResumeRoleId = (typeof RESUME_ROLES)[number]["id"];

function ResumePageContent() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [selectedRole, setSelectedRole] = useState<ResumeRoleId | null>(null);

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

  const roleParam = searchParams.get("role");
  const activeRole: ResumeRoleId =
    selectedRole ?? (roleParam === "fde" || roleParam === "xr" ? roleParam : "xr");
  const activeResume = RESUME_ROLES.find((role) => role.id === activeRole) ?? RESUME_ROLES[0];

  const handleSelectRole = (roleId: ResumeRoleId) => {
    setSelectedRole(roleId);
    router.replace(`${pathname}?role=${roleId}`, { scroll: false });
  };

  return (
    <>
      <div id="custom-cursor" ref={cursorRef} />
      <header className="header ie">
        <Link href="/" className="header-logo ie" style={{textDecoration:"none",color:"inherit"}}>HK Hearts</Link>
        <nav className="header-nav">
          <Link href="/" className="ie">← Back</Link>
          <a href={activeResume.pdf} target="_blank" rel="noopener noreferrer" className="ie resume-link">Open &amp; Print PDF</a>
        </nav>
        <div style={{fontSize:".8rem",fontWeight:700,opacity:.5,textTransform:"uppercase",letterSpacing:"1px"}}>Resume · {activeResume.tab}</div>
      </header>

      <div className="resume-page">
        <div className="section-title-bar" style={{borderBottom:"var(--border)"}}>
          Hari Krishnan C — Resume
          <a href={activeResume.pdf} download={activeResume.downloadName}
            style={{marginLeft:"2rem",fontSize:"1rem",fontWeight:700,textDecoration:"none",color:"var(--red)",letterSpacing:"1px"}}>
            ↓ Download PDF
          </a>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", borderBottom: "var(--border)", background: "var(--bg)" }}>
          {RESUME_ROLES.map((role) => {
            const isActive = activeRole === role.id;
            return (
              <button
                key={role.id}
                type="button"
                onClick={() => handleSelectRole(role.id)}
                className="ie"
                aria-pressed={isActive}
                style={{
                  padding: "1rem 1.5rem",
                  border: "none",
                  borderRight: "var(--border)",
                  fontFamily: "inherit",
                  fontWeight: 900,
                  fontSize: ".82rem",
                  textTransform: "uppercase",
                  letterSpacing: "1px",
                  cursor: "none",
                  color: isActive ? "var(--bg)" : "var(--text)",
                  backgroundColor: isActive ? "var(--text)" : "transparent",
                  transition: "background .2s, color .2s",
                }}
              >
                {role.tab}
              </button>
            );
          })}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: ".75rem 1.5rem",
              fontSize: ".78rem",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "1px",
              opacity: 0.6,
            }}
          >
            Role: {activeResume.title}
          </div>
        </div>

        <iframe
          key={activeResume.id}
          src={activeResume.pdf}
          className="resume-frame"
          title={`Hari Krishnan Resume — ${activeResume.tab}`}
        />
      </div>
    </>
  );
}

export default function ResumePage() {
  return (
    <Suspense fallback={null}>
      <ResumePageContent />
    </Suspense>
  );
}
