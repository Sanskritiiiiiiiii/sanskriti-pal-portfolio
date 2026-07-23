import React, { useEffect, useMemo, useRef, useState } from "react";
import { FILES, PROFILE, RESUME_URL } from "./lib/portfolioConfig";
import { FileIcon, FolderIcon, ChevronIcon } from "./components/ide/Icons";
import Terminal from "./components/ide/Terminal";
import ReadmeTab from "./components/ide/tabs/ReadmeTab";
import SafePasteTab from "./components/ide/tabs/SafePasteTab";
import SecurityIDPSTab from "./components/ide/tabs/SecurityIDPSTab";
import MMISPortalTab from "./components/ide/tabs/MMISPortalTab";
import TechStackTab from "./components/ide/tabs/TechStackTab";
import AchievementsTab from "./components/ide/tabs/AchievementsTab";
import PackageJsonTab from "./components/ide/tabs/PackageJsonTab";
import LicenseTab from "./components/ide/tabs/LicenseTab";
import ResumeTab from "./components/ide/tabs/ResumeTab";
import "./App.css";

const TAB_COMPONENTS = {
  resume: ResumeTab,
  readme: ReadmeTab,
  safepaste: SafePasteTab,
  security: SecurityIDPSTab,
  mmis: MMISPortalTab,
  stack: TechStackTab,
  achievements: AchievementsTab,
  package: PackageJsonTab,
  license: LicenseTab,
};

const ACTIVITY_ITEMS = [
  { id: "explorer", label: "Explorer",       icon: "M3 6h18M3 12h18M3 18h18" },
  { id: "search",   label: "Search",         icon: "M11 4a7 7 0 1 1 0 14 7 7 0 0 1 0-14zM21 21l-4.35-4.35" },
  { id: "git",      label: "Source Control", icon: "M6 3v12M6 15a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM18 3a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM18 9v3a3 3 0 0 1-3 3H9" },
  { id: "debug",    label: "Run & Debug",    icon: "M12 4v6m0 4v6M4 12h6m4 0h6" },
  { id: "ext",      label: "Extensions",     icon: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM17 14v6M14 17h6" },
];

function ActivityBar({ active, onSelect, onOpenSettings }) {
  return (
    <div className="w-12 shrink-0 bg-[#21252b] border-r border-[#181a1f] flex flex-col items-center py-3 gap-1">
      {ACTIVITY_ITEMS.map((it) => (
        <button
          key={it.id}
          onClick={() => onSelect(it.id)}
          data-testid={`activity-${it.id}`}
          title={it.label}
          className={`w-10 h-10 flex items-center justify-center rounded transition-colors relative ${
            active === it.id
              ? "text-white"
              : "text-[#6e7583] hover:text-[#abb2bf]"
          }`}
        >
          {active === it.id && (
            <span className="absolute left-0 top-1 bottom-1 w-[2px] bg-[#61afef] rounded-r" />
          )}
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
            <path d={it.icon} />
          </svg>
        </button>
      ))}
      <div className="flex-1" />
      <button
        onClick={onOpenSettings}
        title="Settings"
        data-testid="activity-settings"
        className={`w-10 h-10 flex items-center justify-center transition-colors relative ${
          active === "settings" ? "text-white" : "text-[#6e7583] hover:text-[#abb2bf]"
        }`}
      >
        {active === "settings" && (
          <span className="absolute left-0 top-1 bottom-1 w-[2px] bg-[#61afef] rounded-r" />
        )}
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" />
        </svg>
      </button>
    </div>
  );
}

// ---------- Panels ----------
function PanelHeader({ label, right }) {
  return (
    <div className="px-4 py-3 border-b border-[#181a1f] flex items-center justify-between shrink-0">
      <span className="font-mono text-[10.5px] tracking-[0.2em] text-[#5c6370] uppercase">
        {label}
      </span>
      {right ?? <span className="font-mono text-[10px] text-[#5c6370]">⋯</span>}
    </div>
  );
}

function ExplorerPanel({ activeId, onOpen, openTabs, filter = "" }) {
  const [rootOpen, setRootOpen] = useState(true);
  const [srcOpen, setSrcOpen] = useState(true);
  const [projectsOpen, setProjectsOpen] = useState(true);

  // Ordered tree definition — matches the requested hierarchy exactly.
  const PROJECT_IDS = ["safepaste", "security", "mmis"];
  const SRC_TOP_IDS = ["readme", "resume"]; // above projects/
  const SRC_BOTTOM_IDS = ["achievements", "stack", "package", "license"]; // below projects/

  const q = filter.trim().toLowerCase();
  const matches = (id) => {
    if (!q) return true;
    const f = FILES.find((x) => x.id === id);
    return f && f.name.toLowerCase().includes(q);
  };

  const visibleProjects = PROJECT_IDS.filter(matches);
  const visibleTop = SRC_TOP_IDS.filter(matches);
  const visibleBottom = SRC_BOTTOM_IDS.filter(matches);
  const anyVisible =
    visibleTop.length + visibleProjects.length + visibleBottom.length > 0;

  const renderFileRow = (id, indentPx = 12) => {
    const f = FILES.find((x) => x.id === id);
    if (!f) return null;
    const isActive = activeId === id;
    const isOpenTab = openTabs.includes(id);
    return (
      <div
        key={id}
        role="button"
        onClick={() => onOpen(id)}
        data-testid={`explorer-file-${id}`}
        className={`file-row flex items-center gap-2 pr-2 py-1 cursor-pointer rounded ${
          isActive ? "file-row-active" : ""
        }`}
        style={{ paddingLeft: indentPx }}
      >
        <FileIcon kind={f.icon} />
        <span
          className={`truncate ${
            isActive ? "text-white" : isOpenTab ? "text-[#dcdfe4]" : "text-[#abb2bf]"
          }`}
        >
          {highlight(f.name, filter)}
        </span>
      </div>
    );
  };

  return (
    <div className="py-2 overflow-y-auto text-[13px] flex-1">
      {/* 📁 portfolio */}
      <div
        className="file-row flex items-center gap-1.5 px-2 py-0.5 cursor-pointer"
        onClick={() => setRootOpen((v) => !v)}
        data-testid="folder-portfolio"
      >
        <ChevronIcon open={rootOpen} />
        <FolderIcon open={rootOpen} />
        <span className="text-[#abb2bf] font-medium">portfolio</span>
      </div>

      {rootOpen && (
        <div className="pl-3">
          {/* 📁 src */}
          <div
            className="file-row flex items-center gap-1.5 px-2 py-0.5 cursor-pointer"
            onClick={() => setSrcOpen((v) => !v)}
            data-testid="folder-src"
          >
            <ChevronIcon open={srcOpen} />
            <FolderIcon open={srcOpen} />
            <span className="text-[#abb2bf]">src</span>
          </div>

          {srcOpen && (
            <div className="pl-4">
              {/* No-match hint */}
              {q && !anyVisible && (
                <div className="pl-3 pr-2 py-2 font-mono text-[11.5px] text-[#5c6370]">
                  no files match &quot;{filter}&quot;
                </div>
              )}

              {/* Top files (Resume.md) */}
              {visibleTop.map((id) => renderFileRow(id, 12))}

              {/* 📁 projects */}
              {visibleProjects.length > 0 && (
                <>
                  <div
                    className="file-row flex items-center gap-1.5 py-0.5 cursor-pointer rounded"
                    style={{ paddingLeft: 4, paddingRight: 8 }}
                    onClick={() => setProjectsOpen((v) => !v)}
                    data-testid="folder-projects"
                  >
                    <ChevronIcon open={projectsOpen} />
                    <FolderIcon open={projectsOpen} />
                    <span className="text-[#abb2bf]">projects</span>
                    <span className="ml-auto font-mono text-[10px] text-[#5c6370]">
                      {visibleProjects.length}
                    </span>
                  </div>
                  {projectsOpen &&
                    visibleProjects.map((id) => renderFileRow(id, 28))}
                </>
              )}

              {/* Bottom files (achievements, tech_stack, package, license) */}
              {visibleBottom.map((id) => renderFileRow(id, 12))}
            </div>
          )}

          {/* Static .github folder — visual only */}
          <div className="mt-2">
            <div className="file-row flex items-center gap-1.5 px-2 py-0.5 opacity-60 cursor-default">
              <ChevronIcon open={false} />
              <FolderIcon open={false} />
              <span className="text-[#abb2bf]">.github</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function highlight(text, q) {
  if (!q) return text;
  const idx = text.toLowerCase().indexOf(q.toLowerCase());
  if (idx < 0) return text;
  return (
    <>
      {text.slice(0, idx)}
      <span className="bg-[#e5c07b]/25 text-[#e5c07b] rounded-sm">{text.slice(idx, idx + q.length)}</span>
      {text.slice(idx + q.length)}
    </>
  );
}

function SearchPanel({ filter, setFilter, activeId, onOpen, openTabs }) {
  return (
    <>
      <PanelHeader label="Search" />
      <div className="px-3 pt-3 pb-2">
        <div className="relative">
          <input
            data-testid="search-input"
            autoFocus
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            placeholder="Search files…"
            className="w-full bg-[#1e2127] border border-[#3e4451]/70 rounded px-2.5 py-1.5 font-mono text-[12.5px] text-[#abb2bf] placeholder:text-[#5c6370] focus:outline-none focus:border-[#61afef]"
          />
          {filter && (
            <button
              onClick={() => setFilter("")}
              data-testid="search-clear"
              className="absolute right-1.5 top-1/2 -translate-y-1/2 text-[#5c6370] hover:text-[#abb2bf] w-5 h-5 flex items-center justify-center"
            >
              ×
            </button>
          )}
        </div>
        <div className="mt-2 font-mono text-[10.5px] text-[#5c6370]">
          {filter ? `results in workspace` : `type to filter — regex supported`}
        </div>
      </div>
      <div className="px-2 border-t border-[#181a1f] pt-2">
        <ExplorerPanel activeId={activeId} onOpen={onOpen} openTabs={openTabs} filter={filter} />
      </div>
    </>
  );
}

function GitPanel({ onOpen }) {
  const changes = [
    { file: "SafePaste_Sandbox.tsx", state: "M", color: "#e5c07b", id: "safepaste" },
    { file: "MMIS_Portal.tsx",       state: "M", color: "#e5c07b", id: "mmis" },
    { file: "Tech_Stack.json",       state: "A", color: "#98c379", id: "stack" },
    { file: "README.md",             state: "M", color: "#e5c07b", id: "readme" },
  ];
  return (
    <>
      <PanelHeader label="Source Control" right={<span className="font-mono text-[10px] text-[#5c6370]">git · main</span>} />
      <div className="px-3 py-3">
        <div className="rounded bg-[#1e2127] border border-[#3e4451]/50 px-3 py-2 mb-3">
          <div className="font-mono text-[10.5px] text-[#5c6370] uppercase tracking-widest mb-1">Message</div>
          <div className="font-mono text-[12.5px] text-[#abb2bf]">
            feat(portfolio): finalize IDE frame — interactive terminal + wired panels
          </div>
        </div>
        <button
          data-testid="git-commit-btn"
          className="w-full text-[12px] font-medium bg-[#61afef] text-[#0e1116] hover:bg-[#8bc4f7] transition-colors rounded py-1.5"
        >
          ✓ Commit &amp; Push (main)
        </button>
      </div>
      <div className="border-t border-[#181a1f]">
        <div className="px-4 py-2 font-mono text-[10.5px] text-[#5c6370] uppercase tracking-widest">
          Changes · {changes.length}
        </div>
        <div className="pb-3">
          {changes.map((c) => (
            <div
              key={c.file}
              role="button"
              onClick={() => onOpen(c.id)}
              data-testid={`git-file-${c.id}`}
              className="file-row flex items-center justify-between px-3 py-1 cursor-pointer"
            >
              <div className="flex items-center gap-2 min-w-0">
                <FileIcon kind={c.file.split(".").pop()} />
                <span className="font-mono text-[12.5px] text-[#abb2bf] truncate">{c.file}</span>
              </div>
              <span
                className="font-mono text-[11px] w-4 text-center"
                style={{ color: c.color }}
                title={c.state === "M" ? "Modified" : c.state === "A" ? "Added" : "Deleted"}
              >
                {c.state}
              </span>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-[#181a1f] mt-auto p-3 font-mono text-[11px] text-[#5c6370]">
        <div>HEAD → main</div>
        <div>upstream: origin/main · in sync</div>
      </div>
    </>
  );
}

function DebugPanel() {
  return (
    <>
      <PanelHeader label="Run and Debug" />
      <div className="p-3 space-y-3">
        <select
          data-testid="debug-config"
          className="w-full bg-[#1e2127] border border-[#3e4451]/70 rounded px-2 py-1 font-mono text-[12px] text-[#abb2bf] focus:outline-none"
          defaultValue="Launch: portfolio · dev"
        >
          <option>Launch: portfolio · dev</option>
          <option>Launch: safepaste sandbox</option>
          <option>Attach: fabric-agent</option>
        </select>
        <button className="w-full flex items-center justify-center gap-2 bg-[#98c379]/15 border border-[#98c379]/40 text-[#98c379] py-1.5 rounded font-mono text-[12px] hover:bg-[#98c379]/25 transition-colors">
          ▶ Start Debugging
        </button>
      </div>
      <div className="border-t border-[#181a1f]">
        <div className="px-4 py-2 font-mono text-[10.5px] text-[#5c6370] uppercase tracking-widest">
          Breakpoints
        </div>
        <ul className="px-3 pb-3 space-y-1.5 font-mono text-[11.5px] text-[#abb2bf]">
          <li className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#e06c75]" /> App.js:172
          </li>
          <li className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#e06c75]" /> SafePasteTab.jsx:44
          </li>
          <li className="flex items-center gap-2 opacity-60">
            <span className="w-2 h-2 rounded-full border border-[#e06c75]" /> SecurityIDPSTab.jsx:71
          </li>
        </ul>
      </div>
      <div className="border-t border-[#181a1f] px-3 py-2 font-mono text-[10.5px] text-[#5c6370] uppercase tracking-widest">
        Watch
      </div>
      <ul className="px-3 pb-3 font-mono text-[11.5px]">
        <li className="flex items-baseline gap-2">
          <span className="text-[#e06c75]">activeTab</span>
          <span className="text-[#5c6370]">:</span>
          <span className="text-[#98c379]">&quot;readme&quot;</span>
        </li>
        <li className="flex items-baseline gap-2">
          <span className="text-[#e06c75]">openTabs.length</span>
          <span className="text-[#5c6370]">:</span>
          <span className="text-[#d19a66]">1</span>
        </li>
      </ul>
    </>
  );
}

function ExtPanel() {
  const exts = [
    { name: "One Dark Pro", author: "binaryify", installed: true, color: "#e06c75" },
    { name: "GitLens", author: "eamodio", installed: true, color: "#e5c07b" },
    { name: "Python", author: "microsoft", installed: true, color: "#61afef" },
    { name: "Prettier", author: "prettier", installed: true, color: "#c678dd" },
    { name: "Rainbow CSV", author: "mechatroner", installed: false, color: "#98c379" },
  ];
  return (
    <>
      <PanelHeader label="Extensions" />
      <div className="p-3">
        <input
          placeholder="Search extensions…"
          className="w-full bg-[#1e2127] border border-[#3e4451]/70 rounded px-2.5 py-1.5 font-mono text-[12px] text-[#abb2bf] placeholder:text-[#5c6370] focus:outline-none focus:border-[#61afef]"
          readOnly
        />
      </div>
      <div className="px-2 pb-3 space-y-1.5 overflow-y-auto">
        {exts.map((e) => (
          <div
            key={e.name}
            className="rounded border border-[#3e4451]/40 bg-[#21252b] px-3 py-2 hover:bg-[#2c313a] transition-colors"
          >
            <div className="flex items-center justify-between">
              <div className="min-w-0">
                <div className="font-medium text-[#dcdfe4] truncate">{e.name}</div>
                <div className="font-mono text-[10.5px] text-[#5c6370]">{e.author}</div>
              </div>
              <span
                className="font-mono text-[10px] px-1.5 py-0.5 rounded"
                style={{
                  color: e.installed ? "#98c379" : e.color,
                  border: `1px solid ${e.installed ? "#98c37955" : `${e.color}55`}`,
                  background: e.installed ? "rgba(152,195,121,0.08)" : `${e.color}12`,
                }}
              >
                {e.installed ? "installed" : "install"}
              </span>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

function SettingsPanel() {
  const rows = [
    { k: "editor.fontFamily", v: '"JetBrains Mono"' },
    { k: "editor.fontLigatures", v: "true" },
    { k: "workbench.colorTheme", v: '"One Dark Pro"' },
    { k: "editor.formatOnSave", v: "true" },
    { k: "terminal.integrated.shell", v: '"zsh"' },
    { k: "explorer.compactFolders", v: "false" },
  ];
  return (
    <>
      <PanelHeader label="Settings" />
      <div className="p-3">
        <div className="rounded bg-[#1e2127] border border-[#3e4451]/50 divide-y divide-[#3e4451]/40 font-mono text-[12px]">
          {rows.map((r) => (
            <div key={r.k} className="flex items-baseline justify-between px-3 py-2">
              <span className="text-[#e06c75]">{r.k}</span>
              <span className="text-[#98c379]">{r.v}</span>
            </div>
          ))}
        </div>
        <div className="mt-4 font-mono text-[10.5px] uppercase tracking-widest text-[#5c6370]">
          User · Workspace
        </div>
        <div className="mt-2 flex gap-2">
          <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-[#61afef]/15 text-[#61afef] border border-[#61afef]/40">
            {PROFILE.githubHandle}
          </span>
          <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-[#98c379]/15 text-[#98c379] border border-[#98c379]/40">
            portfolio
          </span>
        </div>
      </div>
    </>
  );
}

function OutlineFooter() {
  return (
    <div className="mt-auto p-3 border-t border-[#181a1f] shrink-0">
      <div className="font-mono text-[10.5px] tracking-widest uppercase text-[#5c6370] mb-1">
        outline
      </div>
      <div className="font-mono text-[11.5px] text-[#abb2bf] leading-5">
        <div>▸ <span className="text-[#61afef]">Class</span> {PROFILE.name}</div>
        <div className="pl-3 text-[#5c6370]">◆ ships()</div>
        <div className="pl-3 text-[#5c6370]">◆ secures()</div>
        <div className="pl-3 text-[#5c6370]">◆ forecasts()</div>
      </div>
    </div>
  );
}

function Sidebar({ activeId, activityId, onOpen, openTabs, filter, setFilter, mobileOpen }) {
  const showOutline = activityId === "explorer";
  return (
    <div
      className={`fixed left-12 top-8 bottom-6 z-40 w-[82vw] max-w-[280px] transition-transform duration-200 ease-out ${
        mobileOpen ? "translate-x-0 pointer-events-auto" : "-translate-x-full pointer-events-none"
      } sm:static sm:top-auto sm:bottom-auto sm:z-auto sm:w-64 sm:max-w-none sm:translate-x-0 sm:pointer-events-auto sm:transition-none sm:shrink-0 border-r border-[#181a1f] bg-[#21252b] flex flex-col min-h-0`}
      data-testid={`sidebar-${activityId}`}
    >
      {activityId === "explorer" && (
        <>
          <PanelHeader label="Explorer" />
          <ExplorerPanel activeId={activeId} onOpen={onOpen} openTabs={openTabs} />
        </>
      )}
      {activityId === "search" && (
        <SearchPanel
          filter={filter}
          setFilter={setFilter}
          activeId={activeId}
          onOpen={onOpen}
          openTabs={openTabs}
        />
      )}
      {activityId === "git" && <GitPanel onOpen={onOpen} />}
      {activityId === "debug" && <DebugPanel />}
      {activityId === "ext" && <ExtPanel />}
      {activityId === "settings" && <SettingsPanel />}

      {showOutline && <OutlineFooter />}
    </div>
  );
}

// ---------- Tabs / Breadcrumb ----------
function EditorTabs({ tabs, active, onSelect, onClose }) {
  return (
    <div className="flex items-stretch bg-[#21252b] border-b border-[#181a1f] overflow-x-auto">
      {tabs.map((id) => {
        const f = FILES.find((x) => x.id === id);
        if (!f) return null;
        const isActive = active === id;
        return (
          <div
            key={id}
            className={`group flex items-center gap-2 pl-3 pr-2 py-2 border-r border-[#181a1f] cursor-pointer select-none transition-colors ${
              isActive ? "bg-[#282c34] tab-active" : "bg-[#21252b] hover:bg-[#2a2f38]"
            }`}
            onClick={() => onSelect(id)}
            data-testid={`tab-${id}`}
          >
            <FileIcon kind={f.icon} />
            <span
              className={`font-mono text-[12.5px] ${
                isActive ? "text-white" : "text-[#abb2bf]"
              }`}
            >
              {f.name}
            </span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onClose(id);
              }}
              data-testid={`tab-close-${id}`}
              className={`ml-1 w-4 h-4 rounded flex items-center justify-center text-[12px] leading-none hover:bg-white/10 ${
                isActive ? "text-[#abb2bf]" : "text-transparent group-hover:text-[#abb2bf]"
              }`}
            >
              ×
            </button>
          </div>
        );
      })}
      <div className="flex-1 bg-[#21252b]" />
    </div>
  );
}

function BreadcrumbBar({ activeId }) {
  const f = FILES.find((x) => x.id === activeId);
  if (!f) return null;
  const inProjects = ["safepaste", "security", "mmis"].includes(activeId);
  return (
    <div className="px-4 py-1.5 border-b border-[#181a1f] bg-[#282c34] flex items-center gap-2 font-mono text-[11.5px] text-[#5c6370]">
      <span>portfolio</span>
      <span>›</span>
      <span>src</span>
      {inProjects && (
        <>
          <span>›</span>
          <span>projects</span>
        </>
      )}
      <span>›</span>
      <FileIcon kind={f.icon} />
      <span className="text-[#abb2bf]">{f.name}</span>
    </div>
  );
}

function StatusBar({ minimized, onOpenAchievements }) {
  return (
    <div
      className="h-6 shrink-0 bg-[#21252b] border-t border-[#181a1f] flex items-center justify-between px-3 font-mono text-[11px] text-[#abb2bf]"
      data-testid="status-bar"
    >
      <div className="flex items-center gap-4 min-w-0">
        <button
          onClick={onOpenAchievements}
          data-testid="status-cert-btn"
          className="flex items-center gap-1.5 truncate hover:bg-white/5 px-2 py-0.5 -mx-2 rounded transition-colors group"
          title="Open achievements.json"
        >
          <span className="text-[#e5c07b] shrink-0 group-hover:animate-pulse">⚡</span>
          <span className="text-[#98c379] shrink-0">Certification Stack:</span>
          <span className="truncate text-[#abb2bf] group-hover:text-white transition-colors">
            Generative AI Engineering with LLMs • 3/7 Completed
          </span>
        </button>
        {minimized && <span className="text-[#e5c07b] shrink-0">· window minimized</span>}
      </div>
      <div className="flex items-center gap-2 sm:gap-4 shrink-0 overflow-x-auto no-scrollbar">
        <a
          href={PROFILE.github}
          target="_blank"
          rel="noreferrer"
          data-testid="status-github-link"
          className="hover:text-white transition-colors flex items-center gap-1"
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.7.5.6 5.6.6 12A11.4 11.4 0 0 0 8.4 22.9c.6.1.8-.2.8-.6v-2c-3.2.7-3.9-1.6-3.9-1.6-.5-1.4-1.2-1.7-1.2-1.7-1-.7.1-.7.1-.7 1.1 0 1.7 1.2 1.7 1.2 1 1.8 2.7 1.3 3.3 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.4-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.7.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.3c0 .4.2.7.8.6A11.4 11.4 0 0 0 23.4 12C23.4 5.6 18.3.5 12 .5z"/></svg>
          GitHub
        </a>
        <a
          href={PROFILE.linkedin}
          target="_blank"
          rel="noreferrer"
          data-testid="status-linkedin-link"
          className="hover:text-white transition-colors flex items-center gap-1"
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M20.5 20.5h-3.5v-5.5c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.6H9.5V9h3.4v1.6h.1a3.7 3.7 0 0 1 3.3-1.8c3.6 0 4.3 2.3 4.3 5.4v6.3zM5.5 7.4A2 2 0 1 1 5.5 3.4a2 2 0 0 1 0 4zm1.8 13.1H3.7V9h3.6v11.5z"/></svg>
          LinkedIn
        </a>
        <a
          href={PROFILE.gfg}
          target="_blank"
          rel="noreferrer"
          data-testid="status-gfg-link"
          className="hover:text-white transition-colors"
        >
          GfG
        </a>
        <a
          href={`mailto:${PROFILE.email}`}
          data-testid="status-email-link"
          className="hover:text-white transition-colors"
        >
          Email
        </a>
        <span className="hidden sm:inline text-[#5c6370]">UTF-8</span>
        <span className="hidden sm:inline text-[#5c6370]">Ln 1, Col 1</span>
      </div>
    </div>
  );
}

function TopMenuBar({ onClose, onCycleTerminal, terminalSize, onMenuAction }) {
  const [openMenu, setOpenMenu] = useState(null);
  const containerRef = useRef(null);

  useEffect(() => {
    if (!openMenu) return;
    const close = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpenMenu(null);
      }
    };
    const esc = (e) => {
      if (e.key === "Escape") setOpenMenu(null);
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", esc);
    };
  }, [openMenu]);

  const MENUS = {
    File: [
      {
        label: "Download Resume / View CV",
        shortcut: "↗",
        href: RESUME_URL,
        strong: true,
        testid: "menu-file-resume",
      },
      { kind: "sep" },
      { label: "Open README.md",       action: () => onMenuAction("open:readme"),       shortcut: "⌘1" },
      { label: "Open achievements.json", action: () => onMenuAction("open:achievements"), shortcut: "⌘2" },
      { label: "Open package.json",    action: () => onMenuAction("open:package"),      shortcut: "⌘3" },
      { kind: "sep" },
      { label: "Close Tab", action: () => onMenuAction("close-tab"), shortcut: "⌘W" },
      { label: "Exit / Minimize", action: () => { onClose(); }, shortcut: "⌘Q" },
    ],
    Edit: [
      { label: "Undo", shortcut: "⌘Z", disabled: true },
      { label: "Redo", shortcut: "⇧⌘Z", disabled: true },
      { kind: "sep" },
      { label: "Cut",  shortcut: "⌘X", disabled: true },
      { label: "Copy", shortcut: "⌘C", disabled: true },
      { label: "Paste", shortcut: "⌘V", disabled: true },
    ],
    Selection: [
      { label: "Select All", shortcut: "⌘A", disabled: true },
      { label: "Expand Selection", shortcut: "⌃⇧→", disabled: true },
      { label: "Shrink Selection", shortcut: "⌃⇧←", disabled: true },
    ],
    View: [
      { label: "Toggle Terminal", action: () => onMenuAction("toggle-terminal"), shortcut: "⌃`" },
      { label: "Grow Terminal",   action: () => onCycleTerminal("grow"),         shortcut: "⌘↑" },
      { label: "Shrink Terminal", action: () => onCycleTerminal("shrink"),       shortcut: "⌘↓" },
      { kind: "sep" },
      { label: "Explorer", action: () => onMenuAction("activity:explorer") },
      { label: "Search",   action: () => onMenuAction("activity:search") },
      { label: "Source Control", action: () => onMenuAction("activity:git") },
    ],
    Go: [
      { label: "Go to Resume.md",       action: () => onMenuAction("open:resume") },
      { label: "Go to README.md",       action: () => onMenuAction("open:readme") },
      { label: "Go to SafePaste_Sandbox.tsx", action: () => onMenuAction("open:safepaste") },
      { label: "Go to Security_IDPS.py",     action: () => onMenuAction("open:security") },
      { label: "Go to MMIS_Portal.tsx",      action: () => onMenuAction("open:mmis") },
      { label: "Go to Tech_Stack.json",      action: () => onMenuAction("open:stack") },
      { label: "Go to achievements.json",    action: () => onMenuAction("open:achievements") },
    ],
    Run: [
      { label: "Start Debugging",       shortcut: "F5",  disabled: true },
      { label: "Run Without Debugging", shortcut: "⌃F5", disabled: true },
      { kind: "sep" },
      { label: "Open Debug Panel", action: () => onMenuAction("activity:debug") },
    ],
    Terminal: [
      { label: "Toggle Terminal", action: () => onMenuAction("toggle-terminal"), shortcut: "⌃`" },
      { label: "Grow Terminal",   action: () => onCycleTerminal("grow") },
      { label: "Shrink Terminal", action: () => onCycleTerminal("shrink") },
      { kind: "sep" },
      { label: "Clear (type 'clear' + ↵)", disabled: true },
    ],
    Help: [
      { label: "GitHub",   href: PROFILE.github,   shortcut: "↗", testid: "menu-help-github" },
      { label: "LinkedIn", href: PROFILE.linkedin, shortcut: "↗", testid: "menu-help-linkedin" },
      { label: "GeeksforGeeks", href: PROFILE.gfg, shortcut: "↗", testid: "menu-help-gfg" },
      { kind: "sep" },
      { label: `About ${PROFILE.name}`, action: () => onMenuAction("open:readme") },
    ],
  };

  const items = Object.keys(MENUS);

  return (
    <div
      ref={containerRef}
      className="h-auto sm:h-8 shrink-0 bg-[#21252b] border-b border-[#181a1f] flex flex-wrap sm:flex-nowrap items-center px-3 py-1 sm:py-0 gap-1 select-none relative z-50"
    >
      <div className="flex items-center gap-1.5 mr-4 shrink-0">
        <button
          data-testid="window-close"
          title="Minimize to status bar"
          onClick={onClose}
          className="w-3 h-3 rounded-full bg-[#e06c75] hover:bg-[#ef8a91] transition-colors flex items-center justify-center group"
        >
          <span className="text-[8px] text-[#0e1116] opacity-0 group-hover:opacity-100">×</span>
        </button>
        <button
          data-testid="window-yellow"
          title="Shrink terminal"
          onClick={() => onCycleTerminal("shrink")}
          className="w-3 h-3 rounded-full bg-[#e5c07b] hover:bg-[#f0d093] transition-colors"
          aria-label="shrink terminal"
        />
        <button
          data-testid="window-green"
          title="Grow terminal"
          onClick={() => onCycleTerminal("grow")}
          className="w-3 h-3 rounded-full bg-[#98c379] hover:bg-[#b1d492] transition-colors"
          aria-label="grow terminal"
        />
      </div>

      {items.map((label) => {
        const active = openMenu === label;
        return (
          <div key={label} className="relative shrink-0">
            <button
              data-testid={`menu-${label.toLowerCase()}`}
              onClick={() => setOpenMenu((prev) => (prev === label ? null : label))}
              onMouseEnter={() => openMenu && setOpenMenu(label)}
              className={`text-[12px] px-2 py-0.5 rounded transition-colors ${
                active ? "bg-white/10 text-white" : "text-[#abb2bf] hover:bg-white/5"
              }`}
            >
              {label}
            </button>
            {active && (
              <MenuDropdown
                items={MENUS[label]}
                onDone={() => setOpenMenu(null)}
                menuName={label}
              />
            )}
          </div>
        );
      })}

      <div className="flex-1" />
      <div className="hidden sm:flex font-mono text-[11px] text-[#5c6370] items-center gap-2">
        <span>term: <span className="text-[#61afef]">{terminalSize}</span></span>
        <span>·</span>
        <span>portfolio — <span className="text-[#abb2bf]">{PROFILE.name}</span></span>
      </div>
    </div>
  );
}

function MenuDropdown({ items, onDone, menuName }) {
  return (
    <div
      data-testid={`menu-dropdown-${menuName.toLowerCase()}`}
      className="absolute top-full left-0 mt-1 min-w-[280px] rounded-md border border-[#3e4451]/80 bg-[#1e2127] shadow-2xl overflow-hidden z-50"
      style={{ animation: "termFadeIn 140ms ease-out both" }}
    >
      {items.map((it, i) => {
        if (it.kind === "sep") {
          return <div key={i} className="h-px bg-[#3e4451]/60 my-1" />;
        }
        const base =
          "flex items-center justify-between gap-6 px-3 py-1.5 text-[12.5px] transition-colors";
        const strong = it.strong ? "text-[#e5c07b] font-medium" : "text-[#abb2bf]";
        const state = it.disabled
          ? "opacity-40 cursor-not-allowed"
          : "hover:bg-[#61afef]/15 hover:text-white cursor-pointer";

        if (it.href) {
          return (
            <a
              key={i}
              href={it.href}
              target="_blank"
              rel="noreferrer"
              data-testid={it.testid}
              onClick={onDone}
              className={`${base} ${strong} ${state}`}
            >
              <span className="flex items-center gap-2">
                {it.strong && (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" y1="15" x2="12" y2="3" />
                  </svg>
                )}
                {it.label}
              </span>
              <span className="font-mono text-[10.5px] text-[#5c6370]">{it.shortcut}</span>
            </a>
          );
        }

        return (
          <button
            key={i}
            disabled={it.disabled}
            onClick={() => {
              if (it.action) it.action();
              onDone();
            }}
            className={`${base} ${strong} ${state} w-full text-left`}
          >
            <span>{it.label}</span>
            {it.shortcut && (
              <span className="font-mono text-[10.5px] text-[#5c6370]">{it.shortcut}</span>
            )}
          </button>
        );
      })}
    </div>
  );
}

// ---------- Root App ----------
function App() {
  const [openTabs, setOpenTabs] = useState(["readme"]);
  const [activeId, setActiveId] = useState("readme");
  const [activityId, setActivityId] = useState("explorer");
  const [searchFilter, setSearchFilter] = useState("");
  const [terminalCollapsed, setTerminalCollapsed] = useState(false);
  const [terminalSize, setTerminalSize] = useState("normal"); // normal | large | max
  const [minimized, setMinimized] = useState(false);
  // Mobile-only: controls whether the Sidebar overlay is shown below the `sm`
  // breakpoint. Has no effect at `sm` and above, where Sidebar is always docked.
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  // Reuses the existing activity-bar click behavior (switching activityId) to
  // also drive the mobile overlay: tapping the already-active icon toggles it
  // closed, mirroring how VS Code's own sidebar-toggle works.
  const openActivity = (id) => {
    if (activityId === id) {
      setMobileSidebarOpen((v) => !v);
    } else {
      setActivityId(id);
      setMobileSidebarOpen(true);
    }
  };

  const openFile = (id) => {
    setOpenTabs((prev) => (prev.includes(id) ? prev : [...prev, id]));
    setActiveId(id);
    // On mobile, opening a file should dismiss the sidebar overlay so the
    // content is visible without an extra tap. No effect at `sm` and above.
    setMobileSidebarOpen(false);
    // Return to explorer for context
    if (activityId === "search") {
      // keep search focused — user is filtering
    }
  };

  const closeTab = (id) => {
    setOpenTabs((prev) => {
      const next = prev.filter((x) => x !== id);
      if (next.length === 0) {
        setActiveId("resume");
        return ["resume"];
      }
      if (activeId === id) setActiveId(next[next.length - 1]);
      return next;
    });
  };

  const cycleTerminalSize = (direction) => {
    const order = ["normal", "large", "max"];
    const idx = order.indexOf(terminalSize);
    if (terminalCollapsed) setTerminalCollapsed(false);
    if (direction === "grow") {
      setTerminalSize(order[Math.min(order.length - 1, idx + 1)]);
    } else {
      if (idx === 0) {
        setTerminalCollapsed(true);
      } else {
        setTerminalSize(order[Math.max(0, idx - 1)]);
      }
    }
  };

  const cycleTerminalSizeFromInside = () => {
    const order = ["normal", "large", "max"];
    const idx = order.indexOf(terminalSize);
    setTerminalSize(order[(idx + 1) % order.length]);
  };

  const handleMenuAction = (action) => {
    if (action.startsWith("open:")) {
      openFile(action.slice("open:".length));
      return;
    }
    if (action.startsWith("activity:")) {
      setActivityId(action.slice("activity:".length));
      return;
    }
    if (action === "toggle-terminal") {
      setTerminalCollapsed((v) => !v);
      return;
    }
    if (action === "close-tab") {
      closeTab(activeId);
      return;
    }
  };

  const ActiveTab = TAB_COMPONENTS[activeId] || ResumeTab;

  // Minimized mode: show just a restore banner over dimmed workspace
  if (minimized) {
    return (
      <div className="h-screen w-screen flex flex-col grain bg-[#181a1f] text-[#abb2bf]" data-testid="ide-minimized">
        <div className="flex-1 flex items-center justify-center">
          <div className="rounded-lg border border-[#3e4451]/70 bg-[#21252b] px-8 py-6 text-center shadow-2xl">
            <div className="font-mono text-[10.5px] text-[#5c6370] uppercase tracking-[0.2em]">
              window minimized
            </div>
            <div className="mt-2 text-white text-lg font-semibold">
              {PROFILE.name} · portfolio
            </div>
            <div className="mt-1 text-[13px] text-[#abb2bf]">
              The IDE frame is idle in the tray.
            </div>
            <button
              onClick={() => setMinimized(false)}
              data-testid="window-restore"
              className="mt-4 bg-[#61afef] text-[#0e1116] font-medium px-4 py-1.5 rounded hover:bg-[#8bc4f7] transition-colors"
            >
              ▲ Restore workspace
            </button>
          </div>
        </div>
        <StatusBar minimized onOpenAchievements={() => { setMinimized(false); openFile("achievements"); }} />
      </div>
    );
  }

  return (
    <div className="h-screen w-screen flex flex-col grain bg-[#282c34] text-[#abb2bf]" data-testid="ide-root">
      <TopMenuBar
        onClose={() => setMinimized(true)}
        onCycleTerminal={cycleTerminalSize}
        terminalSize={terminalCollapsed ? "hidden" : terminalSize}
        onMenuAction={handleMenuAction}
      />
      <div className="flex flex-1 overflow-hidden min-h-0">
        <ActivityBar
          active={activityId}
          onSelect={openActivity}
          onOpenSettings={() => openActivity("settings")}
        />
        {mobileSidebarOpen && (
          <div
            className="fixed left-12 top-8 bottom-6 right-0 z-30 bg-black/50 sm:hidden"
            onClick={() => setMobileSidebarOpen(false)}
            data-testid="sidebar-backdrop"
          />
        )}
        <Sidebar
          activeId={activeId}
          activityId={activityId}
          onOpen={openFile}
          openTabs={openTabs}
          filter={searchFilter}
          setFilter={setSearchFilter}
          mobileOpen={mobileSidebarOpen}
        />
        <div className="flex-1 flex flex-col min-w-0">
          <EditorTabs
            tabs={openTabs}
            active={activeId}
            onSelect={setActiveId}
            onClose={closeTab}
          />
          <BreadcrumbBar activeId={activeId} />
          <div className="flex-1 min-h-0 bg-[#282c34]" data-testid="editor-viewport">
            <ActiveTab />
          </div>
          <Terminal
            collapsed={terminalCollapsed}
            onToggle={() => setTerminalCollapsed((v) => !v)}
            onOpenTab={openFile}
            size={terminalSize}
            onCycleSize={cycleTerminalSizeFromInside}
          />
        </div>
      </div>
      <StatusBar onOpenAchievements={() => openFile("achievements")} />
    </div>
  );
}

export default App;
