import React from "react";
import { PanelBar } from "./SafePasteTab";

const STACK = {
  languages: {
    Python:      { level: "Advanced",     years: 4, color: "#e5c07b" },
    TypeScript:  { level: "Intermediate", years: 3, color: "#61afef" },
    SQL:         { level: "Intermediate", years: 3, color: "#c678dd" },
  },

  frameworks: {
    FastAPI:         { level: "Advanced",     years: 3, color: "#98c379" },
    React:           { level: "Intermediate", years: 3, color: "#56b6c2" },
    "Tailwind CSS":  { level: "Intermediate", years: 3, color: "#56b6c2" },
  },

  infrastructure: {
    Docker:               { level: "Intermediate", years: 3, color: "#61afef" },
    "Hyperledger Fabric": { level: "Applied",      years: 1, color: "#d19a66" },
  },
};

// Rendered as pretty JSON — with light "syntax highlight".
export default function TechStackTab() {
  return (
    <div className="w-full h-full overflow-auto" data-testid="stack-tab-content">
      <div className="px-6 md:px-10 py-8 max-w-[1200px] mx-auto">
        <div className="mb-4 flex items-baseline justify-between">
          <div>
            <div className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#5c6370]">
              config
            </div>
            <h1 className="mt-1 text-3xl md:text-4xl font-extrabold tracking-tight text-white">
              Tech Stack
            </h1>
            <p className="mt-2 text-[14px] text-[#abb2bf] max-w-2xl">
              Core capabilities represented as a typed configuration, mirroring how they would appear in a production repository.
            </p>
          </div>
        </div>

        <div className="rounded-md border border-[#3e4451]/70 bg-[#1e2127] overflow-hidden">
          <PanelBar
            label="tech_stack.json"
            right={<span className="font-mono text-[10.5px] text-[#5c6370]">JSON · 2 spaces</span>}
          />

          <div className="flex">
            {/* Gutter */}
            <div className="font-mono text-[12.5px] leading-7 py-3 bg-[#1a1d23] border-r border-[#3e4451]/40 select-none">
              {Array.from({ length: 22 }).map((_, i) => (
                <div key={i} className="gutter-line">
                  {i + 1}
                </div>
              ))}
            </div>

            {/* JSON body */}
            <pre className="font-mono text-[13.5px] leading-7 py-3 pl-5 pr-6 overflow-x-auto flex-1">
{"{"}
{"\n  "}<Key k="owner" />{": "}<Val v={`"Sanskriti Pal"`} c="#98c379" />,
{"\n  "}<Key k="focus" />{": ["}
    <Val v={`"secure infrastructure"`} c="#98c379" />, <Val v={`"applied AI"`} c="#98c379" />, <Val v={`"data platforms"`} c="#98c379" />
{"],"}
{"\n"}
{Object.entries(STACK).map(([group, items], gi) => (
  <React.Fragment key={group}>
    {"\n  "}<Key k={group} />{": {"}
    {Object.entries(items).map(([name, meta], i) => (
      <React.Fragment key={name}>
        {"\n    "}<Val v={`"${name}"`} c="#e5c07b" />{": {"}
        {"\n      "}<Key k="level" />{": "}<Val v={`"${meta.level}"`} c="#98c379" />,
        {"\n      "}<Key k="years" />{": "}<Val v={meta.years} c="#d19a66" />,
        {"\n      "}<Key k="color" />{": "}<Val v={`"${meta.color}"`} c={meta.color} />
        {"\n    }"}{i < Object.entries(items).length - 1 ? "," : ""}
      </React.Fragment>
    ))}
    {"\n  }"}{gi < Object.entries(STACK).length - 1 ? "," : ""}
  </React.Fragment>
))}
{"\n}"}
            </pre>
          </div>
        </div>

        {/* Visual proficiency preview — matches the JSON above */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          {Object.entries(STACK).map(([group, items]) => (
            <div
              key={group}
              className="rounded-md border border-[#3e4451]/60 bg-[#21252b] p-4"
            >
              <div className="font-mono text-[10.5px] uppercase tracking-widest text-[#5c6370] mb-3">
                {group}
              </div>
              <ul className="space-y-2.5">
                {Object.entries(items).map(([name, meta]) => (
                  <li key={name}>
                    <div className="flex items-center justify-between text-[13px]">
                      <span style={{ color: meta.color }} className="font-medium">
                        {name}
                      </span>
                      <span className="font-mono text-[11px] text-[#5c6370]">
                        {meta.level} · {meta.years}y
                      </span>
                    </div>
                    <div className="h-[3px] mt-1 rounded bg-[#1e2127] overflow-hidden">
                      <div
                        style={{
                          width:
                            meta.level === "Advanced"
                              ? "92%"
                              : meta.level === "advanced"
                              ? "76%"
                              : "58%",
                          background: meta.color,
                        }}
                        className="h-full"
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="h-16" />
      </div>
    </div>
  );
}

function Key({ k }) {
  return <span style={{ color: "#e06c75" }}>{`"${k}"`}</span>;
}
function Val({ v, c }) {
  return <span style={{ color: c }}>{String(v)}</span>;
}
