import React, { useEffect, useRef, useState } from "react";
import { PanelBar, ProjectHeader, ProjectFooterNotes } from "./SafePasteTab";

const EVENTS = [
  {
    event: "Anomalous Traffic Spike Detected",
    packets_per_sec: 7420,
    mitigation: "iptables IP block",
    src_ip: "185.220.101.44",
    severity: "HIGH",
  },
  {
    event: "SYN Flood — sustained",
    packets_per_sec: 12980,
    mitigation: "SYN cookie enabled",
    src_ip: "45.83.64.19",
    severity: "CRITICAL",
  },
  {
    event: "Port scan (nmap fingerprint)",
    packets_per_sec: 640,
    mitigation: "portsentry drop",
    src_ip: "103.219.42.7",
    severity: "MED",
  },
  {
    event: "Credential stuffing (SSH)",
    packets_per_sec: 210,
    mitigation: "fail2ban jail extended",
    src_ip: "94.102.61.7",
    severity: "HIGH",
  },
  {
    event: "DNS tunneling suspected",
    packets_per_sec: 480,
    mitigation: "egress DNS whitelist",
    src_ip: "91.132.5.202",
    severity: "MED",
  },
  {
    event: "Lateral movement — SMB probe",
    packets_per_sec: 89,
    mitigation: "microsegmentation policy applied",
    src_ip: "10.14.221.9",
    severity: "HIGH",
  },
  {
    event: "TLS fingerprint mismatch",
    packets_per_sec: 33,
    mitigation: "JA3 blocklist updated",
    src_ip: "203.0.113.42",
    severity: "LOW",
  },
];

const SEV_COLOR = {
  CRITICAL: "#e06c75",
  HIGH: "#d19a66",
  MED: "#e5c07b",
  LOW: "#61afef",
};

function shortHash() {
  const hex = "0123456789abcdef";
  let s = "0x";
  for (let i = 0; i < 8; i++) s += hex[Math.floor(Math.random() * 16)];
  return s;
}

export default function SecurityIDPSTab() {
  const [logs, setLogs] = useState(() => seed(3));
  const [tick, setTick] = useState(0);
  const scrollerRef = useRef(null);

  useEffect(() => {
    const id = setInterval(() => {
      setLogs((prev) => {
        const src = EVENTS[Math.floor(Math.random() * EVENTS.length)];
        const item = {
          ...src,
          ts: new Date().toISOString(),
          blockchain_tx: `${shortHash()}... Committed`,
          id: crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36),
        };
        const next = [item, ...prev];
        return next.slice(0, 25);
      });
      setTick((t) => t + 1);
    }, 3000);
    return () => clearInterval(id);
  }, []);

  const committed = 4821 + tick;

  return (
    <div className="w-full h-full overflow-auto" data-testid="security-tab-content">
      <div className="px-6 md:px-10 py-8 max-w-[1400px] mx-auto">
        <ProjectHeader
          badge="Project · 02"
          badgeColor="#e5c07b"
          title="AI-Driven Blockchain IDPS"
          subtitle="A cybersecurity defense platform that combines ML-based anomaly detection with Hyperledger Fabric. Every mitigation is recorded as an immutable, auditable event."
          tags={["Python", "Hyperledger Fabric", "sklearn", "gRPC", "iptables"]}
        />

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Left: description + architecture bullets */}
          <div className="lg:col-span-2 space-y-4">
            <div className="rounded-md border border-[#3e4451]/70 bg-[#21252b] p-5">
              <div className="font-mono text-[10.5px] uppercase tracking-widest text-[#5c6370]">
                what it does
              </div>
              <h3 className="text-lg font-semibold text-[#61afef] mt-1">
                Detect → Mitigate → Commit
              </h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-[#abb2bf]">
                A rolling window of packet metadata is embedded and scored by
                an ensemble anomaly model. Above the threshold, the enforcement
                agent triggers <code className="font-mono text-[#98c379]">iptables</code> rules
                and writes an evidence chit to the Fabric ledger for
                downstream SOC audit.
              </p>
            </div>

            <div className="rounded-md border border-[#3e4451]/70 bg-[#21252b] p-5">
              <div className="font-mono text-[10.5px] uppercase tracking-widest text-[#5c6370]">
                pipeline
              </div>
              <ol className="mt-2 space-y-2 text-[13.5px] text-[#abb2bf]">
                <PipelineStep n="01" t="Ingest" d="Zeek + NetFlow → Kafka" />
                <PipelineStep n="02" t="Detect" d="IsolationForest + LSTM ensemble" />
                <PipelineStep n="03" t="Mitigate" d="Enforcement agent → iptables / eBPF" />
                <PipelineStep n="04" t="Commit" d="Fabric chaincode — tamper-proof chit" />
              </ol>
            </div>

            <div className="rounded-md border border-[#3e4451]/70 bg-[#21252b] p-5">
              <div className="grid grid-cols-3 gap-3 text-center">
                <MicroStat k="threats/min" v={((tick % 60) + 12).toString()} c="#e06c75" />
                <MicroStat k="tx committed" v={committed.toLocaleString()} c="#98c379" />
                <MicroStat k="peers" v="4/4" c="#61afef" />
              </div>
            </div>
          </div>

          {/* Right: Fabric stream */}
          <div className="lg:col-span-3 rounded-md border border-[#3e4451]/70 bg-[#1e2127] overflow-hidden flex flex-col">
            <PanelBar
              label="Simulated Fabric Ledger Stream"
              right={
                <span className="flex items-center gap-2 font-mono text-[10.5px]">
                  <span className="w-2 h-2 rounded-full bg-[#98c379] pulse-dot" />
                  <span className="text-[#98c379]">STREAMING · fabric://mychannel</span>
                </span>
              }
            />
            <div
              ref={scrollerRef}
              data-testid="ledger-stream"
              className="p-4 space-y-2.5 max-h-[560px] overflow-auto"
            >
              {logs.map((l, idx) => (
                <LedgerCard key={l.id} log={l} isNew={idx === 0} />
              ))}
            </div>
            <div className="border-t border-[#3e4451]/50 px-4 py-2 flex items-center justify-between font-mono text-[11px] text-[#5c6370]">
              <span>block-height: {(120451 + tick).toLocaleString()}</span>
              <span>consensus: RAFT · orderer0 (leader)</span>
            </div>
          </div>
        </div>

        <ProjectFooterNotes
          items={[
            {
              t: "Why blockchain?",
              d: "Security events should be tamper-resistant. Hyperledger Fabric provides an immutable audit trail for every mitigation.",
            },
            {
              t: "Why ensemble?",
              d: "Isolation Forest detects unusual behavior, while LSTM captures patterns over time. Combining both reduces false positives.",
            },
            {
              t: "Deployment",
              d: "Python handles detection, Go powers the blockchain layer, and Docker ties everything together for deployment.",
            },
          ]}
        />
      </div>
    </div>
  );
}

function seed(n) {
  const out = [];
  for (let i = 0; i < n; i++) {
    const src = EVENTS[i % EVENTS.length];
    out.push({
      ...src,
      ts: new Date(Date.now() - i * 3400).toISOString(),
      blockchain_tx: `${shortHash()}... Committed`,
      id: `seed-${i}`,
    });
  }
  return out;
}

function LedgerCard({ log, isNew }) {
  const sev = SEV_COLOR[log.severity] || "#abb2bf";
  return (
    <div
      className={`rounded-md border border-[#3e4451]/60 bg-[#21252b] font-mono text-[12.5px] leading-6 px-4 py-3 ${
        isNew ? "log-slide-in" : ""
      }`}
      style={{ borderLeft: `3px solid ${sev}` }}
    >
      <div className="flex items-center justify-between mb-1.5">
        <span style={{ color: sev }} className="font-semibold">
          {log.event}
        </span>
        <span className="text-[10.5px] text-[#5c6370]">{log.ts.split("T")[1]?.slice(0, 8)}</span>
      </div>
      <div className="grid grid-cols-2 gap-x-4 gap-y-0.5">
        <KV k="packets_per_sec" v={log.packets_per_sec} vColor="#d19a66" />
        <KV k="severity" v={`"${log.severity}"`} vColor={sev} />
        <KV k="src_ip" v={`"${log.src_ip}"`} vColor="#98c379" />
        <KV k="mitigation" v={`"${log.mitigation}"`} vColor="#98c379" />
        <KV k="blockchain_tx" v={`"${log.blockchain_tx}"`} vColor="#c678dd" span={2} />
      </div>
    </div>
  );
}

function KV({ k, v, vColor, span = 1 }) {
  return (
    <div className={span === 2 ? "col-span-2" : ""}>
      <span className="text-[#e06c75]">{k}</span>
      <span className="text-[#abb2bf]">: </span>
      <span style={{ color: vColor }}>{String(v)}</span>
      <span className="text-[#5c6370]">,</span>
    </div>
  );
}

function PipelineStep({ n, t, d }) {
  return (
    <li className="flex items-start gap-3">
      <span className="font-mono text-[11px] text-[#5c6370] mt-0.5">{n}</span>
      <div>
        <div className="text-[#e5c07b] font-medium">{t}</div>
        <div className="text-[12.5px] text-[#abb2bf]">{d}</div>
      </div>
    </li>
  );
}

function MicroStat({ k, v, c }) {
  return (
    <div>
      <div className="font-mono text-2xl font-bold" style={{ color: c }}>
        {v}
      </div>
      <div className="font-mono text-[10px] uppercase tracking-widest text-[#5c6370]">
        {k}
      </div>
    </div>
  );
}
