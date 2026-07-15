import React from "react";
import { PanelBar } from "./SafePasteTab";

// ---------- Data ----------
const EXPERIENCE = {
  title: "Vocational Trainee — Digital Transformation Group",
  org: "Bharat Heavy Electricals Limited (BHEL) · Haridwar",
  project: "MMIS · BHEL Inventory Management System",
  period: "May – June 2026",
  documentationUrl: "https://drive.google.com/drive/folders/1wdv2JGXgCzoZuUO2fKM6JlNTux4USGa-?usp=drive_link",
  stack: [
    { name: "React",         color: "#56b6c2" },
    { name: "Node.js",       color: "#98c379" },
    { name: "Python (FastAPI)", color: "#e5c07b" },
    { name: "MySQL",         color: "#61afef" },
    { name: "MongoDB",       color: "#98c379" },
  ],
  highlights: [
    "Engineered inventory data pipelines mapping shopfloor voucher events (SRV/SIV) into a normalized relational store.",
    "Authored backend API routes for material lookup, movement logging, and forecast-driven reorder alerts.",
    "Standardized material codes into a consistent schema, improving search performance and simplifying inventory lookups.",
  ],
};

const CERTS = [
  {
    id: "cert-1",
    idx: "01",
    title: "Generative AI and LLMs: Architecture and Data Preparation",
    issuer: "IBM",
    issued: "May 8, 2026",
    credentialId: "NVFPSCYP6VJZ",
    verifyUrl: "https://coursera.org/share/9b2032a4d88d929d3615c3527c282176",
    verifyLabel: "coursera.org",
    verified: true,
    accent: "#61afef",
    tags: ["LLM Architecture", "Data Curation", "Tokenization"],
  },
  {
    id: "cert-2",
    idx: "02",
    title: "Generative AI Foundational Models for NLP & Language Understanding",
    issuer: "IBM",
    issued: "June 16, 2026",
    credentialId: "Credly Badge",
    verifyUrl: "https://coursera.org/share/9f6808290f00117f75fccb796ce46b72",
    verifyLabel: "coursera.org",
    verified: true,
    accent: "#c678dd",
    tags: ["NLP", "Foundation Models", "Embeddings"],
  },
  {
    id: "cert-3",
    idx: "03",
    title: "Generative AI Language Modeling with Transformers",
    issuer: "IBM",
    issued: "June 26, 2026",
    credentialId: "CAIU1GVC517C",
    verifyUrl: "https://coursera.org/share/1ce5411dc4644d03f3517f7ca978516e",
    verifyLabel: "coursera.org",
    verified: true,
    accent: "#98c379",
    tags: ["Transformers", "Attention", "PyTorch"],
  },
];

// ---------- Component ----------
export default function AchievementsTab() {
  return (
    <div className="w-full h-full overflow-auto" data-testid="achievements-tab-content">
      <div className="px-6 md:px-12 py-10 md:py-14 max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="mb-10">
          <div className="flex items-baseline gap-3 mb-2">
            <span className="font-mono text-[10.5px] uppercase tracking-[0.25em] text-[#5c6370]">
              achievements.json · read-only
            </span>
            <span className="h-px flex-1 bg-[#3e4451]/60" />
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.1]">
            <span className="text-[#5c6370] font-mono mr-2">$</span>
            Formal Track Record.
          </h1>
          <p className="mt-4 text-[15px] md:text-base text-[#abb2bf] max-w-3xl leading-relaxed">
            A record of my internship experience and verified IBM GenAI certifications. Each credential includes its original issuer and verification details.
          </p>

          {/* Meta strip */}
          <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-3">
            <MetaChip k="verified certs" v="3" c="#98c379" />
            <MetaChip k="industrial role" v="1" c="#61afef" />
            <MetaChip k="issuer" v="IBM" c="#e5c07b" />
            <MetaChip k="rating" v="Excellent" c="#c678dd" />
          </div>
        </div>

        {/* Section A — Industrial Experience */}
        <SectionHeader
          tag="A"
          label="[INDUSTRIAL EXPERIENCE]"
          color="#61afef"
          right="1 record"
        />

        <div className="rounded-xl border border-[#3e4451]/70 bg-gradient-to-br from-[#21252b] to-[#1e2127] overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-3">
            {/* Left band */}
            <div
              className="lg:col-span-1 p-6 md:p-8 border-b lg:border-b-0 lg:border-r border-[#3e4451]/50 flex flex-col"
              style={{
                background:
                  "radial-gradient(120% 90% at 0% 0%, rgba(97,175,239,0.10) 0%, transparent 60%)",
              }}
            >
              <div className="font-mono text-[10.5px] uppercase tracking-widest text-[#5c6370] mb-2">
                organization
              </div>
              <div className="text-[#e5c07b] font-semibold text-lg leading-tight">
                Bharat Heavy Electricals Limited
              </div>
              <div className="text-[#abb2bf] text-[13px] mt-0.5">Haridwar · India</div>

              <div className="mt-6 font-mono text-[10.5px] uppercase tracking-widest text-[#5c6370] mb-1">
                period
              </div>
              <div className="text-[#abb2bf] text-[14px]">{EXPERIENCE.period}</div>

              <div className="mt-6 font-mono text-[10.5px] uppercase tracking-widest text-[#5c6370] mb-1">
            status
          </div>

          <div className="inline-flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#98c379]" />
            <span
              className="font-mono text-[14px] font-bold"
              style={{ color: "#98c379" }}
            >
              Completed
            </span>
          </div>

              <div className="mt-auto pt-8 font-mono text-[10.5px] text-[#5c6370]">
                <span className="text-[#3e4451]">// </span>
                signed_manifest.v1
              </div>
            </div>

            {/* Right body */}
            <div className="lg:col-span-2 p-6 md:p-8">
              <div className="font-mono text-[10.5px] uppercase tracking-widest text-[#5c6370]">
                role
              </div>
              <h3 className="mt-1 text-xl md:text-2xl font-bold text-white leading-snug">
                {EXPERIENCE.title}
              </h3>
              <div className="mt-3 font-mono text-[10.5px] uppercase tracking-widest text-[#5c6370]">
                project handled
              </div>
              <div className="text-[15px] text-[#56b6c2] font-medium mt-0.5">
                {EXPERIENCE.project}
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {EXPERIENCE.stack.map((s) => (
                  <span
                    key={s.name}
                    className="font-mono text-[11px] px-2.5 py-1 rounded-full border"
                    style={{
                      color: s.color,
                      borderColor: `${s.color}55`,
                      background: `${s.color}12`,
                    }}
                    data-testid={`stack-badge-${s.name.toLowerCase().replace(/[^a-z]+/g,"-")}`}
                  >
                    {s.name}
                  </span>
                ))}
              </div>

              <div className="mt-6 font-mono text-[10.5px] uppercase tracking-widest text-[#5c6370] mb-2">
                core highlights
              </div>
              <ul className="space-y-3">
                {EXPERIENCE.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-3 text-[14px] leading-relaxed text-[#abb2bf]">
                    <span className="font-mono text-[11px] text-[#61afef] mt-1 shrink-0">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              {/* Documentation drive link */}
              <div className="mt-6 pt-4 border-t border-[#3e4451]/40 flex flex-wrap items-center gap-3">
                <a
                  href={EXPERIENCE.documentationUrl}
                  target="_blank"
                  rel="noreferrer"
                  data-testid="bhel-documentation-link"
                  className="inline-flex items-center gap-2 font-mono text-[12px] px-3 py-1.5 rounded border border-[#61afef]/50 bg-[#61afef]/10 text-[#61afef] hover:bg-[#61afef]/20 hover:text-white transition-colors"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                    <line x1="9" y1="15" x2="15" y2="15" />
                    <line x1="9" y1="11" x2="15" y2="11" />
                  </svg>
                  BHEL Training Assets Folder
                  <span className="text-[#5c6370]">↗</span>
                </a>
                <span className="font-mono text-[10.5px] text-[#5c6370]">
                  reports · logs · handover · Google Drive
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Section B — Certifications */}
        <div className="mt-14">
          <SectionHeader
            tag="B"
            label="[PROFESSIONAL CERTIFICATIONS]"
            color="#98c379"
            right={`${CERTS.length} verified · issued by IBM`}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {CERTS.map((c) => (
            <CertCard key={c.id} c={c} />
          ))}
        </div>

        {/* Footer signature */}
        <div className="mt-14 rounded-md border border-[#3e4451]/50 bg-[#1e2127] overflow-hidden">
          <PanelBar
            label="manifest.sig"
            right={
              <span className="font-mono text-[10px] text-[#5c6370]">
                sha256 · verified
              </span>
            }
          />
          <div className="px-5 py-4 font-mono text-[12.5px] text-[#5c6370] leading-6">
            <span className="text-[#5c6370]">// </span>
            <span className="text-[#abb2bf]">
              This manifest is compiled from official documents on file.
            </span>
            <br />
            <span className="text-[#5c6370]">// </span>
            <span className="text-[#98c379]">signed_by</span>:{" "}
            <span className="text-[#e5c07b]">Sanskriti Pal</span> ·{" "}
            <span className="text-[#5c6370]">RGIPT • B.Tech Mathematics & Computing</span>
          </div>
        </div>

        <div className="h-16" />
      </div>
    </div>
  );
}

// ---------- Sub-components ----------
function SectionHeader({ tag, label, color, right }) {
  return (
    <div className="flex items-center justify-between mb-5">
      <div className="flex items-center gap-3">
        <span
          className="font-mono text-[11px] font-bold px-2 py-0.5 rounded"
          style={{
            color,
            background: `${color}12`,
            border: `1px solid ${color}55`,
          }}
        >
          {tag}
        </span>
        <span
          className="font-mono text-[13px] tracking-[0.15em] font-semibold"
          style={{ color }}
        >
          {label}
        </span>
      </div>
      <span className="font-mono text-[10.5px] uppercase tracking-widest text-[#5c6370]">
        {right}
      </span>
    </div>
  );
}

function MetaChip({ k, v, c }) {
  return (
    <div className="rounded-md border border-[#3e4451]/60 bg-[#21252b] px-4 py-3">
      <div className="font-mono text-[10px] uppercase tracking-widest text-[#5c6370]">
        {k}
      </div>
      <div className="font-mono text-xl font-bold mt-0.5" style={{ color: c }}>
        {v}
      </div>
    </div>
  );
}

function CertCard({ c }) {
  return (
    <div
      data-testid={`cert-card-${c.id}`}
      className="group relative rounded-xl border overflow-hidden bg-[#21252b] hover:bg-[#252a33] transition-all hover:-translate-y-0.5"
      style={{
        borderColor: `${c.accent}30`,
        boxShadow: `0 0 0 1px ${c.accent}10, 0 8px 24px -12px ${c.accent}25`,
      }}
    >
      {/* Accent bar */}
      <div
        className="h-1 w-full"
        style={{
          background: `linear-gradient(90deg, ${c.accent} 0%, ${c.accent}44 100%)`,
        }}
      />

      <div className="p-5">
        <div className="flex items-start justify-between mb-3">
          <div
            className="font-mono text-[10.5px] tracking-widest text-[#5c6370] uppercase"
          >
            module · {c.idx}
          </div>
          <IssuerBadge accent={c.accent} />
        </div>

        <h3
          className="font-semibold text-white text-[15px] leading-snug min-h-[3rem]"
          title={c.title}
        >
          {c.title}
        </h3>

        {/* Meta */}
        <div className="mt-4 grid grid-cols-1 gap-1.5 font-mono text-[11.5px]">
          <MetaRow k="issuer" v={c.issuer} vColor="#e5c07b" />
          <MetaRow k="issued" v={c.issued} vColor="#abb2bf" />
          <MetaRow k="credential" v={c.credentialId} vColor={c.accent} truncate />
        </div>

        {/* Tags */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {c.tags.map((t) => (
            <span
              key={t}
              className="font-mono text-[10.5px] px-1.5 py-0.5 rounded border border-[#3e4451] text-[#abb2bf] bg-[#1e2127]"
            >
              {t}
            </span>
          ))}
        </div>

        {/* Verified strip */}
        <a
          href={c.verifyUrl}
          target="_blank"
          rel="noreferrer"
          data-testid={`cert-verify-${c.id}`}
          className="mt-5 pt-4 border-t border-[#3e4451]/40 flex items-center justify-between hover:bg-white/[0.02] -mx-5 -mb-5 px-5 pb-4 transition-colors"
        >
          <div className="flex items-center gap-1.5">
            <VerifiedIcon color={c.accent} />
            <span
              className="font-mono text-[11px] font-semibold"
              style={{ color: c.accent }}
            >
              VERIFIED
            </span>
          </div>
          <span className="font-mono text-[10.5px] font-medium group-hover:underline underline-offset-2 transition-colors" style={{ color: c.accent }}>
            Verify Module ↗
          </span>
        </a>
      </div>
    </div>
  );
}

function MetaRow({ k, v, vColor, truncate }) {
  return (
    <div className="flex items-baseline gap-2">
      <span className="text-[#e06c75] shrink-0 w-[74px]">{k}</span>
      <span className="text-[#5c6370]">:</span>
      <span className={truncate ? "truncate" : ""} style={{ color: vColor }}>
        {v}
      </span>
    </div>
  );
}

function IssuerBadge({ accent }) {
  return (
    <div
      className="flex items-center gap-1.5 font-mono text-[10px] px-1.5 py-0.5 rounded"
      style={{
        color: accent,
        background: `${accent}12`,
        border: `1px solid ${accent}55`,
      }}
    >
      <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
        <path d="M4 6h16M4 10h16M4 14h16M4 18h10" strokeWidth="2" stroke="currentColor" fill="none" />
      </svg>
      IBM
    </div>
  );
}

function VerifiedIcon({ color }) {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
      <path
        d="M12 2l2.5 1.8L17.5 3l1.2 3 3 1.2-.8 3 1.8 2.5-1.8 2.5.8 3-3 1.2-1.2 3-3-.8L12 22l-2.5-1.8L6.5 21l-1.2-3-3-1.2.8-3L1.3 12l1.8-2.5-.8-3 3-1.2L6.5 3l3 .8L12 2z"
        fill={color}
        opacity="0.25"
      />
      <path
        d="M8 12l3 3 5-6"
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
