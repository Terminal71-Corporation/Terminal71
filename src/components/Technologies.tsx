import { useEffect, useRef } from "react";

const ICON = (name: string) => `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${name}`;

const languages = [
  { label: "Vue.js", icon: ICON("vuejs/vuejs-original.svg") },
  { label: "TypeScript", icon: ICON("typescript/typescript-original.svg") },
  { label: "Svelte", icon: ICON("svelte/svelte-original.svg") },
  { label: "React", icon: ICON("react/react-original.svg") },
  { label: "Next.js", icon: ICON("nextjs/nextjs-original.svg") },
  { label: "Node.js", icon: ICON("nodejs/nodejs-original.svg") },
  { label: "Python", icon: ICON("python/python-original.svg") },
  { label: "Java", icon: ICON("java/java-original.svg") },
  { label: "PHP", icon: ICON("php/php-original.svg") },
  { label: "Laravel", icon: ICON("laravel/laravel-original.svg") },
  { label: "Go", icon: ICON("go/go-original.svg") },
  { label: "C#", icon: ICON("csharp/csharp-original.svg") },
  { label: "C++", icon: ICON("cplusplus/cplusplus-original.svg") },
  { label: "C", icon: ICON("c/c-original.svg") },
  { label: "JavaScript", icon: ICON("javascript/javascript-original.svg") },
  { label: "Flutter", icon: ICON("flutter/flutter-original.svg") },
  { label: "Haskell", icon: ICON("haskell/haskell-original.svg") },
  { label: "Lua", icon: ICON("lua/lua-original.svg") },
  { label: "Bash", icon: ICON("bash/bash-original.svg") },
  { label: "HTML5", icon: ICON("html5/html5-original.svg") },
  { label: "PostgreSQL", icon: ICON("postgresql/postgresql-original.svg") },
  { label: "MySQL", icon: ICON("mysql/mysql-original.svg") },
  { label: "MongoDB", icon: ICON("mongodb/mongodb-original.svg") },
];

const tools = [
  { label: "Docker", icon: ICON("docker/docker-original.svg") },
  { label: "Kubernetes", icon: ICON("kubernetes/kubernetes-plain.svg") },
  { label: "Git", icon: ICON("git/git-original.svg") },
  { label: "GitHub", icon: ICON("github/github-original.svg") },
  { label: "Figma", icon: ICON("figma/figma-original.svg") },
  { label: "VS Code", icon: ICON("vscode/vscode-original.svg") },
  { label: "IntelliJ", icon: ICON("intellij/intellij-original.svg") },
  { label: "Linux", icon: ICON("linux/linux-original.svg") },
  { label: "Webpack", icon: ICON("webpack/webpack-original.svg") },
  { label: "npm", icon: ICON("npm/npm-original-wordmark.svg") },
  { label: "Unity", icon: ICON("unity/unity-original.svg") },
  { label: "Godot", icon: ICON("godot/godot-original.svg") },
  { label: "Android Studio", icon: ICON("androidstudio/androidstudio-original.svg") },
  { label: "Canva", icon: ICON("canva/canva-original.svg") },
];

function TechChip({ label, icon }: { label: string; icon: string }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "8px",
        padding: "7px 14px",
        background: "var(--bg3)",
        border: "1px solid var(--border)",
        borderRadius: "3px",
        fontFamily: "var(--font-mono)",
        fontSize: "11px",
        color: "var(--muted)",
        transition: "border-color 0.2s, color 0.2s",
        cursor: "default",
      }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLDivElement).style.borderColor = "var(--green2)";
        (e.currentTarget as HTMLDivElement).style.color = "var(--green3)";
        const img = e.currentTarget.querySelector("img") as HTMLImageElement;
        if (img) img.style.filter = "brightness(1) saturate(1)";
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLDivElement).style.borderColor = "var(--border)";
        (e.currentTarget as HTMLDivElement).style.color = "var(--muted)";
        const img = e.currentTarget.querySelector("img") as HTMLImageElement;
        if (img) img.style.filter = "brightness(0.85) saturate(0.7)";
      }}
    >
      <img src={icon} alt={label} style={{ width: "16px", height: "16px", objectFit: "contain", filter: "brightness(0.85) saturate(0.7)", transition: "filter 0.2s" }} />
      {label}
    </div>
  );
}

export default function Technologies() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.12 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const sectionTitle = (text: string) => (
    <div style={{ fontFamily: "var(--font-mono)", fontSize: "10px", color: "var(--muted)", letterSpacing: "3px", textTransform: "uppercase", marginBottom: "1.2rem", marginTop: "2.5rem" }}>
      <span style={{ color: "var(--green1)" }}>## </span>{text}
    </div>
  );

  return (
    <section id="technologies" style={{ background: "var(--bg2)", padding: "100px 0 80px" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 2rem" }}>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: "10px", letterSpacing: "3px", color: "var(--green2)", textTransform: "uppercase", marginBottom: "12px", opacity: 0.8 }}>
          <span style={{ color: "var(--green1)" }}>// </span>stack
        </div>
        <h2 style={{ fontFamily: "var(--font-mono)", fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 700, color: "var(--green3)", lineHeight: 1.1, letterSpacing: "-1px" }}>
          Technologies <span style={{ color: "var(--green2)" }}>we use</span>
        </h2>

        <div ref={ref} className="fade-up">
          {sectionTitle("languages & frameworks")}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "0.5rem" }}>
            {languages.map((t) => <TechChip key={t.label} {...t} />)}
          </div>

          {sectionTitle("tools & infrastructure")}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "0.5rem" }}>
            {tools.map((t) => <TechChip key={t.label} {...t} />)}
          </div>
        </div>
      </div>
    </section>
  );
}