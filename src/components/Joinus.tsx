import { useEffect, useRef } from "react";

export default function JoinUs() {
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
    <section id="join" style={{ background: "var(--bg2)", padding: "100px 0 80px" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 2rem" }}>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: "10px", letterSpacing: "3px", color: "var(--green2)", textTransform: "uppercase", marginBottom: "12px", opacity: 0.8 }}>
          <span style={{ color: "var(--green1)" }}>// </span>careers
        </div>
        <h2 style={{ fontFamily: "var(--font-mono)", fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 700, color: "var(--green3)", lineHeight: 1.1, letterSpacing: "-1px" }}>
          Join <span style={{ color: "var(--green2)" }}>Terminal 71</span>
        </h2>

        <p style={{ fontFamily: "var(--font-mono)", fontSize: "13px", color: "var(--muted)", marginTop: "1rem", maxWidth: "560px", lineHeight: 1.9 }}>
          We're building something meaningful. If you're passionate about clean code, thoughtful design, or growing a technology company — we want to hear from you.
        </p>

        <div ref={ref} className="fade-up" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem", marginTop: "2.5rem" }}>
          {/* Open Positions */}
          <div style={{ background: "var(--bg3)", border: "1px solid var(--border)", borderRadius: "4px", padding: "2.4rem", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "2px", background: "linear-gradient(90deg, var(--green2), transparent)" }} />
            <span style={{ fontSize: "28px", marginBottom: "1.2rem", display: "block" }}>💼</span>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "18px", fontWeight: 700, color: "var(--green3)", letterSpacing: "-0.5px", marginBottom: "10px" }}>Open Positions</div>
            <p style={{ fontFamily: "var(--font-mono)", fontSize: "12px", color: "var(--muted)", lineHeight: 1.9, marginBottom: "1.5rem" }}>
              We're actively looking for driven individuals to join our core team. We value curiosity, ownership, and the ability to ship quality work independently.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "1.5rem" }}>
              {["Frontend Developer", "Backend Developer", "UI/UX Designer", "DevOps Engineer", "Marketing Specialist"].map((r) => (
                <span key={r} style={{ fontFamily: "var(--font-mono)", fontSize: "10px", color: "var(--green3)", background: "rgba(40,90,72,0.2)", border: "1px solid var(--border)", padding: "4px 10px", borderRadius: "2px" }}>{r}</span>
              ))}
            </div>
            <a
              href="mailto:terminal71corp@gmail.com?subject=Job Application"
              style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "12px 28px", background: "var(--green2)", color: "var(--bg)", fontFamily: "var(--font-mono)", fontSize: "12px", fontWeight: 700, letterSpacing: "1px", textDecoration: "none", borderRadius: "2px", transition: "background 0.2s" }}
              onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.background = "var(--green3)"}
              onMouseLeave={e => (e.currentTarget as HTMLAnchorElement).style.background = "var(--green2)"}
            >
              apply now →
            </a>
          </div>

          {/* Open Source */}
          <div style={{ background: "var(--bg3)", border: "1px solid var(--border)", borderRadius: "4px", padding: "2.4rem", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "2px", background: "linear-gradient(90deg, var(--green2), transparent)" }} />
            <span style={{ fontSize: "28px", marginBottom: "1.2rem", display: "block" }}>⚡</span>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "18px", fontWeight: 700, color: "var(--green3)", letterSpacing: "-0.5px", marginBottom: "10px" }}>Open-Source Contributors</div>
            <p style={{ fontFamily: "var(--font-mono)", fontSize: "12px", color: "var(--muted)", lineHeight: 1.9, marginBottom: "1.5rem" }}>
              Love building in the open? We welcome contributors to our public repositories. Good first issues are tagged and ready — dive in anytime.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "1.5rem" }}>
              {["Bug Fixes", "Feature Requests", "Documentation", "Code Review", "Testing"].map((r) => (
                <span key={r} style={{ fontFamily: "var(--font-mono)", fontSize: "10px", color: "var(--green3)", background: "rgba(40,90,72,0.2)", border: "1px solid var(--border)", padding: "4px 10px", borderRadius: "2px" }}>{r}</span>
              ))}
            </div>
            <a
              href="https://github.com/terminal71"
              target="_blank"
              rel="noreferrer"
              style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "12px 28px", background: "transparent", color: "var(--green2)", fontFamily: "var(--font-mono)", fontSize: "12px", fontWeight: 700, letterSpacing: "1px", textDecoration: "none", border: "1px solid var(--green1)", borderRadius: "2px", transition: "border-color 0.2s, color 0.2s" }}
              onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.borderColor = "var(--green2)"; (e.currentTarget as HTMLAnchorElement).style.color = "var(--green3)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.borderColor = "var(--green1)"; (e.currentTarget as HTMLAnchorElement).style.color = "var(--green2)"; }}
            >
              view repositories
            </a>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #join .fade-up { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}