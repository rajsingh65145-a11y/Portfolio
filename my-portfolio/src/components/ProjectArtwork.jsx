import {
  Sparkles,
  Clock,
  Gauge,
  BookOpenCheck,
  Trophy,
  LayoutDashboard,
  CheckCircle2,
  Flame,
  FileText,
} from "lucide-react";

export function CustomProjectArtwork({ themeKey, title }) {
  switch (themeKey) {
    case "chronos":
      return (
        <div className="w-full h-full bg-gradient-to-br from-[#F5F5F5] via-[#D9DDE5] to-[#F5F5F5] p-5 flex flex-col justify-between relative overflow-hidden">
          {/* Orbital Time Rings */}
          <div
            className="absolute -right-8 -top-8 w-44 h-44 rounded-full border border-dashed border-[#A78BFA]/45 animate-spin"
            style={{ animationDuration: "28s" }}
          />
          <div className="absolute right-4 top-4 w-24 h-24 rounded-full border border-[#A78BFA]/40" />

          <div className="flex items-center justify-between z-10">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#A78BFA]/20 border border-[#A78BFA]/45 text-[10px] font-mono text-[#343A46]">
              <Clock className="w-3 h-3 text-[#A78BFA]" />
              TEMPORAL ENGINE
            </span>
            <span className="text-[11px] font-mono text-[#343A46]/75">SYNC // 60FPS</span>
          </div>

          {/* Center Futuristic Time Readout */}
          <div className="my-auto z-10 py-3">
            <div className="text-2xl sm:text-3xl font-mono font-extrabold tracking-widest text-[#343A46] flex items-baseline gap-2">
              <span>23:59:59</span>
              <span className="text-xs text-[#A78BFA]">.99</span>
            </div>
            <div className="mt-2 h-1.5 w-3/4 rounded-full bg-[#D9DDE5] overflow-hidden">
              <div className="h-full w-2/3 bg-gradient-to-r from-[#343A46] to-[#A78BFA] rounded-full" />
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-[#343A46]/75 z-10 border-t border-[#343A46]/15 pt-2.5">
            <span>CHRONO-GRID ACTIVE</span>
            <span className="text-[#343A46] font-semibold">{title}</span>
          </div>
        </div>
      );

    case "f1":
      return (
        <div className="w-full h-full bg-gradient-to-br from-[#F5F5F5] via-[#D9DDE5] to-[#F5F5F5] p-5 flex flex-col justify-between relative overflow-hidden">
          {/* Speed Diagonal Lines */}
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#343A46_1px,transparent_1px)] [background-size:12px_12px]" />

          <div className="flex items-center justify-between z-10">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#A78BFA]/20 border border-[#A78BFA]/45 text-[10px] font-mono font-bold text-[#343A46]">
              <Gauge className="w-3 h-3 text-[#A78BFA]" />
              TELEMETRY LIVE
            </span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#343A46] text-[#F5F5F5] font-bold">
              DRS ENABLED
            </span>
          </div>

          {/* Motorsport Speed & Sector Bars */}
          <div className="my-auto z-10 space-y-2.5">
            <div className="flex items-end justify-between">
              <div>
                <p className="text-[10px] font-mono text-[#343A46]/75">SPEED TRAP</p>
                <p className="text-2xl sm:text-3xl font-black italic tracking-tight text-[#343A46]">
                  342 <span className="text-xs font-mono not-italic text-[#A78BFA]">KM/H</span>
                </p>
              </div>
              <div className="text-right font-mono">
                <p className="text-[10px] text-[#343A46]/75">GEAR</p>
                <p className="text-xl font-extrabold text-[#A78BFA]">8TH</p>
              </div>
            </div>

            {/* RPM LED Strip */}
            <div className="grid grid-cols-8 gap-1">
              <div className="h-1.5 rounded-sm bg-[#D9DDE5]" />
              <div className="h-1.5 rounded-sm bg-[#A78BFA]/45" />
              <div className="h-1.5 rounded-sm bg-[#A78BFA]/70" />
              <div className="h-1.5 rounded-sm bg-[#A78BFA]" />
              <div className="h-1.5 rounded-sm bg-[#A78BFA]" />
              <div className="h-1.5 rounded-sm bg-[#343A46]/80" />
              <div className="h-1.5 rounded-sm bg-[#343A46]" />
              <div className="h-1.5 rounded-sm bg-[#D9DDE5]" />
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-[#343A46]/75 z-10 border-t border-[#343A46]/15 pt-2.5">
            <span>SECTOR 1 // TELEMETRY</span>
            <span className="text-[#343A46] font-semibold">{title}</span>
          </div>
        </div>
      );

    case "ctet":
      return (
        <div className="w-full h-full bg-gradient-to-br from-[#F5F5F5] via-[#D9DDE5]/80 to-[#F5F5F5] p-5 flex flex-col justify-between relative overflow-hidden">
          <div className="flex items-center justify-between z-10">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#A78BFA]/20 border border-[#A78BFA]/45 text-[10px] font-mono text-[#343A46]">
              <BookOpenCheck className="w-3 h-3 text-[#A78BFA]" />
              ASSESSMENT MODULE
            </span>
            <span className="text-[10px] font-mono text-[#343A46] flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3 text-[#A78BFA]" /> Q. 14 / 30
            </span>
          </div>

          {/* Mock Question Card */}
          <div className="my-auto z-10 space-y-2 bg-[#F5F5F5]/95 border border-[#D9DDE5] rounded-xl p-3">
            <div className="h-2 w-4/5 rounded bg-[#D9DDE5]" />
            <div className="grid grid-cols-2 gap-2 pt-1">
              <div className="px-2.5 py-1.5 rounded-lg bg-[#A78BFA]/20 border border-[#A78BFA]/50 text-[10px] font-mono text-[#343A46] flex items-center justify-between">
                <span>Option A</span>
                <span className="w-2 h-2 rounded-full bg-[#A78BFA]" />
              </div>
              <div className="px-2.5 py-1.5 rounded-lg bg-[#D9DDE5]/50 border border-[#D9DDE5] text-[10px] font-mono text-[#343A46]/75">
                Option B
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-[#343A46]/75 z-10 border-t border-[#343A46]/15 pt-2.5">
            <span>STRUCTURED LEARNING UI</span>
            <span className="text-[#343A46] font-semibold">{title}</span>
          </div>
        </div>
      );

    case "competition":
      return (
        <div className="w-full h-full bg-gradient-to-br from-[#F5F5F5] via-[#D9DDE5] to-[#F5F5F5] p-5 flex flex-col justify-between relative overflow-hidden">
          <div className="flex items-center justify-between z-10">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#A78BFA]/20 border border-[#A78BFA]/45 text-[10px] font-mono text-[#343A46]">
              <Trophy className="w-3 h-3 text-[#A78BFA]" />
              LIVE ARENA
            </span>
            <span className="inline-flex items-center gap-1 text-[10px] font-mono text-[#343A46]">
              <Flame className="w-3 h-3 text-[#A78BFA]" /> STREAK x5
            </span>
          </div>

          {/* Leaderboard / Score Comparison Mockup */}
          <div className="my-auto z-10 space-y-2">
            <div className="flex items-center justify-between p-2 rounded-lg bg-[#A78BFA]/20 border border-[#A78BFA]/50 text-xs font-mono">
              <span className="text-[#343A46] font-bold">#1 Challenger</span>
              <span className="text-[#343A46] font-bold">2,450 PTS</span>
            </div>
            <div className="flex items-center justify-between p-2 rounded-lg bg-[#F5F5F5]/90 border border-[#D9DDE5] text-xs font-mono">
              <span className="text-[#343A46]/75">#2 Contender</span>
              <span className="text-[#343A46]/75">2,180 PTS</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-[#343A46]/75 z-10 border-t border-[#343A46]/15 pt-2.5">
            <span>REAL-TIME SCOREBOARD</span>
            <span className="text-[#343A46] font-semibold">{title}</span>
          </div>
        </div>
      );

    case "blogify":
      return (
        <div className="w-full h-full bg-gradient-to-br from-[#F5F5F5] via-[#D9DDE5] to-[#F5F5F5] p-5 flex flex-col justify-between relative overflow-hidden">
          <div className="flex items-center justify-between z-10">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#A78BFA]/20 border border-[#A78BFA]/45 text-[10px] font-mono text-[#343A46]">
              <FileText className="w-3 h-3 text-[#A78BFA]" />
              EDITORIAL STUDIO
            </span>
            <span className="inline-flex items-center gap-1 text-[10px] font-mono text-[#343A46]">
              <Sparkles className="w-3 h-3 text-[#A78BFA]" /> LIVE FEED
            </span>
          </div>

          {/* Featured Post / Article Cards Mockup */}
          <div className="my-auto z-10 space-y-2">
            <div className="flex items-center justify-between p-2 rounded-lg bg-[#A78BFA]/20 border border-[#A78BFA]/50 text-xs font-mono">
              <span className="text-[#343A46] font-bold">Designing Modern UI</span>
              <span className="text-[#343A46] font-bold">4 MIN READ</span>
            </div>
            <div className="flex items-center justify-between p-2 rounded-lg bg-[#F5F5F5]/90 border border-[#D9DDE5] text-xs font-mono">
              <span className="text-[#343A46]/75">React Patterns &amp; Tips</span>
              <span className="text-[#343A46]/75">1.2K VIEWS</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-[#343A46]/75 z-10 border-t border-[#343A46]/15 pt-2.5">
            <span>RICH MARKDOWN &amp; CMS</span>
            <span className="text-[#343A46] font-semibold">{title}</span>
          </div>
        </div>
      );

    case "productivity":
    default:
      return (
        <div className="w-full h-full bg-gradient-to-br from-[#F5F5F5] via-[#D9DDE5]/80 to-[#F5F5F5] p-5 flex flex-col justify-between relative overflow-hidden">
          <div className="flex items-center justify-between z-10">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#A78BFA]/20 border border-[#A78BFA]/45 text-[10px] font-mono text-[#343A46]">
              <LayoutDashboard className="w-3 h-3 text-[#A78BFA]" />
              WORKSPACE OS
            </span>
            <span className="text-[10px] font-mono text-[#343A46]/75">TASKS // ANALYTICS</span>
          </div>

          {/* Mini Analytics Bars & Metric Widget */}
          <div className="my-auto z-10 grid grid-cols-12 gap-3 items-end bg-[#F5F5F5]/95 border border-[#D9DDE5] rounded-xl p-3">
            <div className="col-span-5">
              <p className="text-[10px] font-mono text-[#343A46]/75">FOCUS FLOW</p>
              <p className="text-lg font-bold text-[#343A46] mt-0.5">Active</p>
              <span className="inline-block mt-1 text-[9px] font-mono text-[#343A46] bg-[#A78BFA]/20 px-1.5 py-0.5 rounded">
                +Workflow
              </span>
            </div>
            <div className="col-span-7 flex items-end justify-end gap-1.5 h-12">
              <div className="w-2.5 h-5 rounded-t bg-[#D9DDE5]" />
              <div className="w-2.5 h-8 rounded-t bg-[#A78BFA]/50" />
              <div className="w-2.5 h-6 rounded-t bg-[#A78BFA]/75" />
              <div className="w-2.5 h-10 rounded-t bg-[#A78BFA]" />
              <div className="w-2.5 h-12 rounded-t bg-gradient-to-t from-[#343A46] to-[#A78BFA]" />
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-[#343A46]/75 z-10 border-t border-[#343A46]/15 pt-2.5">
            <span>DATA INTERFACE</span>
            <span className="text-[#343A46] font-semibold">{title}</span>
          </div>
        </div>
      );
  }
}
