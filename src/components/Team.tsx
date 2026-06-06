import { useEffect, useRef } from "react";

const founders = [
  { role: "chief executive officer", name: "Mark Andrew Aquino", gh: "aquinomark217", ghUrl: "https://github.com/aquinomark217" },
  { role: "chief technology officer", name: "Rafael Luis Oli", gh: "IzanamiiDevv", ghUrl: "https://github.com/IzanamiiDevv" },
  { role: "project manager", name: "Krey Francisco", gh: null, ghUrl: null },
  { role: "lead marketing", name: "Dexter Paniza", gh: null, ghUrl: null },
];

export default function Team() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.12 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="team" style={{ background: "var(--bg2)", padding: "100px 0 80px" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 2rem" }}>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: "10px", letterSpacing: "3px", color: "var(--green2)", textTransform: "uppercase", marginBottom: "12px", opacity: 0.8 }}>
          <span style={{ color: "var(--green1)" }}>// </span>the team
        </div>
        <h2 style={{ fontFamily: "var(--font-mono)", fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 700, color: "var(--green3)", lineHeight: 1.1, letterSpacing: "-1px" }}>
          Who's <span style={{ color: "var(--green2)" }}>behind it</span>
        </h2>

        <div
          ref={ref}
          className="fade-up"
          style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: "1.5rem", marginTop: "3rem" }}
        >
          {founders.map((f) => (
            <div
              key={f.name}
              style={{
                background: "var(--bg3)",
                border: "1px solid var(--border)",
                borderRadius: "4px",
                padding: "1.8rem",
                transition: "border-color 0.2s",
              }}
              onMouseEnter={e => (e.currentTarget as HTMLDivElement).style.borderColor = "var(--green2)"}
              onMouseLeave={e => (e.currentTarget as HTMLDivElement).style.borderColor = "var(--border)"}
            >
              <div style={{ fontFamily: "var(--font-mono)", fontSize: "9px", color: "var(--green2)", letterSpacing: "2px", textTransform: "uppercase", marginBottom: "8px" }}>{f.role}</div>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: "16px", fontWeight: 700, color: "var(--green3)", marginBottom: "10px", letterSpacing: "-0.3px" }}>{f.name}</div>
              {f.gh ? (
                <a
                  href={f.ghUrl!}
                  target="_blank"
                  rel="noreferrer"
                  style={{ fontFamily: "var(--font-mono)", fontSize: "10px", color: "var(--muted)", textDecoration: "none", letterSpacing: "0.3px", display: "flex", alignItems: "center", gap: "5px", transition: "color 0.2s" }}
                  onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.color = "var(--green3)"}
                  onMouseLeave={e => (e.currentTarget as HTMLAnchorElement).style.color = "var(--muted)"}
                >
                  <span style={{ color: "var(--green1)" }}>@</span>{f.gh}
                </a>
              ) : (
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "10px", color: "var(--muted)", cursor: "default" }}>—</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}