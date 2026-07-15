import React from "react";
import { PROFILE } from "../../../lib/portfolioConfig";

const Kw = ({ children }) => <span style={{ color: "#c678dd" }}>{children}</span>;
const Str = ({ children }) => <span style={{ color: "#98c379" }}>{children}</span>;
const Fn = ({ children }) => <span style={{ color: "#61afef" }}>{children}</span>;
const Cmt = ({ children }) => <span style={{ color: "#5c6370", fontStyle: "italic" }}>{children}</span>;

export default function ReadmeTab() {
  return (
    <div className="w-full h-full overflow-auto" data-testid="readme-tab-content">
      <div className="mx-auto max-w-4xl px-8 md:px-12 py-10 md:py-14">
        <div className="mb-3 flex items-center gap-3">
          <span className="font-mono text-[11px] text-[#5c6370]">
            # Markdown Preview · README.md
          </span>
          <span className="h-px flex-1 bg-[#3e4451]/60" />
        </div>

        {/* Author + role block */}
        <div className="mb-6 flex items-center gap-3 font-mono text-[11.5px] text-[#5c6370]">
          <span className="text-[#c678dd]">@author</span>
          <span className="text-[#e5c07b]">{PROFILE.name}</span>
          <span className="text-[#3e4451]">·</span>
          <a href={PROFILE.github} target="_blank" rel="noreferrer" className="text-[#61afef] hover:underline">github/{PROFILE.githubHandle}</a>
        </div>

        {/* Headline — official About Me */}
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.1]">
          <span className="text-[#5c6370] font-mono text-3xl sm:text-4xl lg:text-5xl mr-2">#</span>
          {PROFILE.name}
        </h1>
        <p className="mt-3 text-base sm:text-lg font-semibold text-[#61afef]">
          <span className="font-bold">Systems Engineering &amp; Applied AI</span>
          <span className="mx-2 text-[#5c6370]">|</span>
          <span className="text-[#abb2bf]">RGIPT</span>
        </p>

        <p className="mt-4 text-lg sm:text-xl font-semibold text-[#e5c07b]">
          I like building software that makes other software better.
        </p>

        <div className="mt-3 font-mono text-[13px] text-[#3e4451] tracking-tighter select-none overflow-hidden whitespace-nowrap">
          {"-".repeat(80)}
        </div>

        <p className="mt-5 text-[15px] md:text-base leading-relaxed text-[#abb2bf] max-w-3xl">
          Every project I build is an excuse to learn something I didn't know the day
          before.
        </p>
        {/* Contact grid */}
        <section className="mt-10">
          <div className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#5c6370] mb-3">
            ## contact_nodes
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <ContactRow k="email" v="Email" href={`mailto:${PROFILE.email}`} color="#e5c07b" />
            <ContactRow k="github" v="GitHub" href={PROFILE.github} color="#98c379" />
            <ContactRow k="linkedin" v="LinkedIn" href={PROFILE.linkedin} color="#61afef" />
            <ContactRow k="geeksforgeeks" v="GeeksforGeeks" href={PROFILE.gfg} color="#56b6c2" />
          </div>
        </section>

        {/* About */}
        <section className="mt-10">
          <div className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#5c6370] mb-3">
            ## about_execution_context
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <InfoRow k="university" v={PROFILE.university} />
            <InfoRow k="major" v={PROFILE.major} />
            <InfoRow k="location" v={PROFILE.location} />
            <InfoRow k="focus" v="Backend · Developer Tools · Applied AI · Systems" />
          </div>
        </section>

        {/* What I Build */}
        <section className="mt-10">
          <div className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#5c6370] mb-3">
            ## repositories_summary
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <Card
              title="AST Gatekeeper"
              body="Built to review AI-generated code before it reaches production, catching duplicates, architecture drift, and hidden issues early."
              color="#56b6c2"
              ref_="SafePaste_Sandbox.tsx"
            />
            <Card
              title="Anomaly + Ledger"
              body="Explores intrusion detection, anomaly monitoring, and secure audit trails in a distributed security system."
              color="#e5c07b"
              ref_="Security_IDPS.py"
            />
            <Card
              title="Enterprise MMIS"
              body="Inspired by the inventory workflows I observed during my internship at BHEL, I built my own enterprise-style management system."
              color="#c678dd"
              ref_="MMIS_Portal.tsx"
            />
          </div>
        </section>

        {/* Signature code block */}
        <section className="mt-10">
          <div className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#5c6370] mb-3">
            ## import_me
          </div>
          <div className="rounded-md border border-[#3e4451]/70 bg-[#1e2127] overflow-hidden">
            <div className="px-4 py-2 border-b border-[#3e4451]/60 flex items-center justify-between">
              <span className="font-mono text-[11px] text-[#5c6370]">signature.ts</span>
              <span className="font-mono text-[10px] text-[#5c6370]">TypeScript</span>
            </div>
            <pre className="font-mono text-[13.5px] leading-7 px-5 py-4 overflow-x-auto text-[#abb2bf]">
{`  1  `}<Cmt>{`// One import, three surfaces: web · edge · agent.`}</Cmt>{`
  2  `}<Kw>import</Kw>{` { `}<Fn>Engineer</Fn>{` } `}<Kw>from</Kw>{` `}<Str>&quot;./rgipt&quot;</Str>{`;
  3
  4  `}<Kw>export const</Kw>{` me = `}<Kw>new</Kw>{` `}<Fn>Engineer</Fn>{`({
  5     `}<span style={{color:"#e06c75"}}>name</span>{`:    `}<Str>&quot;{PROFILE.name}&quot;</Str>{`,
  6     `}<span style={{color:"#e06c75"}}>stack</span>{`:   [`}<Str>&quot;Python&quot;</Str>{`, `}<Str>&quot;FastAPI&quot;</Str>{`, `}<Str>&quot;React&quot;</Str>{`, `}<Str>&quot;Docker&quot;</Str>{`],
  7     `}<span style={{color:"#e06c75"}}>focus</span>{`:   [`}<Str>&quot;security&quot;</Str>{`, `}<Str>&quot;infra&quot;</Str>{`, `}<Str>&quot;genai&quot;</Str>{`],
  8     `}<span style={{color:"#e06c75"}}>ships</span>{`:   `}<Kw>true</Kw>{`,
  9  });`}
            </pre>
          </div>
        </section>

        <div className="h-16" />
      </div>
    </div>
  );
}

function InfoRow({ k, v }) {
  return (
    <div className="flex items-baseline gap-3 rounded-md bg-[#21252b]/60 px-4 py-2.5 border border-[#3e4451]/40">
      <span className="font-mono text-[12px] text-[#e06c75] shrink-0">{k}:</span>
      <span className="text-[14px] text-[#abb2bf]">{v}</span>
    </div>
  );
}

function ContactRow({ k, v, href, color }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      data-testid={`contact-${k}`}
      className="group flex items-center gap-3 rounded-md border border-[#3e4451]/50 bg-[#21252b] px-4 py-2.5 hover:bg-[#2c313a] transition-colors"
    >
      <span
        className="font-mono text-[11px] px-1.5 py-0.5 rounded"
        style={{ color, background: `${color}12`, border: `1px solid ${color}40` }}
      >
        {k}
      </span>
      <span className="font-mono text-[13px] text-[#abb2bf] group-hover:text-white transition-colors truncate">
        {v}
      </span>
      <span className="ml-auto text-[#5c6370] group-hover:text-[#61afef]">↗</span>
    </a>
  );
}

function Card({ title, body, color, ref_ }) {
  return (
    <div
      className="group rounded-md border p-4 bg-[#21252b]/60 hover:bg-[#2c313a] transition-colors"
      style={{ borderColor: `${color}30` }}
    >
      <div className="flex items-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full" style={{ background: color }} />
        <div className="font-semibold" style={{ color }}>{title}</div>
      </div>
      <p className="mt-2 text-[13.5px] leading-relaxed text-[#abb2bf]">{body}</p>
      {ref_ && (
        <div className="mt-3 font-mono text-[10.5px] text-[#5c6370]">
          → {ref_}
        </div>
      )}
    </div>
  );
}
