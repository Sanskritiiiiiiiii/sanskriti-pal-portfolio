import React, { useEffect, useRef, useState, useCallback } from "react";
import { PROFILE } from "../../lib/portfolioConfig";

// ---------- Line rendering primitives ----------
const line = (text, color = "#abb2bf") => ({ kind: "text", text, color });
const raw = (node) => ({ kind: "node", node });
const spacer = () => ({ kind: "text", text: " ", color: "#abb2bf" });
const promptLine = (cmd) => ({ kind: "prompt", cmd });

// ---------- Command table ----------
function makeCommands({ openTab }) {
  const HELP_NODES = ["about", "projects", "profiles", "clear"];

  const link = (label, href) =>
    raw(
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className="text-[#61afef] underline decoration-dotted underline-offset-2 hover:text-white"
      >
        {label}
      </a>
    );

  return {
    help: () => [
      line("Available nodes:", "#5c6370"),
      raw(
        <span>
          {HELP_NODES.map((c, i) => (
            <React.Fragment key={c}>
              <span className="text-[#98c379] font-semibold">{c}</span>
              {i < HELP_NODES.length - 1 && (
                <span className="text-[#3e4451] mx-2">·</span>
              )}
            </React.Fragment>
          ))}
        </span>
      ),
      line("Tip: type a node name and press ↵.", "#5c6370"),
    ],

    about: () => [
      raw(
        <span className="text-[#abb2bf]">
          Self-driven engineer bridging the gap between rigorous mathematical
          logic and production full-stack systems. Specialized in creating
          secure runtime environments, <span className="text-[#e5c07b]">AST parsing</span>,
          and robust transactional backends. Building tools for the modern
          AI-assisted engineering workflow.
        </span>
      ),
    ],

    projects: () => [
      line("Index of active repositories:", "#5c6370"),
      raw(
        <ProjectLink
          n="1"
          file="SafePaste_Sandbox.tsx"
          desc="AST & LLM hallucination pre-commit gatekeeper."
          onOpen={() => openTab && openTab("safepaste")}
          testid="term-project-safepaste"
        />
      ),
      raw(
        <ProjectLink
          n="2"
          file="Security_IDPS.py"
          desc="ML-driven anomaly detection over Hyperledger Fabric."
          onOpen={() => openTab && openTab("security")}
          testid="term-project-security"
        />
      ),
      raw(
        <ProjectLink
          n="3"
          file="MMIS_Portal.tsx"
          desc="Industrial supply chain portal engineered for BHEL Haridwar."
          onOpen={() => openTab && openTab("mmis")}
          testid="term-project-mmis"
        />
      ),
    ],

    profiles: () => [
      line("Live routes to professional profiles:", "#5c6370"),
      raw(
        <div className="grid grid-cols-1 gap-0.5">
          <ProfileRow label="GitHub" node={link(PROFILE.github, PROFILE.github)} />
          <ProfileRow label="LinkedIn" node={link(PROFILE.linkedin, PROFILE.linkedin)} />
          <ProfileRow label="GeeksforGeeks" node={link(PROFILE.gfg, PROFILE.gfg)} />
          <ProfileRow label="Email" node={link(PROFILE.email, `mailto:${PROFILE.email}`)} />
        </div>
      ),
    ],

    clear: () => "CLEAR",

    // Aliases (kept minimal — hidden from help)
    "ls": () => [line("README.md  SafePaste_Sandbox.tsx  Security_IDPS.py  MMIS_Portal.tsx  Tech_Stack.json", "#61afef")],
    "whoami": () => [line(PROFILE.name, "#e5c07b")],
    "pwd": () => [line("/portfolio/src", "#61afef")],
  };
}

function ProjectLink({ n, file, desc, onOpen, testid }) {
  return (
    <div className="flex items-baseline gap-2">
      <span className="text-[#5c6370] font-mono">{n}.</span>
      <button
        onClick={onOpen}
        data-testid={testid}
        className="text-[#56b6c2] hover:text-white hover:underline decoration-dotted underline-offset-2"
      >
        {file}
      </button>
      <span className="text-[#5c6370]">→</span>
      <span className="text-[#abb2bf]">{desc}</span>
    </div>
  );
}

function ProfileRow({ label, node }) {
  return (
    <div className="flex items-baseline gap-2">
      <span className="text-[#e06c75] font-mono w-32 shrink-0">{label}:</span>
      <span className="truncate">{node.node ?? node}</span>
    </div>
  );
}

// ---------- Terminal component ----------
export default function Terminal({ collapsed, onToggle, onOpenTab, size = "normal", onCycleSize }) {
  const [buffer, setBuffer] = useState([]);
  const [input, setInput] = useState("");
  const [ready, setReady] = useState(false); // finished intro?
  const [history, setHistory] = useState([]);
  const [histIdx, setHistIdx] = useState(-1);
  const [caretOn, setCaretOn] = useState(true);

  const bodyRef = useRef(null);
  const inputRef = useRef(null);
  const cmds = useRef(makeCommands({ openTab: onOpenTab }));

  // Refresh openTab callback if it changes
  useEffect(() => {
    cmds.current = makeCommands({ openTab: onOpenTab });
  }, [onOpenTab]);

  // Intro sequence — StrictMode-safe: populate all lines synchronously,
  // rely on CSS animation-delay per line for the staggered reveal.
  useEffect(() => {
    const intro = [
      promptLine("npx introduce-developer --force"),
      line("Loading core modules...", "#5c6370"),
      raw(
        <span>
          <span className="text-[#c678dd]">Academic Track</span>
          <span className="text-[#5c6370]">: </span>
          <span className="text-[#abb2bf]">Mathematics &amp; Computing (RGIPT)</span>
        </span>
      ),
      raw(
        <span>
          <span className="text-[#c678dd]">Core Focus</span>
          <span className="text-[#5c6370]">: </span>
          <span className="text-[#abb2bf]">Secure Data Platforms &amp; Applied AI</span>
        </span>
      ),
      raw(
        <span>
          <span className="text-[#98c379]">[SYSTEM]</span>
          <span className="text-[#5c6370]">: </span>
          <span className="text-[#abb2bf]">Terminal active. Type </span>
          <span className="text-[#e5c07b]">&apos;help&apos;</span>
          <span className="text-[#abb2bf]"> to explore Sanskriti&apos;s execution history.</span>
        </span>
      ),
    ];

    // Idempotent: setting the same array under StrictMode's double-invoke
    // yields identical state, so no visual duplication.
    setBuffer((prev) => {
      // Never overwrite user's own command history (buffer.length > 5)
      if (prev.length > intro.length) return prev;
      return intro.map((it, i) => ({ ...it, __introIdx: i }));
    });
    setReady(true);
  }, []);

  // Caret blink
  useEffect(() => {
    const t = setInterval(() => setCaretOn((v) => !v), 500);
    return () => clearInterval(t);
  }, []);

  // Autoscroll
  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [buffer, ready]);

  // Focus input on click anywhere in terminal
  const focusInput = useCallback(() => {
    if (ready && inputRef.current) inputRef.current.focus();
  }, [ready]);

  // Auto-focus once ready
  useEffect(() => {
    if (ready && !collapsed) inputRef.current?.focus();
  }, [ready, collapsed]);

  const runCommand = (rawCmd) => {
    const cmd = rawCmd.trim();
    // echo the prompt
    setBuffer((b) => [...b, promptLine(cmd || "")]);
    if (!cmd) return;

    setHistory((h) => [...h, cmd]);
    setHistIdx(-1);

    const [head] = cmd.split(/\s+/);
    const table = cmds.current;
    if (head in table) {
      const out = table[head]();
      if (out === "CLEAR") {
        setBuffer([]);
        return;
      }
      setBuffer((b) => [...b, ...out]);
    } else {
      setBuffer((b) => [
        ...b,
        raw(
          <span>
            <span className="text-[#e06c75]">command not found</span>
            <span className="text-[#5c6370]">: </span>
            <span className="text-[#abb2bf]">{head}</span>
            <span className="text-[#5c6370]"> — try </span>
            <span className="text-[#e5c07b]">help</span>
          </span>
        ),
      ]);
    }
  };

  const onKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      runCommand(input);
      setInput("");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length === 0) return;
      const nextIdx = histIdx < 0 ? history.length - 1 : Math.max(0, histIdx - 1);
      setHistIdx(nextIdx);
      setInput(history[nextIdx]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (histIdx < 0) return;
      const nextIdx = histIdx + 1;
      if (nextIdx >= history.length) {
        setHistIdx(-1);
        setInput("");
      } else {
        setHistIdx(nextIdx);
        setInput(history[nextIdx]);
      }
    } else if (e.key === "l" && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      setBuffer([]);
    }
  };

  const heights = {
    normal: "min(260px, 42vh)",
    large: "min(460px, 60vh)",
    max: "70vh",
  };
  const containerHeight = collapsed ? 32 : heights[size] || 260;

  return (
    <div
      className="border-t border-[#181a1f] bg-[#1e2127] flex flex-col"
      style={{ height: containerHeight }}
      data-testid="ide-terminal"
      onClick={focusInput}
    >
      {/* Terminal tabs bar */}
      <div className="flex items-center justify-between px-3 h-8 border-b border-[#3e4451]/40 bg-[#21252b] shrink-0">
        <div className="flex items-center gap-4 text-[11px] font-mono">
          <span className="text-[#5c6370] cursor-default">PROBLEMS <span className="text-[#5c6370]">0</span></span>
          <span className="text-[#5c6370] cursor-default">OUTPUT</span>
          <span className="text-[#5c6370] cursor-default">DEBUG CONSOLE</span>
          <span className="text-[#abb2bf] border-b-2 border-[#61afef] pb-1">TERMINAL</span>
          <span className="text-[#5c6370] pl-2 border-l border-[#3e4451]/60">zsh · sanskriti@rgipt</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onCycleSize && onCycleSize();
            }}
            data-testid="terminal-size-btn"
            title="Cycle terminal size"
            className="text-[#5c6370] hover:text-[#abb2bf] font-mono text-[11px] px-2 py-0.5 rounded hover:bg-white/5 transition-colors"
          >
            {size === "normal" ? "◱ resize" : size === "large" ? "◰ resize" : "◲ resize"}
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggle();
            }}
            data-testid="terminal-toggle-btn"
            className="text-[#5c6370] hover:text-[#abb2bf] font-mono text-[11px] px-2 py-0.5 rounded hover:bg-white/5 transition-colors"
          >
            {collapsed ? "▲ expand" : "▼ collapse"}
          </button>
        </div>
      </div>

      {!collapsed && (
        <div
          ref={bodyRef}
          className="flex-1 overflow-auto px-4 py-2.5 font-mono text-[12.5px] leading-6 min-h-0"
        >
          {buffer.map((l, i) => (
            <BufferLine key={i} line={l} />
          ))}

          {/* Live input prompt */}
          {ready && (
            <div className="flex items-baseline gap-2 pt-0.5">
              <span className="text-[#c678dd]">sanskriti@rgipt</span>
              <span className="text-[#5c6370]">:</span>
              <span className="text-[#61afef]">~/portfolio</span>
              <span className="text-[#98c379] font-semibold">❯</span>
              <div className="relative flex-1 flex items-center">
                <span className="text-[#abb2bf]">{input}</span>
                <span
                  className="inline-block w-[7px] h-[15px] bg-[#528bff] ml-[1px]"
                  style={{ opacity: caretOn ? 1 : 0 }}
                />
                <input
                  ref={inputRef}
                  data-testid="terminal-input"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={onKeyDown}
                  autoFocus
                  spellCheck={false}
                  className="absolute inset-0 opacity-0 caret-transparent outline-none w-full bg-transparent"
                  aria-label="terminal input"
                />
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function BufferLine({ line: l }) {
  const delay = typeof l.__introIdx === "number" ? `${l.__introIdx * 180}ms` : "0ms";
  const style = typeof l.__introIdx === "number"
    ? { animation: "termFadeIn 260ms ease-out both", animationDelay: delay }
    : undefined;

  if (l.kind === "prompt") {
    return (
      <div className="flex items-baseline gap-2" style={style}>
        <span className="text-[#c678dd]">sanskriti@rgipt</span>
        <span className="text-[#5c6370]">:</span>
        <span className="text-[#61afef]">~/portfolio</span>
        <span className="text-[#98c379] font-semibold">❯</span>
        <span className="text-[#abb2bf]">{l.cmd}</span>
      </div>
    );
  }
  if (l.kind === "node") {
    return <div className="pl-6" style={style}>{l.node}</div>;
  }
  return (
    <div className="pl-6" style={{ ...style, color: l.color }}>
      {l.text}
    </div>
  );
}
