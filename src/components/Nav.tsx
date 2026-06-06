import { useState, useEffect } from "react";

const navItems = [
  { label: "home", href: "#home" },
  { label: "technologies", href: "#technologies" },
  { label: "projects", href: "#projects" },
  { label: "contact", href: "#contact" },
];

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll("section[id]");
      let current = "";
      sections.forEach((s) => {
        if (window.scrollY >= (s as HTMLElement).offsetTop - 80)
          current = s.id;
      });
      setActiveSection(current);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMobile = () => setMenuOpen(false);

  return (
    <>
      <nav
        style={{
          position: "fixed",
          top: 0, left: 0, right: 0,
          zIndex: 1000,
          background: "rgba(9,20,19,0.92)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid var(--border)",
          padding: "0 2rem",
          height: "56px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Logo */}
        <a href="#home" style={{ display: "flex", alignItems: "center", gap: "10px", textDecoration: "none" }}>
          <svg viewBox="0 0 120 32" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ height: "28px", width: "auto" }}>
            <text y="24" fontFamily="'Fira Code', monospace" fontSize="20" fontWeight="700" letterSpacing="-0.5">
              <tspan fill="#B0E4CC">Term</tspan>
              <tspan fill="#408A71">:/</tspan>
              <tspan fill="#B0E4CC">71</tspan>
              <tspan fill="#285A48"> &gt;_</tspan>
            </text>
          </svg>
        </a>

        {/* Desktop links */}
        <ul style={{ display: "flex", alignItems: "center", gap: 0, listStyle: "none" }} className="nav-links-desktop">
          {navItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                style={{
                  display: "block",
                  padding: "6px 14px",
                  fontFamily: "var(--font-mono)",
                  fontSize: "11px",
                  color: activeSection === item.href.slice(1) ? "var(--green3)" : "var(--muted)",
                  textDecoration: "none",
                  letterSpacing: "0.5px",
                  transition: "color 0.2s",
                }}
                onMouseEnter={e => (e.currentTarget.style.color = "var(--green3)")}
                onMouseLeave={e => (e.currentTarget.style.color = activeSection === item.href.slice(1) ? "var(--green3)" : "var(--muted)")}
              >
                {item.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#join"
              style={{
                display: "block",
                marginLeft: "12px",
                padding: "6px 16px",
                border: "1px solid var(--green2)",
                borderRadius: "2px",
                color: "var(--green2)",
                fontFamily: "var(--font-mono)",
                fontSize: "11px",
                textDecoration: "none",
                letterSpacing: "0.5px",
                transition: "background 0.2s, color 0.2s",
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLAnchorElement).style.background = "var(--green2)";
                (e.currentTarget as HTMLAnchorElement).style.color = "var(--bg)";
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLAnchorElement).style.background = "transparent";
                (e.currentTarget as HTMLAnchorElement).style.color = "var(--green2)";
              }}
            >
              join us
            </a>
          </li>
        </ul>

        {/* Hamburger */}
        <button
          onClick={() => setMenuOpen((v) => !v)}
          style={{
            display: "none",
            flexDirection: "column",
            gap: "5px",
            cursor: "pointer",
            padding: "4px",
            background: "none",
            border: "none",
          }}
          className="hamburger-btn"
          aria-label="Toggle menu"
        >
          <span style={{ display: "block", width: "22px", height: "1.5px", background: "var(--green2)", transition: "all 0.3s", transform: menuOpen ? "translateY(6.5px) rotate(45deg)" : "none" }} />
          <span style={{ display: "block", width: "22px", height: "1.5px", background: "var(--green2)", transition: "all 0.3s", opacity: menuOpen ? 0 : 1 }} />
          <span style={{ display: "block", width: "22px", height: "1.5px", background: "var(--green2)", transition: "all 0.3s", transform: menuOpen ? "translateY(-6.5px) rotate(-45deg)" : "none" }} />
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          style={{
            position: "fixed",
            top: "56px", left: 0, right: 0,
            background: "rgba(9,20,19,0.98)",
            borderBottom: "1px solid var(--border)",
            zIndex: 999,
            padding: "1rem 2rem 1.5rem",
          }}
        >
          {[...navItems, { label: "join us", href: "#join" }].map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={closeMobile}
              style={{
                display: "block",
                padding: "10px 0",
                fontFamily: "var(--font-mono)",
                fontSize: "13px",
                color: "var(--muted)",
                textDecoration: "none",
                borderBottom: "1px solid var(--border2)",
                transition: "color 0.2s",
              }}
              onMouseEnter={e => (e.currentTarget.style.color = "var(--green3)")}
              onMouseLeave={e => (e.currentTarget.style.color = "var(--muted)")}
            >
              {item.label}
            </a>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .nav-links-desktop { display: none !important; }
          .hamburger-btn { display: flex !important; }
        }
      `}</style>
    </>
  );
}