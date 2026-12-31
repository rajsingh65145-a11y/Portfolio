import {
  Sparkles,
  Clock,
  Gauge,
  BookOpenCheck,
  Braces,
  LayoutDashboard,
  CheckCircle2,
  Send,
  FileText,
} from "lucide-react";

export function CustomProjectArtwork({ themeKey, title }) {
  switch (themeKey) {
    case "chronos":
      return (
        <div className="w-full h-full bg-[#E4EBDD] p-5 flex flex-col justify-between relative overflow-hidden">
          {/* Orbital Time Rings */}
          <div
            className="absolute -right-8 -top-8 w-44 h-44 rounded-full border border-dashed border-[#41644A]/35 animate-spin"
            style={{ animationDuration: "28s" }}
          />
          <div className="absolute right-4 top-4 w-24 h-24 rounded-full border border-[#41644A]/30" />

          <div className="flex items-center justify-between z-10">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#B9C6B0]/60 border border-[#41644A]/35 text-[10px] font-mono text-[#26352A]">
              <Clock className="w-3 h-3 text-[#41644A]" />
              TEMPORAL ENGINE
            </span>
            <span className="text-[11px] font-mono text-[#26352A]/75">SYNC // 60FPS</span>
          </div>

          {/* Center Futuristic Time Readout */}
          <div className="my-auto z-10 py-3">
            <div className="text-2xl sm:text-3xl font-mono font-extrabold tracking-widest text-[#26352A] flex items-baseline gap-2">
              <span>23:59:59</span>
              <span className="text-xs text-[#41644A]">.99</span>
            </div>
            <div className="mt-2 h-1.5 w-3/4 rounded-full bg-[#B9C6B0] overflow-hidden">
              <div className="h-full w-2/3 bg-[#41644A] rounded-full" />
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-[#26352A]/75 z-10 border-t border-[#41644A]/20 pt-2.5">
            <span>CHRONO-GRID ACTIVE</span>
            <span className="text-[#41644A] font-semibold">{title}</span>
          </div>
        </div>
      );

    case "f1":
      return (
        <div className="w-full h-full bg-[#E4EBDD] p-5 flex flex-col justify-between relative overflow-hidden">
          {/* Speed Diagonal Lines */}
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#41644A_1px,transparent_1px)] [background-size:12px_12px]" />

          <div className="flex items-center justify-between z-10">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#B9C6B0]/60 border border-[#41644A]/35 text-[10px] font-mono font-bold text-[#26352A]">
              <Gauge className="w-3 h-3 text-[#41644A]" />
              TELEMETRY LIVE
            </span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#41644A] text-[#E4EBDD] font-bold">
              DRS ENABLED
            </span>
          </div>

          {/* Motorsport Speed & Sector Bars */}
          <div className="my-auto z-10 space-y-2.5">
            <div className="flex items-end justify-between">
              <div>
                <p className="text-[10px] font-mono text-[#26352A]/75">SPEED TRAP</p>
                <p className="text-2xl sm:text-3xl font-black italic tracking-tight text-[#26352A]">
                  342 <span className="text-xs font-mono not-italic text-[#41644A]">KM/H</span>
                </p>
              </div>
              <div className="text-right font-mono">
                <p className="text-[10px] text-[#26352A]/75">GEAR</p>
                <p className="text-xl font-extrabold text-[#41644A]">8TH</p>
              </div>
            </div>

            {/* RPM LED Strip */}
            <div className="grid grid-cols-8 gap-1">
              <div className="h-1.5 rounded-sm bg-[#B9C6B0]" />
              <div className="h-1.5 rounded-sm bg-[#41644A]/45" />
              <div className="h-1.5 rounded-sm bg-[#41644A]/65" />
              <div className="h-1.5 rounded-sm bg-[#41644A]" />
              <div className="h-1.5 rounded-sm bg-[#41644A]" />
              <div className="h-1.5 rounded-sm bg-[#26352A]/80" />
              <div className="h-1.5 rounded-sm bg-[#26352A]" />
              <div className="h-1.5 rounded-sm bg-[#B9C6B0]" />
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-[#26352A]/75 z-10 border-t border-[#41644A]/20 pt-2.5">
            <span>SECTOR 1 // TELEMETRY</span>
            <span className="text-[#41644A] font-semibold">{title}</span>
          </div>
        </div>
      );

    case "ctet":
      return (
        <div className="w-full h-full bg-[#E4EBDD] p-5 flex flex-col justify-between relative overflow-hidden">
          <div className="flex items-center justify-between z-10">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#B9C6B0]/60 border border-[#41644A]/35 text-[10px] font-mono text-[#26352A]">
              <BookOpenCheck className="w-3 h-3 text-[#41644A]" />
              ASSESSMENT MODULE
            </span>
            <span className="text-[10px] font-mono text-[#26352A] flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3 text-[#41644A]" /> Q. 14 / 30
            </span>
          </div>

          {/* Mock Question Card */}
          <div className="my-auto z-10 space-y-2 bg-[#B9C6B0]/35 border border-[#41644A]/25 rounded-xl p-3">
            <div className="h-2 w-4/5 rounded bg-[#B9C6B0]" />
            <div className="grid grid-cols-2 gap-2 pt-1">
              <div className="px-2.5 py-1.5 rounded-lg bg-[#41644A] border border-[#41644A] text-[10px] font-mono text-[#E4EBDD] flex items-center justify-between">
                <span>Option A</span>
                <span className="w-2 h-2 rounded-full bg-[#E4EBDD]" />
              </div>
              <div className="px-2.5 py-1.5 rounded-lg bg-[#E4EBDD] border border-[#41644A]/25 text-[10px] font-mono text-[#26352A]/80">
                Option B
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-[#26352A]/75 z-10 border-t border-[#41644A]/20 pt-2.5">
            <span>STRUCTURED LEARNING UI</span>
            <span className="text-[#41644A] font-semibold">{title}</span>
          </div>
        </div>
      );

    case "apiforge":
      return (
        <div className="w-full h-full bg-[#E4EBDD] p-5 flex flex-col justify-between relative overflow-hidden">
          <div className="flex items-center justify-between z-10">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#B9C6B0]/60 border border-[#41644A]/35 text-[10px] font-mono text-[#26352A]">
              <Braces className="w-3 h-3 text-[#41644A]" />
              API WORKSPACE
            </span>
            <span className="inline-flex items-center gap-1 text-[10px] font-mono text-[#41644A] font-semibold">
              <Send className="w-3 h-3 text-[#41644A]" /> 200 OK
            </span>
          </div>

          {/* API Request & Response Mockup */}
          <div className="my-auto z-10 space-y-2">
            <div className="flex items-center justify-between p-2 rounded-lg bg-[#41644A]/15 border border-[#41644A]/45 text-xs font-mono">
              <span className="text-[#26352A] font-bold">GET /api/v1/forge</span>
              <span className="text-[#41644A] font-bold">READY</span>
            </div>
            <div className="flex items-center justify-between p-2 rounded-lg bg-[#B9C6B0]/40 border border-[#41644A]/20 text-xs font-mono">
              <span className="text-[#26352A]/80">POST /collections</span>
              <span className="text-[#26352A]/80">JSON</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-[#26352A]/75 z-10 border-t border-[#41644A]/20 pt-2.5">
            <span>REQUEST &amp; TEST CLIENT</span>
            <span className="text-[#41644A] font-semibold">{title}</span>
          </div>
        </div>
      );

    case "blogify":
      return (
        <div className="w-full h-full bg-[#E4EBDD] p-5 flex flex-col justify-between relative overflow-hidden">
          <div className="flex items-center justify-between z-10">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#B9C6B0]/60 border border-[#41644A]/35 text-[10px] font-mono text-[#26352A]">
              <FileText className="w-3 h-3 text-[#41644A]" />
              EDITORIAL STUDIO
            </span>
            <span className="inline-flex items-center gap-1 text-[10px] font-mono text-[#26352A]">
              <Sparkles className="w-3 h-3 text-[#41644A]" /> LIVE FEED
            </span>
          </div>

          {/* Featured Post / Article Cards Mockup */}
          <div className="my-auto z-10 space-y-2">
            <div className="flex items-center justify-between p-2 rounded-lg bg-[#41644A]/15 border border-[#41644A]/45 text-xs font-mono">
              <span className="text-[#26352A] font-bold">Designing Modern UI</span>
              <span className="text-[#41644A] font-bold">4 MIN READ</span>
            </div>
            <div className="flex items-center justify-between p-2 rounded-lg bg-[#B9C6B0]/40 border border-[#41644A]/20 text-xs font-mono">
              <span className="text-[#26352A]/80">React Patterns &amp; Tips</span>
              <span className="text-[#26352A]/80">1.2K VIEWS</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-[#26352A]/75 z-10 border-t border-[#41644A]/20 pt-2.5">
            <span>RICH MARKDOWN &amp; CMS</span>
            <span className="text-[#41644A] font-semibold">{title}</span>
          </div>
        </div>
      );

    case "productivity":
    default:
      return (
        <div className="w-full h-full bg-[#E4EBDD] p-5 flex flex-col justify-between relative overflow-hidden">
          <div className="flex items-center justify-between z-10">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#B9C6B0]/60 border border-[#41644A]/35 text-[10px] font-mono text-[#26352A]">
              <LayoutDashboard className="w-3 h-3 text-[#41644A]" />
              WORKSPACE OS
            </span>
            <span className="text-[10px] font-mono text-[#26352A]/75">TASKS // ANALYTICS</span>
          </div>

          {/* Mini Analytics Bars & Metric Widget */}
          <div className="my-auto z-10 grid grid-cols-12 gap-3 items-end bg-[#B9C6B0]/35 border border-[#41644A]/25 rounded-xl p-3">
            <div className="col-span-5">
              <p className="text-[10px] font-mono text-[#26352A]/75">FOCUS FLOW</p>
              <p className="text-lg font-bold text-[#26352A] mt-0.5">Active</p>
              <span className="inline-block mt-1 text-[9px] font-mono text-[#E4EBDD] bg-[#41644A] px-1.5 py-0.5 rounded">
                +Workflow
              </span>
            </div>
            <div className="col-span-7 flex items-end justify-end gap-1.5 h-12">
              <div className="w-2.5 h-5 rounded-t bg-[#B9C6B0]" />
              <div className="w-2.5 h-8 rounded-t bg-[#41644A]/45" />
              <div className="w-2.5 h-6 rounded-t bg-[#41644A]/70" />
              <div className="w-2.5 h-10 rounded-t bg-[#41644A]" />
              <div className="w-2.5 h-12 rounded-t bg-[#26352A]" />
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-[#26352A]/75 z-10 border-t border-[#41644A]/20 pt-2.5">
            <span>DATA INTERFACE</span>
            <span className="text-[#41644A] font-semibold">{title}</span>
          </div>
        </div>
      );
  }
}
