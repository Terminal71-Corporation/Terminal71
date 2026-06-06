import { useEffect, useRef } from "react";

const projects = [
  {
    status: "wip",
    statusLabel: "in development",
    name: "Project Alpha",
    desc: "A scalable web platform engineered for high-throughput data processing and seamless client workflows. Details coming soon.",
    tags: ["React", "Node.js", "PostgreSQL", "Docker"],
    link: "github.com/terminal71",
  },
  {
    status: "planned",
    statusLabel: "planned",
    name: "Project Beta",
    desc: "Internal tooling suite for project management and developer workflow automation. Architecture phase in progress.",
    tags: ["TypeScript", "Python", "MongoDB"],
    link: "github.com/terminal71",
  },
  {
    status: "planned",
    statusLabel: "planned",
    name: "Project Gamma",
    desc: "Client-facing SaaS dashboard with real-time analytics, role-based permissions, and white-label capabilities.",
    tags: ["Vue.js", "Laravel", "MySQL"],
    link: "github.com/terminal71",
  },
];

const dotColor: Record<string, string> = {
  live: "var(--green2)",
  wip: "#ffbd2e",
  planned: "var(--green1)",
};

export default function Projects() {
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
    <section id="projects" style={{ background: "var(--bg)", padding: "100px 0 80px" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 2rem" }}>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: "10px", letterSpacing: "3px", color: "var(--green2)", textTransform: "uppercase", marginBottom: "12px", opacity: 0.8 }}>
          <span style={{ color: "var(--green1)" }}>// </span>work
        </div>
        <h2 style={{ fontFamily: "var(--font-mono)", fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 700, color: "var(--green3)", lineHeight: 1.1, letterSpacing: "-1px" }}>
          Our <span style={{ color: "var(--green2)" }}>projects</span>
        </h2>

        <div
          ref={ref}
          className="fade-up"
          style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "1.5rem", marginTop: "3rem" }}
        >
          {projects.map((p) => (
            <ProjectCard key={p.name} {...p} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ status, statusLabel, name, desc, tags, link }: typeof projects[0]) {
  const ref = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={ref}
      style={{
        background: "var(--bg2)",
        border: "1px solid var(--border)",
        borderRadius: "4px",
        padding: "1.8rem",
        position: "relative",
        transition: "border-color 0.2s, box-shadow 0.2s",
        overflow: "hidden",
      }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLDivElement).style.borderColor = "var(--green2)";
        (e.currentTarget as HTMLDivElement).style.boxShadow = "0 0 30px rgba(64,138,113,0.08)";
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLDivElement).style.borderColor = "var(--border)";
        (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
      }}
    >
      {/* Subtle gradient overlay */}
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(64,138,113,0.04) 0%, transparent 60%)", pointerEvents: "none" }} />

      {/* Status */}
      <div style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontFamily: "var(--font-mono)", fontSize: "9px", color: "var(--muted)", letterSpacing: "2px", textTransform: "uppercase", marginBottom: "1rem" }}>
        <div
          style={{
            width: "6px", height: "6px", borderRadius: "50%",
            background: dotColor[status] || "var(--green2)",
            animation: status === "live" ? "pulse 2s ease-in-out infinite" : "none",
          }}
        />
        {statusLabel}
      </div>

      <div style={{ fontFamily: "var(--font-mono)", fontSize: "18px", fontWeight: 700, color: "var(--green3)", letterSpacing: "-0.5px", marginBottom: "8px" }}>{name}</div>
      <p style={{ fontFamily: "var(--font-mono)", fontSize: "12px", color: "var(--muted)", lineHeight: 1.8, marginBottom: "1.2rem" }}>{desc}</p>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "1.4rem" }}>
        {tags.map((tag) => (
          <span key={tag} style={{ fontFamily: "var(--font-mono)", fontSize: "9px", color: "var(--green2)", background: "rgba(64,138,113,0.08)", border: "1px solid rgba(64,138,113,0.2)", padding: "3px 8px", borderRadius: "2px", letterSpacing: "0.5px" }}>{tag}</span>
        ))}
      </div>

      <a
        href="#"
        style={{ fontFamily: "var(--font-mono)", fontSize: "11px", color: "var(--green2)", textDecoration: "none", letterSpacing: "0.5px", display: "inline-flex", alignItems: "center", gap: "5px", transition: "color 0.2s" }}
        onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.color = "var(--green3)"}
        onMouseLeave={e => (e.currentTarget as HTMLAnchorElement).style.color = "var(--green2)"}
      >
        <span style={{ color: "var(--green1)", fontSize: "10px" }}>$ git clone </span>{link}
      </a>
    </div>
  );
}