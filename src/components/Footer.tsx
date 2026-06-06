import React from "react";
import { Github, Folder, Shield, Cloud, Smartphone } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const handleDownloadFake = () => {
    window.open("https://drive.google.com/drive/folders/placeholder-apk-notify-filter-link", "_blank", "noopener,noreferrer");
  };

  return (
    <footer className="bg-[#0a0a0a] border-t border-white/10 py-16 px-4 md:px-8 relative z-10 font-sans">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Main top row grids */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Logo brand (5 cols) */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-zinc-900 flex justify-center items-center text-emerald-400 font-bold border border-white/10">
                NF
              </div>
              <span className="text-lg font-semibold text-white">Notification Filter</span>
            </div>
            
            <p className="text-xs text-zinc-500 max-w-sm font-light leading-relaxed">
              An advanced, highly-customizable Android notification interception, filtering, and silencing engine built with Jetpack Compose, Kotlin, and localized SQLite Room databases.
            </p>

            <div className="flex gap-4 text-zinc-600">
              <span className="text-[10px] font-mono hover:text-zinc-400 transition cursor-pointer flex items-center gap-1.5">
                <Shield size={12} />
                No Internet Permissions
              </span>
              <span className="text-[10px] font-mono hover:text-zinc-400 transition cursor-pointer flex items-center gap-1.5">
                <Cloud size={12} strokeWidth={1.5} />
                Fully Offline DB
              </span>
            </div>
          </div>

          {/* Quick links loops (4 cols) */}
          <div className="md:col-span-4 grid grid-cols-2 gap-4">
            <div className="space-y-3">
              <span className="block text-[10px] font-bold text-zinc-550 font-mono uppercase tracking-widest">Portal Nodes</span>
              <ul className="space-y-2 text-xs text-zinc-400 font-light">
                <li><a href="#features" className="hover:text-emerald-400 transition">Value Features</a></li>
                <li><a href="#simulator" className="hover:text-emerald-400 transition">Interactive Lab</a></li>
                <li><a href="#installation" className="hover:text-emerald-400 transition">Setup Guide</a></li>
                <li><a href="#changelog" className="hover:text-emerald-400 transition">Blueprint & manual</a></li>
              </ul>
            </div>

            <div className="space-y-3">
              <span className="block text-[10px] font-bold text-zinc-550 font-mono uppercase tracking-widest">Resources</span>
              <ul className="space-y-2 text-xs text-zinc-400 font-light">
                <li><a href="#faq" className="hover:text-emerald-400 transition">FAQ Help</a></li>
                <li><a href="#feedback" className="hover:text-emerald-400 transition">User Survey</a></li>
                <li>
                  <button onClick={handleDownloadFake} className="text-left hover:text-emerald-400 transition cursor-pointer">
                    APK Google Drive
                  </button>
                </li>
              </ul>
            </div>
          </div>

          {/* Legal Compliance information metrics (3 cols) */}
          <div className="md:col-span-3 space-y-3 text-left">
            <span className="block text-[10px] font-bold text-zinc-550 font-mono uppercase tracking-widest">Legal & Privacy Cert</span>
            <p className="text-[11px] text-zinc-650 leading-relaxed font-light">
              This app operations satisfy local Android Sandbox standards. No private keys, clipboard inputs, or text details are buffered or dispatched. Code is open for telemetry audit.
            </p>
          </div>

        </div>

        {/* Bottom row copyrights and metadata details */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px] text-zinc-500 font-mono">
          <p>© {currentYear} Notification Filter Project. All rights reserved locally.</p>
          <div className="flex gap-4">
            <span className="hover:text-zinc-400 transition cursor-pointer">Privacy Documents</span>
            <span>•</span>
            <span className="hover:text-zinc-400 transition cursor-pointer">Developer Settings</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
