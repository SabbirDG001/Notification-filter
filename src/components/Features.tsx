import React from "react";
import { ShieldCheck, EyeOff, Ban, Zap, CheckCircle2, AlertOctagon, HeartCrack, Sparkles } from "lucide-react";

export function Features() {
  const problems = [
    {
      title: "Intrusive Promotional Spam",
      desc: "Instant messenger threads and SMS streams are flooded with unwanted discounts and trade promo links that grab attention.",
      icon: <AlertOctagon className="text-red-400" size={20} />,
      bg: "border-white/10 bg-[#111]"
    },
    {
      title: "Broken Background Listener Bindings",
      desc: "Android systems routinely break background Notification Listeners when closed from recents, leaving users unprotected.",
      icon: <HeartCrack className="text-amber-400" size={20} />,
      bg: "border-white/10 bg-[#111]"
    },
    {
      title: "Cloud Logs Data Leaks",
      desc: "Traditional blockers require cloud logins, copying notification payloads and conversation details to external servers.",
      icon: <EyeOff className="text-zinc-400" size={20} />,
      bg: "border-white/10 bg-[#111]"
    }
  ];

  const solutions = [
    {
      title: "Precision Keyword Matching Engine",
      desc: "Create compound comma-separated target registers. The system breaks rules apart dynamically to scan texts instantly.",
      icon: <Zap className="text-emerald-400" size={20} />,
      border: "border-white/10 hover:border-emerald-500/20"
    },
    {
      title: "Self-Recovery Rebind Guard",
      desc: "Continuous health checks trigger automatic rebindings on launch, routing around the aggressive OS service shutdown trap.",
      icon: <ShieldCheck className="text-emerald-400" size={20} />,
      border: "border-white/10 hover:border-emerald-500/20"
    },
    {
      title: "True Sandbox Local Room DB",
      desc: "Uses a highly performant on-device SQLite instance with Room ORM. The app doesn't request the Android internet permission.",
      icon: <CheckCircle2 className="text-emerald-400" size={20} />,
      border: "border-white/10 hover:border-emerald-500/20"
    }
  ];

  const keyFeatures = [
    {
      title: "Double-Title Meta Extraction",
      detail: "Inspects standard app details, plus EXTRA_CONVERSATION_TITLE (for WhatsApp/Telegram groups) and EXTRA_SUB_TEXT for flawless capture."
    },
    {
      title: "Interactive Live Logs Viewer",
      detail: "Provides real-time validation telemetry. Displays precisely which filter rules triggered or bypassed each incoming notification."
    },
    {
      title: "Robust Behavior Profiles",
      detail: "Instruct rules to aggressively Block (cancel alert completely), Silence (disable vibration and sound), or Whitelist to bypass quiet hours."
    },
    {
      title: "No-overhead Battery Safe Profile",
      detail: "Maintains absolute system friendliness. The engine contains zero polling timers, waking only on modern system broadcast cues."
    }
  ];

  return (
    <section id="features" className="py-24 px-4 md:px-8 border-b border-white/10 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto space-y-24">
        
        {/* Solve Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <h2 className="text-xs uppercase tracking-widest font-semibold text-emerald-400">The Problem & Solution</h2>
          <p className="text-3xl sm:text-4xl font-semibold text-white">Why Notification Filter Matters</p>
          <p className="text-zinc-400 font-light text-sm">
            An average smartphone user receives hundreds of unnecessary spam alerts daily, fracturing focus and exposing private text to data vacuums.
          </p>
        </div>

        {/* Problems & Solutions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Left panel: Problems */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-zinc-300 flex items-center gap-2">
              <span className="w-1.5 h-6 bg-red-500 rounded-full" />
              The Inconveniences We Face
            </h3>
            <div className="space-y-4 font-sans">
              {problems.map((prob, i) => (
                <div key={i} className={`p-5 rounded-2xl border ${prob.bg} transition-all`}>
                  <div className="flex gap-4 items-start">
                    <div className="mt-1 p-2 bg-black rounded-xl border border-white/5">
                      {prob.icon}
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-zinc-100">{prob.title}</h4>
                      <p className="text-xs text-zinc-400 mt-1.5 leading-relaxed font-light">{prob.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right panel: Solutions */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-zinc-300 flex items-center gap-2">
              <span className="w-1.5 h-6 bg-emerald-500 rounded-full" />
              How we solve it
            </h3>
            <div className="space-y-4 font-sans">
              {solutions.map((sol, i) => (
                <div key={i} className={`p-5 rounded-2xl border ${sol.border} bg-[#111] hover:bg-zinc-900/40 transition-all`}>
                  <div className="flex gap-4 items-start">
                    <div className="mt-1 p-2 bg-emerald-500/10 text-emerald-400 rounded-xl border border-emerald-500/10">
                      {sol.icon}
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-white">{sol.title}</h4>
                      <p className="text-xs text-zinc-400 mt-1.5 leading-relaxed font-light">{sol.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bento Grid: Key Features List */}
        <div className="space-y-10 pt-10 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-zinc-900 border border-white/10 rounded-full text-xs font-medium text-emerald-400">
                <Sparkles size={12} />
                <span>Feature Showcase</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-semibold text-white">Full Feature Architecture</h3>
            </div>
            <p className="text-xs text-zinc-400 max-w-md font-light leading-relaxed">
              Designed with robust Jetpack Compose guidelines, lightweight database interfaces, and highly performant custom filters logic for Android 10+.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 font-sans">
            {keyFeatures.map((feat, i) => (
              <div key={i} className="p-6 bg-[#111] border border-white/10 hover:border-emerald-500/20 rounded-2xl space-y-2 transition-all">
                <div className="text-[10px] font-mono text-emerald-400">FEATURE 0{i + 1}</div>
                <h4 className="text-sm font-semibold text-zinc-100">{feat.title}</h4>
                <p className="text-xs text-zinc-400 leading-relaxed font-light">{feat.detail}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
