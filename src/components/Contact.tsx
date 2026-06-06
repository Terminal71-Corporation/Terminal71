import { useEffect, useRef, useState } from "react";

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.12 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const inputStyle: React.CSSProperties = {
    background: "var(--bg2)",
    border: "1px solid var(--border)",
    borderRadius: "2px",
    padding: "10px 14px",
    fontFamily: "var(--font-mono)",
    fontSize: "12px",
    color: "var(--green3)",
    outline: "none",
    width: "100%",
    transition: "border-color 0.2s",
  };

  return (
    <section id="contact" style={{ background: "var(--bg)", padding: "100px 0 80px" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 2rem" }}>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: "10px", letterSpacing: "3px", color: "var(--green2)", textTransform: "uppercase", marginBottom: "12px", opacity: 0.8 }}>
          <span style={{ color: "var(--green1)" }}>// </span>reach out
        </div>
        <h2 style={{ fontFamily: "var(--font-mono)", fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 700, color: "var(--green3)", lineHeight: 1.1, letterSpacing: "-1px" }}>
          Get in <span style={{ color: "var(--green2)" }}>touch</span>
        </h2>

        <div ref={ref} className="fade-up" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", marginTop: "3rem", alignItems: "start" }}>
          {/* Info */}
          <div>
            {[
              { label: "business email", val: "terminal71corp@gmail.com", href: "mailto:terminal71corp@gmail.com" },
              { label: "website", val: "terminal71.com", href: "https://terminal71.com" },
              { label: "github", val: "github.com/terminal71", href: "https://github.com/terminal71" },
            ].map((item) => (
              <div key={item.label} style={{ display: "flex", alignItems: "flex-start", gap: "12px", marginBottom: "1.5rem" }}>
                <div>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: "9px", color: "var(--muted)", letterSpacing: "2px", textTransform: "uppercase", marginBottom: "4px" }}>{item.label}</div>
                  <a
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    style={{ fontFamily: "var(--font-mono)", fontSize: "13px", color: "var(--green3)", textDecoration: "none", transition: "color 0.2s" }}
                    onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.color = "var(--white)"}
                    onMouseLeave={e => (e.currentTarget as HTMLAnchorElement).style.color = "var(--green3)"}
                  >
                    {item.val}
                  </a>
                </div>
              </div>
            ))}

            <div style={{ marginTop: "2rem", padding: "1.2rem", background: "var(--bg2)", border: "1px solid var(--border)", borderRadius: "4px" }}>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: "10px", color: "var(--green2)", letterSpacing: "1px", marginBottom: "8px" }}>// response time</div>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: "12px", color: "var(--muted)", lineHeight: 1.8 }}>
                We typically respond within <span style={{ color: "var(--green3)" }}>24–48 hours</span>.<br />
                For urgent inquiries, use the business email directly.
              </div>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            {[
              { label: "name", type: "text", placeholder: "your_name" },
              { label: "email", type: "email", placeholder: "your@email.com" },
            ].map((field) => (
              <div key={field.label} style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <label style={{ fontFamily: "var(--font-mono)", fontSize: "10px", color: "var(--green2)", letterSpacing: "1px" }}>
                  <span style={{ color: "var(--green1)" }}>$ </span>{field.label}
                </label>
                <input
                  type={field.type}
                  placeholder={field.placeholder}
                  required
                  style={inputStyle}
                  onFocus={e => (e.currentTarget as HTMLInputElement).style.borderColor = "var(--green2)"}
                  onBlur={e => (e.currentTarget as HTMLInputElement).style.borderColor = "var(--border)"}
                />
              </div>
            ))}

            <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
              <label style={{ fontFamily: "var(--font-mono)", fontSize: "10px", color: "var(--green2)", letterSpacing: "1px" }}>
                <span style={{ color: "var(--green1)" }}>$ </span>message
              </label>
              <textarea
                placeholder="describe your project or inquiry..."
                style={{ ...inputStyle, minHeight: "120px", resize: "vertical" }}
                onFocus={e => (e.currentTarget as HTMLTextAreaElement).style.borderColor = "var(--green2)"}
                onBlur={e => (e.currentTarget as HTMLTextAreaElement).style.borderColor = "var(--border)"}
              />
            </div>

            <button
              type="submit"
              style={{
                alignSelf: "flex-start",
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "12px 28px",
                background: submitted ? "var(--green1)" : "var(--green2)",
                color: "var(--bg)",
                fontFamily: "var(--font-mono)",
                fontSize: "12px",
                fontWeight: 700,
                letterSpacing: "1px",
                border: "none",
                borderRadius: "2px",
                cursor: "pointer",
                transition: "background 0.2s",
              }}
            >
              {submitted ? "message sent ✓" : "send message →"}
            </button>
          </form>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #contact .fade-up { grid-template-columns: 1fr !important; gap: 2rem !important; }
        }
        input::placeholder, textarea::placeholder { color: var(--green1); }
      `}</style>
    </section>
  );
}