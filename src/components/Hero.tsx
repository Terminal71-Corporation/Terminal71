import { useEffect, useRef } from "react";

const phrases = [
  "npm run build --production",
  "git push origin main",
  "docker compose up -d",
  "transforming ideas into code...",
];

export default function Hero() {
  const typedRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let pi = 0, ci = 0, deleting = false;
    let timeout: ReturnType<typeof setTimeout>;

    function type() {
      const phrase = phrases[pi];
      const el = typedRef.current;
      if (!el) return;

      if (!deleting) {
        el.textContent = phrase.slice(0, ++ci);
        if (ci === phrase.length) {
          deleting = true;
          timeout = setTimeout(type, 1800);
          return;
        }
      } else {
        el.textContent = phrase.slice(0, --ci);
        if (ci === 0) {
          deleting = false;
          pi = (pi + 1) % phrases.length;
        }
      }
      timeout = setTimeout(type, deleting ? 40 : 70);
    }

    timeout = setTimeout(type, 600);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <section
      id="home"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        paddingTop: "56px",
        position: "relative",
        overflow: "hidden",
        background: "var(--bg)",
      }}
    >
      {/* Grid background */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(var(--border2) 1px, transparent 1px), linear-gradient(90deg, var(--border2) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          opacity: 0.4,
          pointerEvents: "none",
        }}
      />
      {/* Glow */}
      <div
        style={{
          position: "absolute",
          top: "20%",
          left: "-10%",
          width: "600px",
          height: "600px",
          background: "radial-gradient(circle, rgba(64,138,113,0.08) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 2rem", position: "relative", zIndex: 2, width: "100%" }}>

        {/* Banner SVG */}
        <div style={{ marginBottom: "3rem", maxWidth: "560px" }}>
          <svg viewBox="0 0 690 290" role="img" xmlns="http://www.w3.org/2000/svg"
            style={{ width: "100%", height: "auto", borderRadius: "8px", boxShadow: "0 0 60px rgba(64,138,113,0.12), 0 0 0 1px var(--border)" }}>
            <defs>
              <mask id="hciplb" maskUnits="userSpaceOnUse">
                <rect x="0" y="0" width="690" height="290" fill="white"/>
                <rect x="260" y="15" width="160" height="17" fill="black" rx="2"/>
                <rect x="30" y="91" width="541" height="96" fill="black" rx="2"/>
                <rect x="46" y="205" width="212" height="18" fill="black" rx="2"/>
                <rect x="579" y="205" width="55" height="18" fill="black" rx="2"/>
                <rect x="16" y="258" width="74" height="17" fill="black" rx="2"/>
                <rect x="196" y="258" width="38" height="17" fill="black" rx="2"/>
                <rect x="306" y="258" width="20" height="17" fill="black" rx="2"/>
                <rect x="396" y="258" width="32" height="17" fill="black" rx="2"/>
                <rect x="525" y="258" width="82" height="17" fill="black" rx="2"/>
              </mask>
            </defs>
            <rect width="680" height="280" fill="#091413" rx="12"/>
            <rect x="0" y="0" width="680" height="280" rx="12" fill="none" stroke="#285A48" strokeWidth="0.4" opacity="0.15"/>
            <g opacity="0.07">
              <line x1="0" y1="40" x2="680" y2="40" stroke="#B0E4CC" strokeWidth="0.5"/>
              <line x1="0" y1="80" x2="680" y2="80" stroke="#B0E4CC" strokeWidth="0.5"/>
              <line x1="0" y1="120" x2="680" y2="120" stroke="#B0E4CC" strokeWidth="0.5" mask="url(#hciplb)"/>
              <line x1="0" y1="160" x2="680" y2="160" stroke="#B0E4CC" strokeWidth="0.5" mask="url(#hciplb)"/>
              <line x1="0" y1="200" x2="680" y2="200" stroke="#B0E4CC" strokeWidth="0.5"/>
              <line x1="0" y1="240" x2="680" y2="240" stroke="#B0E4CC" strokeWidth="0.5"/>
              {[80,160,240,320,400,480,560].map(x => (
                <line key={x} x1={x} y1="0" x2={x} y2="280" stroke="#B0E4CC" strokeWidth="0.5" mask="url(#hciplb)"/>
              ))}
              <line x1="640" y1="0" x2="640" y2="280" stroke="#B0E4CC" strokeWidth="0.5"/>
            </g>
            <rect x="0" y="0" width="680" height="3" fill="#408A71" rx="2" opacity="0.9"/>
            <circle cx="18" cy="18" r="5" fill="#ff5f56"/>
            <circle cx="34" cy="18" r="5" fill="#ffbd2e"/>
            <circle cx="50" cy="18" r="5" fill="#408A71"/>
            <text y="162" letterSpacing="-1" fontFamily="'Fira Code', monospace" fontSize="70" fontWeight="700">
              <tspan x="34" fill="#B0E4CC">Term</tspan>
              <tspan fill="#408A71">:</tspan>
              <tspan fill="#B0E4CC">na</tspan>
              <tspan fill="#408A71">/</tspan>
              <tspan fill="#B0E4CC">71</tspan>
              <tspan fill="#285A48"> &gt;_</tspan>
            </text>
            <rect x="612" y="100" width="34" height="62" fill="#408A71" opacity="0.85" rx="2">
              <animate attributeName="opacity" values="0.85;0;0.85" dur="1.1s" repeatCount="indefinite"/>
            </rect>
            <line x1="0" y1="194" x2="680" y2="194" stroke="#285A48" strokeWidth="0.5" opacity="0.5"/>
            <text x="50" y="218" fontFamily="monospace" fontSize="12" fill="#408A71" opacity="0.8">// IT solutions company</text>
            <text x="630" y="218" fontFamily="monospace" fontSize="12" fill="#285A48" textAnchor="end" opacity="0.8">v1.0.0</text>
            <rect x="0" y="252" width="680" height="28" fill="#091413"/>
            <rect x="0" y="252" width="680" height="0.5" fill="#285A48" opacity="0.5"/>
            <text x="20" y="270" fontFamily="monospace" fontSize="11" fill="#285A48">● connected</text>
            <text x="200" y="270" fontFamily="monospace" fontSize="11" fill="#285A48" opacity="0.5">UTF-8</text>
            <text x="310" y="270" fontFamily="monospace" fontSize="11" fill="#285A48" opacity="0.5">LF</text>
            <text x="400" y="270" fontFamily="monospace" fontSize="11" fill="#285A48" opacity="0.5">bash</text>
            <text x="530" y="270" fontFamily="monospace" fontSize="11" fill="#408A71" opacity="0.9">© terminal71</text>
          </svg>
        </div>

        {/* Prompt */}
        <p style={{ fontFamily: "var(--font-mono)", fontSize: "12px", color: "var(--muted)", marginBottom: "16px", letterSpacing: "0.5px" }}>
          <span style={{ color: "var(--green2)" }}>terminal71@corp</span>:~${" "}
          <span ref={typedRef} />
          <span className="typewriter-cursor">&nbsp;</span>
        </p>

        {/* Headline */}
        <h1 style={{ fontFamily: "var(--font-mono)", fontSize: "clamp(34px, 5vw, 64px)", fontWeight: 700, color: "var(--green3)", lineHeight: 1.05, letterSpacing: "-2px", marginBottom: "1.5rem" }}>
          We transform<br />
          <span style={{ color: "var(--green2)" }}>ideas</span> into<br />
          <span style={{ color: "var(--green1)" }}>digital</span> solutions<span style={{ color: "var(--green2)" }}>.</span>
        </h1>

        {/* Sub */}
        <p style={{ fontFamily: "var(--font-mono)", fontSize: "13px", color: "var(--muted)", lineHeight: 1.8, maxWidth: "520px", marginBottom: "2.5rem" }}>
          <span style={{ color: "var(--green1)" }}>{"/*"}</span><br />
          &nbsp;Modern web applications. Clean design.<br />
          &nbsp;Structured development. Real results.<br />
          <span style={{ color: "var(--green1)" }}>{"*/"}</span>
        </p>

        {/* Actions */}
        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", alignItems: "center" }}>
          <a
            href="#projects"
            style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "12px 28px", background: "var(--green2)", color: "var(--bg)", fontFamily: "var(--font-mono)", fontSize: "12px", fontWeight: 700, letterSpacing: "1px", textDecoration: "none", borderRadius: "2px", transition: "background 0.2s, box-shadow 0.2s" }}
            onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.background = "var(--green3)"; (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 0 20px rgba(64,138,113,0.3)"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.background = "var(--green2)"; (e.currentTarget as HTMLAnchorElement).style.boxShadow = "none"; }}
          >
            view projects →
          </a>
          <a
            href="#contact"
            style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "12px 28px", background: "transparent", color: "var(--green2)", fontFamily: "var(--font-mono)", fontSize: "12px", fontWeight: 700, letterSpacing: "1px", textDecoration: "none", border: "1px solid var(--green1)", borderRadius: "2px", transition: "border-color 0.2s, color 0.2s" }}
            onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.borderColor = "var(--green2)"; (e.currentTarget as HTMLAnchorElement).style.color = "var(--green3)"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.borderColor = "var(--green1)"; (e.currentTarget as HTMLAnchorElement).style.color = "var(--green2)"; }}
          >
            get in touch
          </a>
        </div>

        {/* Stats */}
        <div style={{ display: "flex", gap: "3rem", marginTop: "4rem", paddingTop: "2rem", borderTop: "1px solid var(--border)", flexWrap: "wrap" }}>
          {[
            { val: "6+", label: "services offered" },
            { val: "4", label: "founding members" },
            { val: "23+", label: "technologies" },
          ].map((s) => (
            <div key={s.label}>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: "28px", fontWeight: 700, color: "var(--green3)", letterSpacing: "-1px" }}>{s.val}</div>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: "10px", color: "var(--muted)", letterSpacing: "1px", textTransform: "uppercase", marginTop: "4px" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}