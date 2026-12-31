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
        <div className="w-full h-full bg-gradient-to-br from-[#FFF5E9] via-[#FFE6D1] to-[#FFF9F2] p-5 flex flex-col justify-between relative overflow-hidden">
          {/* Orbital Time Rings */}
          <div
            className="absolute -right-8 -top-8 w-44 h-44 rounded-full border border-dashed border-[#D94F30]/35 animate-spin"
            style={{ animationDuration: "28s" }}
          />
          <div className="absolute right-4 top-4 w-24 h-24 rounded-full border border-[#FF8066]/40" />

          <div className="flex items-center justify-between z-10">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#FF8066]/20 border border-[#D94F30]/35 text-[10px] font-mono text-[#D94F30]">
              <Clock className="w-3 h-3 text-[#D94F30]" />
              TEMPORAL ENGINE
            </span>
            <span className="text-[11px] font-mono text-[#6E3224]">SYNC // 60FPS</span>
          </div>

          {/* Center Futuristic Time Readout */}
          <div className="my-auto z-10 py-3">
            <div className="text-2xl sm:text-3xl font-mono font-extrabold tracking-widest text-[#2B110B] flex items-baseline gap-2">
              <span>23:59:59</span>
              <span className="text-xs text-[#D94F30]">.99</span>
            </div>
            <div className="mt-2 h-1.5 w-3/4 rounded-full bg-[#FF8066]/25 overflow-hidden">
              <div className="h-full w-2/3 bg-gradient-to-r from-[#D94F30] to-[#FF8066] rounded-full" />
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-[#6E3224] z-10 border-t border-[#FF8066]/30 pt-2.5">
            <span>CHRONO-GRID ACTIVE</span>
            <span className="text-[#D94F30]">{title}</span>
          </div>
        </div>
      );

    case "f1":
      return (
        <div className="w-full h-full bg-gradient-to-br from-[#FFF5E9] via-[#FFE2CE] to-[#FFF9F2] p-5 flex flex-col justify-between relative overflow-hidden">
          {/* Speed Diagonal Lines */}
          <div className="absolute inset-0 opacity-25 bg-[radial-gradient(#D94F30_1px,transparent_1px)] [background-size:12px_12px]" />

          <div className="flex items-center justify-between z-10">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#D94F30]/15 border border-[#D94F30]/40 text-[10px] font-mono font-bold text-[#D94F30]">
              <Gauge className="w-3 h-3 text-[#D94F30]" />
              TELEMETRY LIVE
            </span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#D94F30] text-[#FFF5E9] font-bold">
              DRS ENABLED
            </span>
          </div>

          {/* Motorsport Speed & Sector Bars */}
          <div className="my-auto z-10 space-y-2.5">
            <div className="flex items-end justify-between">
              <div>
                <p className="text-[10px] font-mono text-[#6E3224]">SPEED TRAP</p>
                <p className="text-2xl sm:text-3xl font-black italic tracking-tight text-[#2B110B]">
                  342 <span className="text-xs font-mono not-italic text-[#D94F30]">KM/H</span>
                </p>
              </div>
              <div className="text-right font-mono">
                <p className="text-[10px] text-[#6E3224]">GEAR</p>
                <p className="text-xl font-extrabold text-[#D94F30]">8TH</p>
              </div>
            </div>

            {/* RPM LED Strip */}
            <div className="grid grid-cols-8 gap-1">
              <div className="h-1.5 rounded-sm bg-[#FF8066]/45" />
              <div className="h-1.5 rounded-sm bg-[#FF8066]/65" />
              <div className="h-1.5 rounded-sm bg-[#FF8066]/85" />
              <div className="h-1.5 rounded-sm bg-[#FF8066]" />
              <div className="h-1.5 rounded-sm bg-[#D94F30]/80" />
              <div className="h-1.5 rounded-sm bg-[#D94F30]" />
              <div className="h-1.5 rounded-sm bg-[#D94F30]" />
              <div className="h-1.5 rounded-sm bg-[#FF8066]/20" />
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-[#6E3224] z-10 border-t border-[#FF8066]/35 pt-2.5">
            <span>SECTOR 1 // BURNT</span>
            <span className="text-[#D94F30] font-semibold">{title}</span>
          </div>
        </div>
      );

    case "ctet":
      return (
        <div className="w-full h-full bg-gradient-to-br from-[#FFF9F2] via-[#FFF5E9] to-[#FFE7D4] p-5 flex flex-col justify-between relative overflow-hidden">
          <div className="flex items-center justify-between z-10">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#FF8066]/20 border border-[#FF8066]/45 text-[10px] font-mono text-[#D94F30]">
              <BookOpenCheck className="w-3 h-3 text-[#D94F30]" />
              ASSESSMENT MODULE
            </span>
            <span className="text-[10px] font-mono text-[#D94F30] flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> Q. 14 / 30
            </span>
          </div>

          {/* Mock Question Card */}
          <div className="my-auto z-10 space-y-2 bg-[#FFF5E9]/90 border border-[#FF8066]/40 rounded-xl p-3">
            <div className="h-2 w-4/5 rounded bg-[#FF8066]/40" />
            <div className="grid grid-cols-2 gap-2 pt-1">
              <div className="px-2.5 py-1.5 rounded-lg bg-[#D94F30]/15 border border-[#D94F30]/45 text-[10px] font-mono text-[#D94F30] flex items-center justify-between">
                <span>Option A</span>
                <span className="w-2 h-2 rounded-full bg-[#D94F30]" />
              </div>
              <div className="px-2.5 py-1.5 rounded-lg bg-[#FFF9F2] border border-[#FF8066]/30 text-[10px] font-mono text-[#6E3224]">
                Option B
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-[#6E3224] z-10 border-t border-[#FF8066]/30 pt-2.5">
            <span>STRUCTURED LEARNING UI</span>
            <span className="text-[#D94F30]">{title}</span>
          </div>
        </div>
      );

    case "competition":
      return (
        <div className="w-full h-full bg-gradient-to-br from-[#FFF5E9] via-[#FFE8D6] to-[#FFF9F2] p-5 flex flex-col justify-between relative overflow-hidden">
          <div className="flex items-center justify-between z-10">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#FF8066]/20 border border-[#FF8066]/45 text-[10px] font-mono text-[#D94F30]">
              <Trophy className="w-3 h-3 text-[#D94F30]" />
              LIVE ARENA
            </span>
            <span className="inline-flex items-center gap-1 text-[10px] font-mono text-[#D94F30]">
              <Flame className="w-3 h-3 text-[#D94F30]" /> STREAK x5
            </span>
          </div>

          {/* Leaderboard / Score Comparison Mockup */}
          <div className="my-auto z-10 space-y-2">
            <div className="flex items-center justify-between p-2 rounded-lg bg-[#D94F30]/15 border border-[#D94F30]/40 text-xs font-mono">
              <span className="text-[#2B110B] font-bold">#1 Challenger</span>
              <span className="text-[#D94F30] font-bold">2,450 PTS</span>
            </div>
            <div className="flex items-center justify-between p-2 rounded-lg bg-[#FFF9F2]/90 border border-[#FF8066]/35 text-xs font-mono">
              <span className="text-[#6E3224]">#2 Contender</span>
              <span className="text-[#6E3224]">2,180 PTS</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-[#6E3224] z-10 border-t border-[#FF8066]/30 pt-2.5">
            <span>REAL-TIME SCOREBOARD</span>
            <span className="text-[#D94F30]">{title}</span>
          </div>
        </div>
      );

    case "blogify":
      return (
        <div className="w-full h-full bg-gradient-to-br from-[#FFF5E9] via-[#FFE8D6] to-[#FFF9F2] p-5 flex flex-col justify-between relative overflow-hidden">
          <div className="flex items-center justify-between z-10">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#FF8066]/20 border border-[#FF8066]/45 text-[10px] font-mono text-[#D94F30]">
              <FileText className="w-3 h-3 text-[#D94F30]" />
              EDITORIAL STUDIO
            </span>
            <span className="inline-flex items-center gap-1 text-[10px] font-mono text-[#D94F30]">
              <Sparkles className="w-3 h-3 text-[#D94F30]" /> LIVE FEED
            </span>
          </div>

          {/* Featured Post / Article Cards Mockup */}
          <div className="my-auto z-10 space-y-2">
            <div className="flex items-center justify-between p-2 rounded-lg bg-[#D94F30]/15 border border-[#D94F30]/40 text-xs font-mono">
              <span className="text-[#2B110B] font-bold">Designing Modern UI</span>
              <span className="text-[#D94F30] font-bold">4 MIN READ</span>
            </div>
            <div className="flex items-center justify-between p-2 rounded-lg bg-[#FFF9F2]/90 border border-[#FF8066]/35 text-xs font-mono">
              <span className="text-[#6E3224]">React Patterns &amp; Tips</span>
              <span className="text-[#6E3224]">1.2K VIEWS</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-[#6E3224] z-10 border-t border-[#FF8066]/30 pt-2.5">
            <span>RICH MARKDOWN &amp; CMS</span>
            <span className="text-[#D94F30]">{title}</span>
          </div>
        </div>
      );

    case "productivity":
    default:
      return (
        <div className="w-full h-full bg-gradient-to-br from-[#FFF9F2] via-[#FFF5E9] to-[#FFE7D4] p-5 flex flex-col justify-between relative overflow-hidden">
          <div className="flex items-center justify-between z-10">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#FF8066]/20 border border-[#FF8066]/45 text-[10px] font-mono text-[#D94F30]">
              <LayoutDashboard className="w-3 h-3 text-[#D94F30]" />
              WORKSPACE OS
            </span>
            <span className="text-[10px] font-mono text-[#6E3224]">TASKS // ANALYTICS</span>
          </div>

          {/* Mini Analytics Bars & Metric Widget */}
          <div className="my-auto z-10 grid grid-cols-12 gap-3 items-end bg-[#FFF5E9]/90 border border-[#FF8066]/40 rounded-xl p-3">
            <div className="col-span-5">
              <p className="text-[10px] font-mono text-[#6E3224]">FOCUS FLOW</p>
              <p className="text-lg font-bold text-[#2B110B] mt-0.5">Active</p>
              <span className="inline-block mt-1 text-[9px] font-mono text-[#D94F30] bg-[#FF8066]/20 px-1.5 py-0.5 rounded">
                +Workflow
              </span>
            </div>
            <div className="col-span-7 flex items-end justify-end gap-1.5 h-12">
              <div className="w-2.5 h-5 rounded-t bg-[#FF8066]/35" />
              <div className="w-2.5 h-8 rounded-t bg-[#FF8066]/60" />
              <div className="w-2.5 h-6 rounded-t bg-[#FF8066]/80" />
              <div className="w-2.5 h-10 rounded-t bg-[#D94F30]/80" />
              <div className="w-2.5 h-12 rounded-t bg-gradient-to-t from-[#D94F30] to-[#FF8066]" />
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-[#6E3224] z-10 border-t border-[#FF8066]/30 pt-2.5">
            <span>DATA INTERFACE</span>
            <span className="text-[#D94F30]">{title}</span>
          </div>
        </div>
      );
  }
}
