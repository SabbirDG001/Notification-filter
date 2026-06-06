import React, { useState } from "react";
import { Download, ShieldCheck, Flame, Cpu, ArrowRight, CheckCircle, Smartphone } from "lucide-react";
import { motion } from "motion/react";

export function Hero() {
  const [downloadCount, setDownloadCount] = useState(1280);
  const [hasDownloaded, setHasDownloaded] = useState(false);

  const handleDownload = () => {
    setDownloadCount(prev => prev + 1);
    setHasDownloaded(true);
    // Open in a new tab for Google Drive APK download link
    window.open("https://drive.google.com/drive/folders/placeholder-apk-notify-filter-link", "_blank", "noopener,noreferrer");
  };

  return (
    <section className="relative overflow-hidden pt-32 pb-20 px-4 md:px-8 border-b border-white/10 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Texts and CTA Column */}
        <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/10 border border-emerald-500/10 rounded-full text-xs font-medium text-emerald-400">
            <ShieldCheck size={14} />
            <span>Fully Offline Room DB • No Internet Permissions</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-white leading-tight">
            Stream focus without <span className="text-emerald-500">boundaries.</span>
          </h1>

          <p className="text-zinc-400 max-w-2xl mx-auto lg:mx-0 font-light leading-relaxed">
            Intercept background notifications, silence group-chat noise, and filter promotional channels in real-time. Built natively with <strong>Jetpack Compose</strong> and local SQLite bindings for immediate device privacy.
          </p>

          {/* Sideload APK CTA Button block */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center">
            <button
              onClick={handleDownload}
              id="download-btn-hero"
              className="group w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-xl hover:scale-101 active:scale-98 transition duration-200 cursor-pointer"
            >
              <Download size={20} className="group-hover:translate-y-0.5 transition-transform" />
              <div className="text-left">
                <span className="block text-[10px] font-bold uppercase tracking-widest text-[#a7f3d0] -mb-0.5">Download Signed APK</span>
                <span className="text-sm text-white font-bold">Google Drive Hosted</span>
              </div>
            </button>

            <a
              href="#installation"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 bg-[#111] hover:bg-zinc-900 border border-white/10 text-zinc-300 hover:text-white rounded-xl font-medium transition duration-200"
            >
              First Time? View Guide
              <ArrowRight size={16} />
            </a>
          </div>

          {/* Social Proof Stats */}
          <div className="pt-6 grid grid-cols-3 gap-4 border-t border-white/10 text-left max-w-lg mx-auto lg:mx-0">
            <div>
              <div className="text-2xl font-bold text-white font-mono">{downloadCount.toLocaleString()}+</div>
              <div className="text-xs text-zinc-500 uppercase tracking-widest font-medium">Downloads</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-white font-mono">100%</div>
              <div className="text-xs text-zinc-500 uppercase tracking-widest font-medium">Device Privacy</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-white font-mono">0ms</div>
              <div className="text-xs text-zinc-500 uppercase tracking-widest font-medium">Cloud Latency</div>
            </div>
          </div>
        </div>

        {/* Visual Mockups Column */}
        <div className="lg:col-span-5 relative flex justify-center">
          <div className="relative w-72 sm:w-80 h-[560px] bg-black rounded-[40px] border-[6px] border-zinc-900 p-3 shadow-2xl overflow-hidden">
            {/* Speaker bar */}
            <div className="absolute top-2 left-1/2 -translate-x-1/2 w-28 h-4 bg-zinc-900 rounded-full z-20 flex justify-center items-center">
              <div className="w-12 h-1 bg-[#111] rounded-full" />
            </div>

            {/* Inner Dashboard Mock Screen */}
            <div className="relative h-full w-full bg-[#0a0a0a] rounded-[30px] p-4 flex flex-col justify-between overflow-hidden text-xs">
              {/* Fake Status bar */}
              <div className="flex justify-between items-center text-zinc-500 font-mono text-[10px] pb-2 border-b border-white/10 pt-1 z-10">
                <span>06:47 PM</span>
                <div className="flex gap-1.5 items-center">
                  <span>5G</span>
                  <div className="w-4 h-2 bg-zinc-800 rounded-[2px]" />
                </div>
              </div>

              {/* Dynamic Notification Mock Streams */}
              <div className="flex-1 mt-3 space-y-3 overflow-hidden font-sans">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider">Engine Evaluation</span>
                  <span className="flex items-center gap-1 text-[10px] text-emerald-400 font-semibold">
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                    Active Rebind
                  </span>
                </div>

                {/* Simulated notifications card stack */}
                <div className="space-y-2.5">
                  <div className="p-2.5 bg-[#111] border border-white/10 rounded-xl relative overflow-hidden">
                    <div className="absolute right-2 top-2 px-1 text-[8px] bg-red-500/10 text-red-400 border border-red-500/20 rounded font-medium">
                      BLOCKED
                    </div>
                    <div className="flex gap-1.5 items-center text-zinc-400 font-medium">
                      <div className="w-1.5 h-1.5 bg-red-400 rounded-full" />
                      <span>WhatsApp Group</span>
                    </div>
                    <div className="text-zinc-500 mt-1 line-clamp-1 font-mono text-[10px]">
                      Spam Bot: "Invest in 500% Bitcoin..."
                    </div>
                  </div>

                  <div className="p-2.5 bg-[#111] border border-white/10 rounded-xl relative overflow-hidden">
                    <div className="absolute right-2 top-2 px-1 text-[8px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded font-medium">
                      ALLOWED
                    </div>
                    <div className="flex gap-1.5 items-center text-zinc-400 font-medium col-span-2">
                      <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full" />
                      <span>Urgent: Project Pitch</span>
                    </div>
                    <div className="text-zinc-500 mt-1 line-clamp-1 font-mono text-[10px]">
                      CEO: "Send file by 8pm tomorrow."
                    </div>
                  </div>

                  <div className="p-2.5 bg-[#111] border border-white/10 rounded-xl relative overflow-hidden opacity-70">
                    <div className="absolute right-2 top-2 px-1 text-[8px] bg-zinc-500/10 text-zinc-400 border border-zinc-500/20 rounded font-medium">
                      DEFAULT
                    </div>
                    <div className="flex gap-1.5 items-center text-zinc-400 font-medium">
                      <div className="w-1.5 h-1.5 bg-zinc-500 rounded-full" />
                      <span>Regular Chat</span>
                    </div>
                    <div className="text-zinc-500 mt-1 line-clamp-1 font-mono text-[10px]">
                      Friend: "Let's grab a coffee?"
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom active stats inside device */}
              <div className="mt-auto border-t border-white/10 pt-3 space-y-2">
                <div className="flex justify-between text-zinc-400 text-[10px]">
                  <span>Processed Logs</span>
                  <span className="font-mono text-zinc-300 font-semibold">1,245 Intercepts</span>
                </div>
                <div className="h-1 bg-zinc-800 rounded-full overflow-hidden">
                  <div className="w-3/4 h-full bg-emerald-500" />
                </div>
              </div>
            </div>

            {/* Reflection light banner on phone mock */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent rounded-[35px] pointer-events-none" />
          </div>

          {/* Floating pill indicators */}
          <div className="absolute -top-4 -right-4 bg-zinc-950 border border-white/10 px-3.5 py-2.5 rounded-2xl flex items-center gap-2.5 shadow-xl">
            <div className="p-1 px-1.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded text-[10px] font-bold">100% SECURE</div>
            <span className="text-xs text-zinc-300 font-medium">Self-Managed DB</span>
          </div>

          <div className="absolute bottom-10 -left-6 bg-zinc-950 border border-white/10 px-3.5 py-2.5 rounded-2xl flex items-center gap-2.5 shadow-xl">
            <div className="p-1 px-1.5 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 rounded text-[10px] font-bold">REBIND OK</div>
            <span className="text-xs text-zinc-300 font-medium">Auto Self-Recovery</span>
          </div>
        </div>
      </div>
    </section>
  );
}
