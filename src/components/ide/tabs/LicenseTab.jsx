import React from "react";
import { PROFILE } from "../../../lib/portfolioConfig";

const YEAR = new Date().getFullYear();

// Standard MIT License text (SPDX MIT), personalized to Sanskriti Pal.
const LICENSE_TEXT = `MIT License

Copyright (c) ${YEAR} ${PROFILE.name}

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.`;

export default function LicenseTab() {
  const lines = LICENSE_TEXT.split("\n");
  return (
    <div className="w-full h-full overflow-auto" data-testid="license-tab-content">
      <div className="px-6 md:px-10 py-8 max-w-[1000px] mx-auto">
        {/* Header */}
        <div className="mb-6 flex items-baseline gap-3">
          <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#5c6370]">
            plaintext · read-only · SPDX MIT
          </span>
          <span className="h-px flex-1 bg-[#3e4451]/60" />
        </div>

        <div className="flex items-baseline gap-3 mb-6">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">
            LICENSE
          </h1>
          <span
            className="font-mono text-[11px] px-2 py-0.5 rounded border border-[#98c379]/50 bg-[#98c379]/10 text-[#98c379]"
            data-testid="license-badge"
          >
            MIT
          </span>
        </div>

        {/* License text block */}
        <div className="rounded-md border border-[#3e4451]/70 bg-[#1e2127] overflow-hidden">
          <div className="flex items-center justify-between px-4 py-2 border-b border-[#3e4451]/60 bg-[#2c313a]/70">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#e06c75]" />
              <span className="w-2 h-2 rounded-full bg-[#e5c07b]" />
              <span className="w-2 h-2 rounded-full bg-[#98c379]" />
              <span className="ml-2 font-mono text-[11px] text-[#abb2bf]">LICENSE</span>
            </div>
            <span className="font-mono text-[10.5px] text-[#5c6370]">
              UTF-8 · LF · plaintext
            </span>
          </div>

          <div className="flex">
            <div className="font-mono text-[12.5px] leading-6 py-4 bg-[#1a1d23] border-r border-[#3e4451]/40 select-none">
              {lines.map((_, i) => (
                <div key={i} className="gutter-line">
                  {i + 1}
                </div>
              ))}
            </div>
            <pre className="font-mono text-[13.5px] leading-6 py-4 pl-5 pr-6 overflow-x-auto text-[#abb2bf] whitespace-pre">
{lines.map((ln, i) => {
  // Colorize the header + copyright lines specially.
  if (i === 0) {
    return (
      <div key={i}>
        <span className="text-[#c678dd] font-semibold">MIT License</span>
      </div>
    );
  }
  if (ln.startsWith("Copyright")) {
    return (
      <div key={i}>
        <span className="text-[#5c6370]">Copyright (c) </span>
        <span className="text-[#d19a66]">{YEAR}</span>
        <span className="text-[#5c6370]"> </span>
        <span className="text-[#e5c07b]">{PROFILE.name}</span>
      </div>
    );
  }
  return <div key={i}>{ln || "\u00A0"}</div>;
})}
            </pre>
          </div>
        </div>

        {/* Meta strip */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
          <MetaStrip k="spdx" v="MIT" c="#98c379" />
          <MetaStrip k="copyright" v={`(c) ${YEAR} ${PROFILE.name}`} c="#e5c07b" />
          <MetaStrip k="permissive" v="commercial use · modification · distribution" c="#61afef" />
        </div>

        <div className="h-16" />
      </div>
    </div>
  );
}

function MetaStrip({ k, v, c }) {
  return (
    <div className="rounded-md border border-[#3e4451]/60 bg-[#21252b] px-4 py-2.5">
      <div className="font-mono text-[10px] uppercase tracking-widest text-[#5c6370]">
        {k}
      </div>
      <div className="font-mono text-[13px] mt-0.5" style={{ color: c }}>
        {v}
      </div>
    </div>
  );
}
