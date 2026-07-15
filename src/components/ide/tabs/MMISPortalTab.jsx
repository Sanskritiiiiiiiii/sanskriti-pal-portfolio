import React from "react";
import { PanelBar, ProjectHeader, ProjectFooterNotes } from "./SafePasteTab";

const HIGHLIGHTS = [
  {
    n: "01",
    title: "Enterprise Context — Unified Asset Tracking for BHEL Haridwar",
    body:
      "Inspired by the inventory systems used at BHEL, this project brings materials, vouchers, and inventory records into a single application instead of scattered spreadsheets and disconnected tools.",
    tags: ["BHEL", "National Infrastructure", "Consolidation"],
    color: "#e06c75",
  },
  {
    n: "02",
    title: "Secure Active Directory Gateway & Session Hardening",
    body:
      "Users authenticate through Active Directory, and permissions are applied automatically using role-based access control to secure shared shopfloor terminals.",
    tags: ["RBAC", "Active Directory", "Session Security"],
    color: "#98c379",
  },
  {
    n: "03",
    title: "Transactional Reliability — SRV / SIV with Row-Level Locking",
    body:
      "Engineered decoupled pipelines for Store Receipt Vouchers (SRV) and Store Issue Vouchers (SIV) with row-level transactional locking to eliminate race conditions during heavy concurrent shopfloor logging — producing a tamper-proof, auditable movement history for every asset.",
    tags: ["SRV", "SIV", "Row-Level Locking", "ACID"],
    color: "#61afef",
  },
  {
    n: "04",
    title: "Inventory Code Standardization",
    body:
      "Standardized material codes into a consistent format, making search, indexing, and database queries simpler and more reliable.",
    tags: ["SQL", "Data Cleansing", "Indexing"],
    color: "#d19a66",
  },
  {
    n: "05",
    title: "Mathematical Core — Single Exponential Smoothing Forecast",
    body:
      "Built a demand forecasting module using Single Exponential Smoothing to estimate inventory requirements over the next six months.",
    tags: ["Time Series", "Forecasting", "SES"],
    color: "#c678dd",
    formula: true,
  },
];

const MOCK_INVENTORY = [
  { code: "BLR7A092K", name: "TURBINE BLADE — STAGE 3", stock: 128, min: 60,  trend: "up",   fcst: 142 },
  { code: "GEN5X118P", name: "STATOR COIL COPPER",       stock: 44,  min: 50,  trend: "down", fcst: 58 },
  { code: "HYD3P204R", name: "HYD. VALVE 40MM",          stock: 320, min: 100, trend: "flat", fcst: 305 },
  { code: "BRG9Q551S", name: "THRUST BEARING 220MM",     stock: 22,  min: 30,  trend: "down", fcst: 41 },
  { code: "INS4T877L", name: "CERAMIC INSULATOR PACK",   stock: 210, min: 80,  trend: "up",   fcst: 236 },
];

export default function MMISPortalTab() {
  return (
    <div className="w-full h-full overflow-auto" data-testid="mmis-tab-content">
      <div className="px-6 md:px-10 py-8 max-w-[1400px] mx-auto">
        <ProjectHeader
          badge="Project · 03"
          badgeColor="#c678dd"
          title="MMIS — Material Management & Inventory Control System"
          subtitle="Inspired by the material management workflows I observed during my internship at BHEL Haridwar, I built an enterprise inventory portal with secure voucher workflows, role-based access, and demand forecasting for industrial inventory planning."
          tags={["React", "TypeScript", "SQL", "Active Directory", "Forecasting"]}
          link="https://mmis-frontend.onrender.com"
        />

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Left column: highlights */}
          <div className="lg:col-span-3 space-y-4">
            {HIGHLIGHTS.map((h) => (
              <Highlight key={h.n} h={h} />
            ))}
          </div>

          {/* Right column: dashboard mock */}
          <div className="lg:col-span-2 space-y-4">
            <div className="rounded-md border border-[#3e4451]/70 bg-[#1e2127] overflow-hidden">
              <PanelBar
                label="inventory_state.tsx"
                right={
                  <span className="flex items-center gap-2 font-mono text-[10.5px] text-[#5c6370]">
                    <span className="w-2 h-2 rounded-full bg-[#61afef] pulse-dot" />
                    read-only preview
                  </span>
                }
              />
              <pre className="font-mono text-[12px] leading-6 px-4 py-3 text-[#abb2bf] overflow-x-auto">
<span style={{color:"#c678dd"}}>type</span> <span style={{color:"#e5c07b"}}>InventoryState</span> = {"{"}
{`  `}<span style={{color:"#e06c75"}}>material_code</span>: <span style={{color:"#e5c07b"}}>string</span>;   <span style={{color:"#5c6370",fontStyle:"italic"}}>{`// dashless, alphanumeric`}</span>
{`  `}<span style={{color:"#e06c75"}}>on_hand</span>:       <span style={{color:"#e5c07b"}}>number</span>;
{`  `}<span style={{color:"#e06c75"}}>reorder_at</span>:    <span style={{color:"#e5c07b"}}>number</span>;
{`  `}<span style={{color:"#e06c75"}}>ses_forecast</span>:  <span style={{color:"#e5c07b"}}>number</span>;    <span style={{color:"#5c6370",fontStyle:"italic"}}>{`// F_{t+1}`}</span>
{`  `}<span style={{color:"#e06c75"}}>trend</span>:         <span style={{color:"#98c379"}}>&quot;up&quot;</span> | <span style={{color:"#98c379"}}>&quot;down&quot;</span> | <span style={{color:"#98c379"}}>&quot;flat&quot;</span>;
{"};"}
              </pre>
            </div>

            <div className="rounded-md border border-[#3e4451]/70 bg-[#21252b] overflow-hidden">
              <PanelBar
                label="Shopfloor Snapshot · Bay-3"
                right={<span className="font-mono text-[10.5px] text-[#5c6370]">BHEL / HW / Rot-01</span>}
              />
              <div className="p-3">
                <div className="font-mono text-[10.5px] uppercase tracking-widest text-[#5c6370] grid grid-cols-12 gap-2 px-1 pb-2 border-b border-[#3e4451]/40">
                  <div className="col-span-3">code</div>
                  <div className="col-span-5">material</div>
                  <div className="col-span-2 text-right">stock</div>
                  <div className="col-span-2 text-right">forecast</div>
                </div>
                <div className="mt-1">
                  {MOCK_INVENTORY.map((m) => {
                    const low = m.stock < m.min;
                    return (
                      <div
                        key={m.code}
                        className="font-mono text-[12px] grid grid-cols-12 gap-2 items-center px-1 py-1.5 border-b border-[#3e4451]/20"
                      >
                        <div className="col-span-3 text-[#61afef]">{m.code}</div>
                        <div className="col-span-5 text-[#abb2bf] truncate">{m.name}</div>
                        <div className={`col-span-2 text-right font-semibold ${low ? "text-[#e06c75]" : "text-[#98c379]"}`}>
                          {m.stock}
                        </div>
                        <div className="col-span-2 text-right text-[#e5c07b] flex items-center justify-end gap-1">
                          <TrendGlyph t={m.trend} />
                          {m.fcst}
                        </div>
                      </div>
                    );
                  })}
                </div>
                <MiniChart />
              </div>
            </div>
          </div>
        </div>

        <ProjectFooterNotes
          items={[
            {
              t: "Deployment context",
              d: "Deployed on Render with authentication, inventory workflows, forecasting, and admin controls available in one application.",
            },
            {
              t: "Why SES?",
              d: "I chose Single Exponential Smoothing because it's simple, interpretable, and works well for stable inventory demand.",
            },
            {
              t: "Ops posture",
              d: "Authentication, role-based permissions, and standardized inventory records help keep day-to-day operations secure and consistent.",
            },
          ]}
        />
      </div>
    </div>
  );
}

function Highlight({ h }) {
  return (
    <div
      className="rounded-md border p-5 bg-[#21252b]"
      style={{ borderColor: `${h.color}30` }}
    >
      <div className="flex items-start gap-4">
        <div
          className="font-mono text-lg font-bold shrink-0"
          style={{ color: h.color, minWidth: 34 }}
        >
          {h.n}
        </div>
        <div className="flex-1">
          <h3 className="text-[16px] font-semibold text-white">{h.title}</h3>
          <p className="mt-2 text-[13.5px] leading-relaxed text-[#abb2bf]">
            {h.body}
          </p>

          {h.formula && (
            <div className="mt-3 rounded bg-[#1e2127] border border-[#3e4451]/60 px-4 py-3 font-mono text-[13.5px] text-[#abb2bf] overflow-x-auto">
              <span style={{ color: "#61afef" }}>F</span>
              <sub style={{ color: "#5c6370" }}>t+1</sub>
              <span className="mx-2 text-[#5c6370]">=</span>
              <span style={{ color: "#c678dd" }}>α</span>
              <span style={{ color: "#61afef" }}> · D</span>
              <sub style={{ color: "#5c6370" }}>t</sub>
              <span className="mx-2 text-[#5c6370]">+</span>
              <span style={{ color: "#5c6370" }}>(</span>
              <span style={{ color: "#e06c75" }}>1</span>
              <span className="mx-1 text-[#5c6370]">−</span>
              <span style={{ color: "#c678dd" }}>α</span>
              <span style={{ color: "#5c6370" }}>)</span>
              <span style={{ color: "#61afef" }}> · F</span>
              <sub style={{ color: "#5c6370" }}>t</sub>
              <span className="ml-3 text-[#5c6370]">// single exponential smoothing</span>
            </div>
          )}

          <div className="mt-3 flex flex-wrap gap-2">
            {h.tags.map((t) => (
              <span
                key={t}
                className="font-mono text-[10.5px] px-2 py-0.5 rounded border"
                style={{
                  color: h.color,
                  borderColor: `${h.color}55`,
                  background: `${h.color}0F`,
                }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function TrendGlyph({ t }) {
  if (t === "up") return <span className="text-[#98c379]">▲</span>;
  if (t === "down") return <span className="text-[#e06c75]">▼</span>;
  return <span className="text-[#5c6370]">◆</span>;
}

// Tiny inline SVG sparkline for the forecast horizon
function MiniChart() {
  const data = [24, 28, 26, 32, 40, 44, 42, 55, 60, 58, 66, 72];
  const w = 340, h = 68, pad = 6;
  const max = Math.max(...data), min = Math.min(...data);
  const pts = data
    .map((v, i) => {
      const x = pad + (i * (w - pad * 2)) / (data.length - 1);
      const y = h - pad - ((v - min) / (max - min)) * (h - pad * 2);
      return `${x},${y}`;
    })
    .join(" ");
  const area = `${pad},${h - pad} ${pts} ${w - pad},${h - pad}`;
  return (
    <div className="mt-3 rounded bg-[#1e2127] border border-[#3e4451]/40 p-2">
      <div className="flex items-center justify-between px-1 pb-1">
        <span className="font-mono text-[10px] uppercase tracking-widest text-[#5c6370]">
          6-month forecast — Bay-3
        </span>
        <span className="font-mono text-[10px] text-[#98c379]">α = 0.42</span>
      </div>
      <svg width="100%" height={h} viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none">
        <polygon points={area} fill="url(#gr)" opacity="0.7" />
        <polyline points={pts} fill="none" stroke="#61afef" strokeWidth="1.8" />
        <defs>
          <linearGradient id="gr" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#61afef" stopOpacity="0.55" />
            <stop offset="1" stopColor="#61afef" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
