import React from "react";
import { PanelBar } from "./SafePasteTab";

// Modern production dependency shape — displayed as a color-coded viewer.
const DEPS = {
  react: "^18.3.1",
  "react-dom": "^18.3.1",
  "react-router-dom": "^6.26.2",
  tailwindcss: "^3.4.13",
  "framer-motion": "^11.11.9",
  "lucide-react": "^0.451.0",
  clsx: "^2.1.1",
  "class-variance-authority": "^0.7.0",
  sonner: "^1.5.0",
  axios: "^1.7.7",
};

const DEV_DEPS = {
  "@types/react": "^18.3.11",
  postcss: "^8.4.47",
  autoprefixer: "^10.4.20",
  eslint: "^8.57.1",
};

const SCRIPTS = {
  start: "react-scripts start",
  build: "react-scripts build",
  test: "react-scripts test",
  lint: "eslint src --ext .js,.jsx",
};

// Simple color tokens
const K = ({ children }) => <span style={{ color: "#e06c75" }}>&quot;{children}&quot;</span>;
const S = ({ children }) => <span style={{ color: "#98c379" }}>&quot;{children}&quot;</span>;
const B = ({ children }) => <span style={{ color: "#d19a66" }}>{String(children)}</span>;
const P = ({ children }) => <span style={{ color: "#abb2bf" }}>{children}</span>;

export default function PackageJsonTab() {
  return (
    <div className="w-full h-full overflow-auto" data-testid="package-tab-content">
      <div className="px-6 md:px-10 py-8 max-w-[1200px] mx-auto">
        <div className="mb-4 flex items-baseline justify-between">
          <div>
            <div className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#5c6370]">
              manifest
            </div>
            <h1 className="mt-1 text-3xl md:text-4xl font-extrabold tracking-tight text-white">
              package.json
            </h1>
            <p className="mt-2 text-[14px] text-[#abb2bf] max-w-2xl">
              Production dependency manifest for this portfolio. Sanitized and
              deduplicated for reviewability.
            </p>
          </div>
        </div>

        <div className="rounded-md border border-[#3e4451]/70 bg-[#1e2127] overflow-hidden">
          <PanelBar
            label="package.json"
            right={
              <span className="font-mono text-[10.5px] text-[#5c6370]">
                yarn · node ≥18
              </span>
            }
          />
          <pre className="font-mono text-[13.5px] leading-7 py-3 px-5 overflow-x-auto text-[#abb2bf]">
{"{\n"}
{"  "}<K>name</K><P>: </P><S>sanskriti-portfolio</S><P>,</P>{"\n"}
{"  "}<K>version</K><P>: </P><S>1.4.0</S><P>,</P>{"\n"}
{"  "}<K>private</K><P>: </P><B>true</B><P>,</P>{"\n"}
{"  "}<K>description</K><P>: </P><S>Developer portfolio built with React and inspired by VS Code.</S><P>,</P>{"\n"}
{"  "}<K>scripts</K><P>: </P><P>{"{"}</P>{"\n"}
{Object.entries(SCRIPTS).map(([k, v], i, arr) => (
  <React.Fragment key={k}>
    {"    "}<K>{k}</K><P>: </P><S>{v}</S><P>{i < arr.length - 1 ? "," : ""}</P>{"\n"}
  </React.Fragment>
))}
{"  "}<P>{"}"}</P><P>,</P>{"\n"}
{"  "}<K>dependencies</K><P>: </P><P>{"{"}</P>{"\n"}
{Object.entries(DEPS).map(([k, v], i, arr) => (
  <React.Fragment key={k}>
    {"    "}<K>{k}</K><P>: </P><S>{v}</S><P>{i < arr.length - 1 ? "," : ""}</P>{"\n"}
  </React.Fragment>
))}
{"  "}<P>{"}"}</P><P>,</P>{"\n"}
{"  "}<K>devDependencies</K><P>: </P><P>{"{"}</P>{"\n"}
{Object.entries(DEV_DEPS).map(([k, v], i, arr) => (
  <React.Fragment key={k}>
    {"    "}<K>{k}</K><P>: </P><S>{v}</S><P>{i < arr.length - 1 ? "," : ""}</P>{"\n"}
  </React.Fragment>
))}
{"  "}<P>{"}"}</P><P>,</P>{"\n"}
{"  "}<K>engines</K><P>: </P><P>{"{"}</P>{"\n"}
{"    "}<K>node</K><P>: </P><S>{">=18.0.0"}</S>{"\n"}
{"  "}<P>{"}"}</P>{"\n"}
{"}"}
          </pre>
        </div>

        {/* Dependency deck */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
          {Object.entries(DEPS).map(([name, version]) => (
            <DepCard key={name} name={name} version={version} kind="runtime" />
          ))}
          {Object.entries(DEV_DEPS).map(([name, version]) => (
            <DepCard key={name} name={name} version={version} kind="dev" />
          ))}
        </div>

        <div className="h-16" />
      </div>
    </div>
  );
}

function DepCard({ name, version, kind }) {
  const color = kind === "dev" ? "#c678dd" : "#61afef";
  return (
    <div
      className="rounded-md border p-3 bg-[#21252b] hover:bg-[#252a33] transition-colors"
      style={{ borderColor: `${color}30` }}
    >
      <div className="flex items-center justify-between">
        <span className="font-mono text-[13px] font-medium text-white truncate">
          {name}
        </span>
        <span
          className="font-mono text-[10px] px-1.5 py-0.5 rounded"
          style={{ color, border: `1px solid ${color}55`, background: `${color}12` }}
        >
          {kind}
        </span>
      </div>
      <div className="font-mono text-[11.5px] text-[#98c379] mt-1">{version}</div>
    </div>
  );
}
