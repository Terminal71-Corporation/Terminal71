import { useEffect, useRef, useState } from "react";

const services = [
  { num: "01", name: "Custom Web Apps", desc: "Full-stack web applications built from the ground up, tailored to your specific business needs and workflows." },
  { num: "02", name: "Backend API Development", desc: "Robust RESTful and GraphQL APIs with authentication, rate limiting, and production-grade architecture." },
  { num: "03", name: "Modern UI/UX Interfaces", desc: "Pixel-perfect, responsive frontends that prioritize user experience, accessibility, and performance." },
  { num: "04", name: "Admin Dashboards", desc: "Data-rich management panels with real-time updates, analytics, and role-based access control." },
  { num: "05", name: "Secure Web Systems", desc: "Security-first architecture with encryption, audit trails, and compliance considerations built in from day one." },
  { num: "06", name: "Deployment & Maintenance", desc: "CI/CD pipelines, containerized deployments, cloud infrastructure, and ongoing support contracts." },
];

export default function Services() {
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState<string | null>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.12 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="services" style={{ background: "var(--bg)", padding: "100px 0 80px" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 2rem" }}>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: "10px", letterSpacing: "3px", color: "var(--green2)", textTransform: "uppercase", marginBottom: "12px", opacity: 0.8 }}>
          <span style={{ color: "var(--green1)" }}>// </span>what we do
        </div>
        <h2 style={{ fontFamily: "var(--font-mono)", fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 700, color: "var(--green3)", lineHeight: 1.1, letterSpacing: "-1px" }}>
          Our <span style={{ color: "var(--green2)" }}>services</span>
        </h2>

        <div
          ref={ref}
          className="fade-up"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "1px",
            border: "1px solid var(--border)",
            borderRadius: "4px",
            overflow: "hidden",
            marginTop: "3rem",
          }}
        >
          {services.map((s) => (
            <div
              key={s.num}
              onMouseEnter={() => setHovered(s.num)}
              onMouseLeave={() => setHovered(null)}
              style={{
                background: hovered === s.num ? "var(--bg3)" : "var(--bg2)",
                padding: "2rem",
                transition: "background 0.2s",
                position: "relative",
              }}
            >
              {/* Top accent bar */}
              <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "2px", background: "var(--green2)", opacity: hovered === s.num ? 1 : 0, transition: "opacity 0.2s" }} />
              <div style={{ fontFamily: "var(--font-mono)", fontSize: "9px", color: "var(--green1)", letterSpacing: "2px", marginBottom: "8px" }}>{s.num}</div>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: "14px", fontWeight: 700, color: "var(--green3)", marginBottom: "10px", letterSpacing: "-0.3px" }}>{s.name}</div>
              <p style={{ fontFamily: "var(--font-mono)", fontSize: "11px", color: "var(--muted)", lineHeight: 1.8 }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #services .fade-up { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}