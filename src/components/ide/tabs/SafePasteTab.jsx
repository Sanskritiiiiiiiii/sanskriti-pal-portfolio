import React, { useMemo, useState } from "react";

const WARNINGS = [
  {
    tone: "yellow",
    title: "Duplication",
    body: "Similar implementation already exists in utils/date.ts.",
    tag: "static-analysis",
  },
  {
    tone: "red",
    title: "Architecture",
    body:
      "Direct DB query detected. Bypassing repository abstraction pattern.",
    tag: "arch-lint",
  },
  {
    tone: "purple",
    title: "Hallucination",
    body:
      "Referenced fn `useDebounceValue()` not found in project — likely fabricated import.",
    tag: "ghost-symbol",
  },
  {
    tone: "cyan",
    title: "Security",
    body:
      "Raw string interpolation in query. Potential SQLi surface — parameterize.",
    tag: "cwe-089",
  },
];

const TONE = {
  yellow: { fg: "#e5c07b", bg: "rgba(229,192,123,0.08)", bd: "#e5c07b55" },
  red:    { fg: "#e06c75", bg: "rgba(224,108,117,0.08)", bd: "#e06c7555" },
  purple: { fg: "#c678dd", bg: "rgba(198,120,221,0.08)", bd: "#c678dd55" },
  cyan:   { fg: "#56b6c2", bg: "rgba(86,182,194,0.08)",  bd: "#56b6c255" },
};

export default function SafePasteTab() {
  const [code, setCode] = useState("");
  const typed = code.trim().length > 0;

  const analysis = useMemo(() => {
    if (!typed) return { score: 0, warnings: [] };
    // Deterministic pseudo-analysis based on input length/content
    const score = Math.min(97, 42 + Math.floor(code.length / 4));
    const visible = WARNINGS.slice(
      0,
      Math.min(WARNINGS.length, Math.max(2, Math.floor(code.length / 40) + 2))
    );
    return { score, warnings: visible };
  }, [code, typed]);

  return (
    <div className="w-full h-full overflow-auto" data-testid="safepaste-tab-content">
      <div className="px-6 md:px-10 py-8 max-w-[1400px] mx-auto">
        <ProjectHeader
          badge="Project · 01"
          badgeColor="#56b6c2"
          title="SafePaste AI"
          subtitle="A pre-commit gatekeeper for AI-generated code. Catches duplication, architectural drift, and hallucinated symbols before the LLM output ever hits main."
          tags={["TypeScript", "Python", "AST", "Sentence Transformers", "VS Code API"]}
        />

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left: mock editor */}
          <div className="rounded-md border border-[#3e4451]/70 bg-[#1e2127] overflow-hidden flex flex-col">
            <PanelBar
              label="paste.tsx"
              right={<span className="font-mono text-[10px] text-[#5c6370]">UTF-8 · LF · TypeScript</span>}
            />
            <div className="flex-1 flex min-h-[360px]">
              <div className="font-mono text-[12.5px] py-3 bg-[#1a1d23] border-r border-[#3e4451]/40">
                {Array.from({ length: 18 }).map((_, i) => (
                  <div key={i} className="gutter-line leading-6">
                    {i + 1}
                  </div>
                ))}
              </div>
              <textarea
                data-testid="safepaste-textarea"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="// Paste AI-generated code here..."
                className="code-input font-mono text-[13.5px] leading-6 w-full p-3"
                spellCheck={false}
              />
            </div>
            <div className="border-t border-[#3e4451]/40 px-3 py-1.5 flex items-center justify-between text-[11px] font-mono text-[#5c6370]">
              <span>chars: {code.length}</span>
              <span>{typed ? "analysis: live" : "waiting for input…"}</span>
            </div>
          </div>

          {/* Right: diagnostic panel */}
          <div className="rounded-md border border-[#3e4451]/70 bg-[#21252b] overflow-hidden flex flex-col">
            <PanelBar
              label="diagnostics"
              right={
                <span className="flex items-center gap-2 font-mono text-[10.5px]">
                  <span
                    className={`w-2 h-2 rounded-full ${typed ? "bg-[#e06c75] pulse-dot" : "bg-[#5c6370]"}`}
                  />
                  <span className={typed ? "text-[#e06c75]" : "text-[#5c6370]"}>
                    {typed ? "ISSUES DETECTED" : "IDLE"}
                  </span>
                </span>
              }
            />

            <div className="p-5 flex-1 overflow-auto">
              {/* Risk gauge */}
              <div className="mb-5">
                <div className="flex items-baseline justify-between mb-2">
                  <div className="font-mono text-[11px] uppercase tracking-widest text-[#5c6370]">
                    Risk score
                  </div>
                  <div
                    className="font-mono text-2xl font-bold"
                    style={{ color: typed ? "#e06c75" : "#5c6370" }}
                  >
                    {analysis.score}/100
                  </div>
                </div>
                <div className="h-2 rounded-full bg-[#1e2127] overflow-hidden">
                  <div
                    className="h-full transition-all duration-500"
                    style={{
                      width: `${analysis.score}%`,
                      background:
                        analysis.score > 70
                          ? "linear-gradient(90deg,#e5c07b,#e06c75)"
                          : analysis.score > 40
                          ? "#e5c07b"
                          : "#98c379",
                    }}
                  />
                </div>
              </div>

              {!typed && (
                <div className="rounded-md border border-dashed border-[#3e4451] px-4 py-8 text-center">
                  <div className="font-mono text-[13px] text-[#5c6370]">
                    Awaiting input.<br />
                    Start typing on the left panel to trigger the gatekeeper.
                  </div>
                </div>
              )}

              {typed && (
                <div className="space-y-3">
                  {analysis.warnings.map((w, i) => (
                    <WarnCard key={i} w={w} delay={i * 80} />
                  ))}
                  <div className="pt-2 mt-2 border-t border-[#3e4451]/50 font-mono text-[11px] text-[#5c6370]">
                    Signals emitted: {analysis.warnings.length} · engine v1.4 · latency 24ms
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <ProjectFooterNotes
          items={[
            {
              t: "Duplicate Detection",
              d: "Finds structurally similar code using AST comparisons instead of simple text matching.",
            },
            {
              t: "Reference Validation",
              d: "Detects imports and symbols that don't exist before code is committed.",
            },
            {
              t: "Architecture Checks",
              d: "Warns when generated code breaks project structure or module boundaries.",
            },
          ]}
        />
      </div>
    </div>
  );
}

function WarnCard({ w, delay = 0 }) {
  const t = TONE[w.tone];
  return (
    <div
      className="warn-pop rounded-md border p-3.5"
      style={{
        borderColor: t.bd,
        background: t.bg,
        animationDelay: `${delay}ms`,
      }}
    >
      <div className="flex items-start gap-3">
        <span
          className="mt-0.5 shrink-0 font-mono text-[11px] px-1.5 py-0.5 rounded"
          style={{ color: t.fg, border: `1px solid ${t.bd}` }}
        >
          ⚠ {w.title.toUpperCase()}
        </span>
        <div className="flex-1">
          <div className="text-[13.5px] leading-snug text-[#dcdfe4]">
            {w.body}
          </div>
          <div className="mt-1 font-mono text-[11px] text-[#5c6370]">
            [{w.tag}]
          </div>
        </div>
      </div>
    </div>
  );
}

export function PanelBar({ label, right }) {
  return (
    <div className="flex items-center justify-between px-3 py-2 border-b border-[#3e4451]/60 bg-[#2c313a]/70">
      <div className="flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-[#e06c75]" />
        <span className="w-2 h-2 rounded-full bg-[#e5c07b]" />
        <span className="w-2 h-2 rounded-full bg-[#98c379]" />
        <span className="ml-2 font-mono text-[11px] text-[#abb2bf]">{label}</span>
      </div>
      <div>{right}</div>
    </div>
  );
}

export function ProjectHeader({ badge, badgeColor, title, subtitle, tags = [], link }) {
  return (
    <div>
      <div className="flex items-center gap-3 flex-wrap">
        <span
          className="font-mono text-[10.5px] uppercase tracking-[0.2em] px-2 py-1 rounded"
          style={{
            color: badgeColor,
            border: `1px solid ${badgeColor}55`,
            background: `${badgeColor}12`,
          }}
        >
          {badge}
        </span>
        {link && (
          <a
            href={link}
            target="_blank"
            rel="noreferrer"
            data-testid={`project-live-link-${badge}`}
            className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.1em] px-3 py-1.5 rounded border border-[#98c379]/50 bg-[#98c379]/10 text-[#98c379] hover:bg-[#98c379]/20 hover:text-white transition-colors"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#98c379] pulse-dot" />
            🌐 Launch Live Production App
            <span className="opacity-70">↗</span>
          </a>
        )}
      </div>
      <h1 className="mt-3 text-3xl md:text-4xl font-extrabold tracking-tight text-white">
        {title}
      </h1>
      <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-[#abb2bf]">
        {subtitle}
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        {tags.map((t) => (
          <span
            key={t}
            className="font-mono text-[11px] px-2 py-0.5 rounded border border-[#3e4451] text-[#abb2bf] bg-[#21252b]"
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

export function ProjectFooterNotes({ items }) {
  return (
    <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-3">
      {items.map((it, i) => (
        <div
          key={i}
          className="rounded-md border border-[#3e4451]/60 bg-[#21252b] p-4"
        >
          <div className="font-mono text-[10.5px] uppercase tracking-widest text-[#5c6370]">
            note {String(i + 1).padStart(2, "0")}
          </div>
          <div className="mt-1 font-semibold text-[#e5c07b]">{it.t}</div>
          <p className="mt-1 text-[13px] text-[#abb2bf] leading-relaxed">
            {it.d}
          </p>
        </div>
      ))}
    </div>
  );
}
