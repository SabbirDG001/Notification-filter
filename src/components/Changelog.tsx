import React, { useState } from "react";
import { GitBranch, Calendar, ShieldCheck, Terminal, Cpu, Info, FileText } from "lucide-react";
import { CHANGELOG_DATA } from "../data";

export function Changelog() {
  const [selectedVersion, setSelectedVersion] = useState(0);
  const [activeTab, setActiveTab] = useState<"changelog" | "architecture">("changelog");

  return (
    <section id="changelog" className="py-24 px-4 md:px-8 border-b border-white/10 bg-[#0a0a0a]">
      <div className="max-w-6xl mx-auto space-y-12">
        
        {/* Section Header and Tab Selectors */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 pb-6 border-b border-white/10 font-sans">
          <div className="space-y-2">
            <span className="text-xs uppercase tracking-widest font-semibold text-emerald-400">Release Registry & Code Architecture</span>
            <h2 className="text-3xl font-semibold text-white">Changelog & Blueprint Manual</h2>
          </div>

          <div className="flex bg-black p-1 border border-white/10 rounded-xl text-xs font-semibold shrink-0">
            <button
              onClick={() => setActiveTab("changelog")}
              className={`px-4 py-2 rounded-lg transition-all cursor-pointer ${
                activeTab === "changelog" ? "bg-[#111] text-white border border-white/5" : "text-zinc-500 hover:text-[#d4d4d8] border border-transparent"
              }`}
            >
              System Changelogs
            </button>
            <button
              onClick={() => setActiveTab("architecture")}
              className={`px-4 py-2 rounded-lg transition-all cursor-pointer ${
                activeTab === "architecture" ? "bg-[#111] text-white border border-white/5" : "text-zinc-500 hover:text-[#d4d4d8] border border-transparent"
              }`}
            >
              Kotlin & SQLite Architecture
            </button>
          </div>
        </div>

        {activeTab === "changelog" ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start font-sans">
            {/* Version Navigator timeline list (4 cols) */}
            <div className="lg:col-span-4 bg-[#111] border border-white/10 rounded-2xl p-4 space-y-2">
              <span className="block text-[10px] font-mono font-bold text-zinc-500 uppercase tracking-widest px-2 mb-2">Build History Timeline</span>
              {CHANGELOG_DATA.map((item, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedVersion(idx)}
                  className={`w-full text-left p-4 rounded-xl border transition-all flex justify-between items-center cursor-pointer ${
                    selectedVersion === idx
                      ? "bg-black border-white/10 text-white"
                      : "bg-transparent border-transparent text-zinc-500 hover:text-zinc-300"
                  }`}
                >
                  <div className="space-y-0.5">
                    <span className="block text-sm font-semibold">{item.version}</span>
                    <span className="block text-[10px] font-mono text-zinc-500">{item.date}</span>
                  </div>
                  <span className={`text-[9px] font-mono font-semibold uppercase px-1.5 py-0.5 rounded border ${
                    item.type === "Major" ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/10" :
                    item.type === "Minor" ? "bg-zinc-800 text-zinc-400 border-white/5" :
                    "bg-red-500/10 text-red-400 border-red-500/10"
                  }`}>
                    {item.type}
                  </span>
                </button>
              ))}
            </div>

            {/* Version details (8 cols) */}
            <div className="lg:col-span-8 bg-[#111111]/45 border border-white/10 rounded-3xl p-6 sm:p-8 space-y-6">
              <div className="flex gap-4 items-center justify-between">
                <div className="space-y-1">
                  <div className="flex gap-2 items-center">
                    <span className="text-xl font-semibold text-white">{CHANGELOG_DATA[selectedVersion].version}</span>
                    <span className="text-zinc-600 font-bold">•</span>
                    <span className="text-xs text-zinc-400 font-semibold">{CHANGELOG_DATA[selectedVersion].date}</span>
                  </div>
                  <h3 className="text-base text-emerald-400 font-medium leading-relaxed">
                    {CHANGELOG_DATA[selectedVersion].title}
                  </h3>
                </div>
              </div>

              <div className="space-y-3.5 pt-4 border-t border-white/5">
                <span className="block text-[10px] font-bold text-zinc-500 uppercase tracking-widest font-mono">Release Enhancements</span>
                <ul className="space-y-3">
                  {CHANGELOG_DATA[selectedVersion].highlights.map((bullet, i) => (
                    <li key={i} className="flex gap-3 items-start text-xs sm:text-sm text-zinc-300 font-light leading-relaxed">
                      <span className="mt-1.5 w-1.5 h-1.5 bg-emerald-500 rounded-full shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start font-sans">
            {/* Project code structure diagram (5 cols) */}
            <div className="lg:col-span-5 bg-[#111] border border-white/10 rounded-2xl p-5 space-y-6">
              <div>
                <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                  <Terminal size={16} className="text-emerald-400" />
                  <span>Project Package Layout</span>
                </h3>
                <p className="text-xs text-zinc-500 mt-0.5">Natively structured using modular Android architectures</p>
              </div>

              <div className="font-mono text-xs text-zinc-400 space-y-1.5 bg-black p-4 rounded-xl border border-white/5 overflow-x-auto select-none">
                <p className="text-emerald-400">📂 com.example.filterapp</p>
                <p className="pl-4 text-zinc-500">├── 📄 MainActivity.kt <span className="text-zinc-650 text-[10px]">(UIs, Rebind actions)</span></p>
                <p className="pl-4 text-zinc-500">├── 📂 data</p>
                <p className="pl-8 text-zinc-650">├── 📄 FilterRule.kt <span className="text-zinc-750 text-[10px]">(Room Entity)</span></p>
                <p className="pl-8 text-zinc-650">├── 📄 FilterDao.kt <span className="text-zinc-750 text-[10px]">(SQLite DAO SQLs)</span></p>
                <p className="pl-8 text-zinc-650">├── 📄 FilterDatabase.kt <span className="text-zinc-750 text-[10px]">(SQLite Room wrapper)</span></p>
                <p className="pl-8 text-zinc-650">└── 📄 NotificationLog.kt <span className="text-zinc-750 text-[10px]">(Local logging items)</span></p>
                <p className="pl-4 text-zinc-500">├── 📂 service</p>
                <p className="pl-8 text-zinc-650">└── 📄 NotificationFilterService.kt <span className="text-zinc-750 text-[10px]">(System Listener)</span></p>
                 <p className="pl-4 text-zinc-500">└── 📂 ui</p>
                <p className="pl-8 text-zinc-650 font-medium">└── 📄 FilterViewModel.kt <span className="text-zinc-750 text-[10px]">(State & trigger flows)</span></p>
              </div>

              <div className="p-4 bg-black border border-white/5 rounded-xl space-y-2">
                <div className="flex gap-2 items-center text-emerald-400 font-semibold text-xs font-mono">
                  <Cpu size={14} />
                  <span>Technical Highlight</span>
                </div>
                <p className="text-xs text-zinc-500 leading-relaxed font-light">
                  Our listener relies on on-device SQLite transaction tables. Memory and heap consumption resides at less than 15 MB in steady background states.
                </p>
              </div>
            </div>

            {/* In-depth background rebind & group title code explanation (7 cols) */}
            <div className="lg:col-span-7 bg-[#111111]/45 border border-white/10 rounded-3xl p-6 sm:p-8 space-y-6">
              <div>
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <ShieldCheck size={18} className="text-emerald-400" />
                  <span>Self-Recovery & Group Matches Blueprint</span>
                </h3>
                <p className="text-xs text-zinc-500 mt-1">Explanation of the key bugs solved in the latest compiled v1.1.2 builds.</p>
              </div>

              <div className="space-y-5">
                {/* Bug explanation card 1 */}
                <div className="space-y-2.5 font-sans">
                  <h4 className="text-sm font-semibold text-zinc-200 flex items-center gap-2">
                    <span className="w-1.5 h-3 bg-emerald-500 rounded-full" />
                    1. Rebind Solution (Preventing OS service termination)
                  </h4>
                  <p className="text-xs text-zinc-400 leading-relaxed font-light">
                    Heavy battery battery-saver routines forcefully unbind active <code className="bg-black border border-white/5 text-zinc-300 font-mono px-1 py-0.5 rounded text-[11px]">NotificationListenerService</code> layers when the app gets swiped out.
                  </p>
                  <p className="text-xs text-zinc-500 leading-relaxed font-light">
                    The latest APK solves this through a self-recovery trigger on <code className="bg-black border border-white/5 text-zinc-300 font-mono px-1 py-0.5 rounded text-[11px]">onResume()</code> in MainActivity. Toggling component parameters force-sideloads Android's package manager back into binding.
                  </p>
                </div>

                {/* Bug explanation card 2 */}
                <div className="space-y-2.5 pt-4 border-t border-white/5">
                  <h4 className="text-sm font-semibold text-zinc-200 flex items-center gap-2">
                    <span className="w-1.5 h-3 bg-emerald-500 rounded-full" />
                    2. Conversational Title Matches (WhatsApp Group Spam)
                  </h4>
                  <p className="text-xs text-zinc-400 leading-relaxed font-light">
                    Group notifications inside Telegram or WhatsApp encapsulate headers differently. Standard titles contain the active typist name instead of the room name.
                  </p>
                  <p className="text-xs text-zinc-500 leading-relaxed font-light">
                    The version 1.1.2 engine parses the complex bundled extras payload specifically targeting <code className="bg-black border border-white/5 text-zinc-300 font-mono px-1 py-0.5 rounded text-[11px]">Notification.EXTRA_CONVERSATION_TITLE</code> to filter the full group title cleanly.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
