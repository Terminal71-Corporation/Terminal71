import { useEffect, useRef } from "react";

export default function About() {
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
    <section id="about" style={{ background: "var(--bg2)", padding: "100px 0 80px" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 2rem" }}>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: "10px", letterSpacing: "3px", color: "var(--green2)", textTransform: "uppercase", marginBottom: "12px", opacity: 0.8 }}>
          <span style={{ color: "var(--green1)" }}>// </span>about
        </div>
        <h2 style={{ fontFamily: "var(--font-mono)", fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 700, color: "var(--green3)", lineHeight: 1.1, letterSpacing: "-1px" }}>
          Who we <span style={{ color: "var(--green2)" }}>are</span>
        </h2>

        <div ref={ref} className="fade-up" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "start", marginTop: "3rem" }}>
          {/* Text */}
          <div>
            {[
              <>Terminal 71 started as a group of <strong style={{ color: "var(--green3)", fontWeight: 500 }}>organized developers</strong> with a shared passion for technology, innovation, and problem-solving.</>,
              <>What began as collaborative freelancing evolved into a <strong style={{ color: "var(--green3)", fontWeight: 500 }}>structured software solutions company</strong> with dedicated leadership and development workflows.</>,
              <>We believe software should not only function properly but also provide <strong style={{ color: "var(--green3)", fontWeight: 500 }}>meaningful experiences, performance, and long-term scalability</strong>.</>,
            ].map((text, i) => (
              <p key={i} style={{ fontFamily: "var(--font-mono)", fontSize: "13px", color: "var(--muted)", lineHeight: 1.9, marginBottom: "1rem" }}>{text}</p>
            ))}

            <ul style={{ listStyle: "none", marginTop: "1.5rem" }}>
              {[
                "Build reliable and modern web applications",
                "Help clients bring their ideas to life",
                "Maintain clean and scalable development practices",
                "Deliver professional and user-focused solutions",
              ].map((item) => (
                <li key={item} style={{ fontFamily: "var(--font-mono)", fontSize: "12px", color: "var(--muted)", padding: "8px 0", borderBottom: "1px solid var(--border2)", display: "flex", alignItems: "flex-start", gap: "10px", lineHeight: 1.6 }}>
                  <span style={{ color: "var(--green2)", flexShrink: 0, marginTop: "1px" }}>→</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Terminal */}
          <div style={{ background: "var(--bg3)", border: "1px solid var(--border)", borderRadius: "6px", overflow: "hidden", fontFamily: "var(--font-mono)", fontSize: "12px" }}>
            <div style={{ background: "var(--bg2)", padding: "10px 14px", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", gap: "6px" }}>
              {[{ bg: "#ff5f56" }, { bg: "#ffbd2e" }, { bg: "var(--green2)" }].map((d, i) => (
                <div key={i} style={{ width: "10px", height: "10px", borderRadius: "50%", background: d.bg }} />
              ))}
              <span style={{ marginLeft: "8px", fontSize: "10px", color: "var(--muted)", letterSpacing: "1px" }}>terminal71 — bash — 80×24</span>
            </div>
            <div style={{ padding: "1.2rem 1.4rem", lineHeight: 2 }}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                <span style={{ color: "var(--green2)" }}>$</span>
                <span style={{ color: "var(--green3)" }}> cat mission.txt</span>
              </div>
              <span style={{ display: "block", paddingLeft: "14px", color: "var(--green3)" }}>// Terminal 71 — IT Solutions</span>
              <span style={{ display: "block", paddingLeft: "14px", color: "var(--muted)" }}>Founded: 2024</span>
              <span style={{ display: "block", paddingLeft: "14px", color: "var(--muted)" }}>Focus: Web & Software Development</span>
              <span style={{ display: "block", paddingLeft: "14px", color: "var(--muted)" }}>Status: <span style={{ color: "var(--green2)" }}>● active</span></span>
              <div style={{ height: "8px" }} />
              <div style={{ display: "flex", gap: "6px" }}>
                <span style={{ color: "var(--green2)" }}>$</span>
                <span style={{ color: "var(--green3)" }}> ls services/</span>
              </div>
              <span style={{ display: "block", paddingLeft: "14px", color: "var(--green1)" }}>web-apps/  apis/  ui-ux/  dashboards/</span>
              <span style={{ display: "block", paddingLeft: "14px", color: "var(--green1)" }}>secure-systems/  deployment/</span>
              <div style={{ height: "8px" }} />
              <div style={{ display: "flex", gap: "6px" }}>
                <span style={{ color: "var(--green2)" }}>$</span>
                <span style={{ color: "var(--green3)" }}> whoami</span>
              </div>
              <span style={{ display: "block", paddingLeft: "14px", color: "var(--green3)" }}>terminal71 [CTO: IzanamiiDevv]</span>
              <div style={{ height: "8px" }} />
              <div style={{ display: "flex", gap: "6px" }}>
                <span style={{ color: "var(--green2)" }}>$</span>
                <span style={{ color: "var(--green3)", borderRight: "1px solid var(--green2)", animation: "blink 1.1s step-end infinite" }}>&nbsp;</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #about .fade-up { grid-template-columns: 1fr !important; gap: 2rem !important; }
        }
      `}</style>
    </section>
  );
}