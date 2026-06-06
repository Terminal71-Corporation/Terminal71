export default function Footer() {
  return (
    <footer style={{ background: "var(--bg)", borderTop: "1px solid var(--border)", padding: "2.5rem 0" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 2rem" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "1rem" }}>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: "11px", color: "var(--green1)" }}>
            © 2024 Terminal 71 Corp. All rights reserved.
            <span style={{ color: "var(--green1)", marginLeft: "8px", opacity: 0.6 }}>// unauthorized distribution prohibited</span>
          </div>
          <div style={{ display: "flex", gap: "1.5rem" }}>
            {[
              { label: "email", href: "mailto:terminal71corp@gmail.com" },
              { label: "github", href: "https://github.com/terminal71" },
              { label: "website", href: "https://terminal71.com" },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                style={{ fontFamily: "var(--font-mono)", fontSize: "11px", color: "var(--muted)", textDecoration: "none", transition: "color 0.2s" }}
                onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.color = "var(--green3)"}
                onMouseLeave={e => (e.currentTarget as HTMLAnchorElement).style.color = "var(--muted)"}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}