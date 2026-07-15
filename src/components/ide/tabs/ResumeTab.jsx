import React from "react";
import { PROFILE, RESUME_URL } from "../../../lib/portfolioConfig";

const MILESTONES = [
  {
    year: "2026",
    items: [
      "Completed a technical internship at Bharat Heavy Electricals Limited (BHEL), Haridwar, where I got my first close look at enterprise software and industrial workflows.",
      "Built SafePaste AI, completed three IBM Generative AI Engineering modules, and started exploring how AI can make developers more productive.",
    ],
  },
  {
    year: "2025",
    items: [
      "Started taking Data Structures & Algorithms seriously and discovered how much I enjoyed solving challenging problems.",
      "Shifted from following tutorials to building projects that pushed me to learn new technologies along the way.",
    ],
  },
  {
    year: "2024",
    items: [
      "Started my B.Tech in Mathematics & Computing at RGIPT.",
      "Picked up full-stack development out of curiosity, and quickly realized I enjoyed building things far more than just reading about them.",
    ],
  },
];

const TECH_STACK = {
  Languages: ["Python", "TypeScript", "JavaScript", "SQL", "C++"],
  "Frameworks & Libraries": ["FastAPI", "React", "Node.js", "Express.js", "Tailwind CSS", "PyTorch"],
  Data: ["MySQL", "MongoDB", "PostgreSQL", "numpy", "pandas"],
  Infrastructure: ["Docker","Linux", "AWS", "GitHub", "Git"],
  Practices: ["System design", "JWT Authentication", "RBAC", "AST Parsing"],
};

const EDUCATION = [
  {
    school: "Rajiv Gandhi Institute of Petroleum Technology (RGIPT)",
    degree: "B.Tech · Mathematics & Computing",
    period: "2023 – 2027 (expected)",
    focus: "Systems Engineering, Applied AI, Numerical Methods",
  },
];

export default function ResumeTab() {
  return (
    <div className="w-full h-full overflow-auto" data-testid="resume-tab-content">
      <div className="mx-auto max-w-4xl px-8 md:px-12 py-10 md:py-14">
        {/* Header meta strip */}
        <div className="mb-3 flex items-center gap-3">
          <span className="font-mono text-[11px] text-[#5c6370]">
            # Markdown Preview · Resume.md · read-only
          </span>
          <span className="h-px flex-1 bg-[#3e4451]/60" />
        </div>

        {/* Prominent download action */}
        <div
          className="rounded-xl border overflow-hidden mb-8"
          style={{
            borderColor: "rgba(152,195,121,0.35)",
            background:
              "linear-gradient(120deg, rgba(152,195,121,0.10) 0%, rgba(97,175,239,0.06) 55%, transparent 100%)",
          }}
        >
          <div className="p-6 md:p-7 flex flex-col md:flex-row md:items-center gap-5">
            <div className="flex-1 min-w-0">
              <div className="font-mono text-[10.5px] uppercase tracking-[0.25em] text-[#5c6370]">
                official document
              </div>
              <div className="mt-1 text-white text-xl md:text-2xl font-semibold">
                {PROFILE.name} - Resume (PDF)
              </div>
              <div className="mt-1 text-[13px] text-[#abb2bf]">
                One-page technical resume - hosted on Google Drive, always current.
              </div>
            </div>
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noreferrer"
              data-testid="resume-download-btn"
              className="inline-flex items-center justify-center gap-2 shrink-0 rounded-lg px-5 py-3 font-semibold text-[#0e1116] bg-[#98c379] hover:bg-[#b1d492] transition-colors shadow-[0_8px_24px_-8px_rgba(152,195,121,0.55)]"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              📥 Open Full PDF Resume
              <span className="opacity-80">↗</span>
            </a>
          </div>
        </div>

        {/* Title */}
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.1]">
          <span className="text-[#5c6370] font-mono mr-2">#</span>
          {PROFILE.name}
        </h1>
        <p className="mt-3 text-lg font-semibold text-[#61afef]">
          Systems Engineering &amp; Applied AI
          <span className="mx-2 text-[#5c6370]">|</span>
          <span className="text-[#abb2bf]">RGIPT</span>
        </p>
        <div className="mt-2 font-mono text-[12.5px] text-[#5c6370] flex flex-wrap gap-x-4 gap-y-1">
          <a href={`mailto:${PROFILE.email}`} className="text-[#61afef] hover:underline">Email</a>
          <span>·</span>
          <a href={PROFILE.github} target="_blank" rel="noreferrer" className="text-[#61afef] hover:underline">GitHub</a>
          <span>·</span>
          <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="text-[#61afef] hover:underline">LinkedIn</a>
          <span>·</span>
          <a href={PROFILE.gfg} target="_blank" rel="noreferrer" className="text-[#61afef] hover:underline">GeeksforGeeks</a>
        </div>

        {/* Milestones */}
        <MdSection label="## Key Milestones" testid="resume-milestones">
          <div className="space-y-5">
            {MILESTONES.map((m) => (
              <div key={m.year} className="grid grid-cols-[80px,1fr] gap-4">
                <div className="font-mono text-[13px] text-[#e5c07b] font-semibold tracking-wide pt-0.5">
                  {m.year}
                </div>
                <ul className="space-y-2">
                  {m.items.map((it, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-[14px] leading-relaxed text-[#abb2bf]">
                      <span className="text-[#98c379] mt-1.5 shrink-0">▸</span>
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </MdSection>

        {/* Tech Stack */}
        <MdSection label="## Technical Stack" testid="resume-stack">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {Object.entries(TECH_STACK).map(([group, items]) => (
              <div
                key={group}
                className="rounded-md border border-[#3e4451]/50 bg-[#21252b] px-4 py-3"
              >
                <div className="font-mono text-[10.5px] uppercase tracking-widest text-[#5c6370]">
                  {group}
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {items.map((t) => (
                    <span
                      key={t}
                      className="font-mono text-[11px] px-2 py-0.5 rounded border border-[#3e4451] text-[#abb2bf] bg-[#1e2127]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </MdSection>

        {/* Education */}
        <MdSection label="## Education" testid="resume-education">
          <ul className="space-y-3">
            {EDUCATION.map((e, i) => (
              <li
                key={i}
                className="rounded-md border border-[#3e4451]/50 bg-[#21252b] px-4 py-3"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-white font-semibold">{e.school}</span>
                  <span className="font-mono text-[11.5px] text-[#5c6370]">{e.period}</span>
                </div>
                <div className="text-[13.5px] text-[#e5c07b] mt-0.5">{e.degree}</div>
                <div className="text-[13px] text-[#abb2bf] mt-1">
                  <span className="font-mono text-[#c678dd]">focus:</span> {e.focus}
                </div>
              </li>
            ))}
          </ul>
        </MdSection>

        {/* Selected Work */}
        <MdSection label="## Selected Work" testid="resume-work">
          <ul className="space-y-2 text-[14px] leading-relaxed text-[#abb2bf]">
            <li className="flex items-start gap-2.5">
              <span className="text-[#56b6c2] mt-1.5 shrink-0">▸</span>
              <span>
                <span className="text-[#56b6c2] font-semibold">SafePaste_Sandbox.tsx</span> —
                VS Code extension for reviewing AI-generated code before it reaches production.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="text-[#e5c07b] mt-1.5 shrink-0">▸</span>
              <span>
                <span className="text-[#e5c07b] font-semibold">Security_IDPS.py</span> —
                AI-assisted intrusion detection prototype with tamper-evident audit logging.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="text-[#c678dd] mt-1.5 shrink-0">▸</span>
              <span>
                <span className="text-[#c678dd] font-semibold">MMIS_Portal.tsx</span> —
                Enterprise inventory system inspired by workflows observed during my BHEL internship.
              </span>
            </li>
          </ul>
        </MdSection>

        <div className="h-16" />
      </div>
    </div>
  );
}

function MdSection({ label, children, testid }) {
  return (
    <section className="mt-10" data-testid={testid}>
      <div className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#5c6370] mb-4">
        {label}
      </div>
      {children}
    </section>
  );
}
