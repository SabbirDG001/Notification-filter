import React, { useState } from "react";
import { Download, CheckCircle, ShieldAlert, BookOpen, ChevronRight, Play, Smartphone } from "lucide-react";

export function Instructions() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      title: "1. Download the Sideload APK Node",
      desc: "Tap on the high-prominence 'Download Latest APK' button to retrieve the compiled signed package securely hosted on Google Drive. The APK weighs less than 4.5 MB, with zero external resources bundled.",
      icon: <Download className="text-emerald-400" size={18} />,
      warning: "Ensure your download is initiated directly from our official Drive directory link to stay safe from modified files."
    },
    {
      title: "2. Allow APK Installs (Sideload)",
      desc: "Since this application is compiled as an open-source sideload, select 'Allow installs from unknown sources' inside your browser settings (Chrome/Firefox/Brave) or your native Android file manager settings when prompted.",
      icon: <ShieldAlert className="text-amber-400" size={18} />,
      warning: "Android classifies manual package sideloads as 'Unknown sources' by default. Since we don't request network permissions, your local safety metrics are fully maintained."
    },
    {
      title: "3. Grant Notification Listener Access",
      desc: "Upon booting the application, you'll be prompted to navigate to system settings and toggling 'Notification Filter' to True. This mounts the necessary BIND_NOTIFICATION_LISTENER_SERVICE permission natively.",
      icon: <BookOpen className="text-emerald-400" size={18} />,
      warning: "Crucial Step: The app cannot intercept, silence, or process any notification blocks until this high-privilege accessibility system binder is granted."
    },
    {
      title: "4. Register Rules & Live Simulation",
      desc: "Select the specific app packages (e.g. com.whatsapp), input targeted keywords split by commas if you want multiple words inside a single register, and hit Save. The app immediately registers them in the local SQLite database.",
      icon: <CheckCircle className="text-indigo-400" size={18} />,
      warning: "Tip: Use the interactive test button to assure yourself that custom regex/contains rules scan accurately before closing."
    }
  ];

  return (
    <section id="installation" className="py-24 px-4 md:px-8 border-b border-white/10 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Column Text / Steps Navigator */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-zinc-900 border border-white/10 rounded-full text-xs font-semibold text-emerald-400">
              <BookOpen size={12} />
              <span>Step-by-Step Installation</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-semibold text-white">Simple Setup Guide</h2>
          </div>
          <p className="text-zinc-400 font-light text-sm leading-relaxed">
            Follow this clear step-by-step user manual designed for users of all technical skill levels. Let's configure the background intercept engine correctly in under two minutes.
          </p>

          <div className="space-y-2 font-sans-serif">
            {steps.map((step, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveStep(idx)}
                className={`w-full text-left p-4 rounded-xl border transition-all flex items-center justify-between gap-4 cursor-pointer ${
                  activeStep === idx
                    ? "bg-[#111] border-white/15 text-white"
                    : "bg-transparent border-transparent text-zinc-500 hover:text-zinc-300"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`p-1.5 rounded-lg border ${
                    activeStep === idx ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400" : "bg-black border-white/5"
                  }`}>
                    {step.icon}
                  </div>
                  <span className="text-sm font-semibold">{step.title}</span>
                </div>
                <ChevronRight size={14} className={`transition-transform duration-200 ${activeStep === idx ? "rotate-90 text-emerald-400" : "text-zinc-700"}`} />
              </button>
            ))}
          </div>
        </div>

        {/* Right Column Step Explanations Details Card */}
        <div className="lg:col-span-7">
          <div className="bg-[#111] border border-white/10 rounded-3xl p-6 sm:p-8 space-y-6 relative overflow-hidden">
            
            <div className="flex justify-between items-center text-[10px] text-zinc-500 font-mono tracking-wider">
              <span>ACTIVE USER MANUAL STAGE</span>
              <span className="text-emerald-400 font-bold">STAGE 0{activeStep + 1} OF 04</span>
            </div>

            <div className="space-y-4">
              <h3 className="text-2xl font-semibold text-white leading-tight">
                {steps[activeStep].title}
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed font-light">
                {steps[activeStep].desc}
              </p>
            </div>

            {/* Warn or Tip banner */}
            <div className="p-4 bg-black border border-white/5 rounded-2xl flex gap-3 items-start font-sans">
              <div className="mt-0.5 p-1 bg-amber-500/10 text-amber-500 border border-amber-500/20 rounded">
                <ShieldAlert size={14} />
              </div>
              <div>
                <span className="block text-[10px] font-bold text-amber-500 uppercase tracking-wider mb-0.5 font-mono">ADVICE:</span>
                <p className="text-xs text-zinc-500 leading-relaxed font-normal">
                  {steps[activeStep].warning}
                </p>
              </div>
            </div>

            {/* Aesthetic visualization layout representing current step in a mobile console view */}
            <div className="pt-4 border-t border-white/5">
              <span className="block text-[10px] font-semibold text-zinc-500 font-mono uppercase tracking-widest mb-3">Mobile Instruction Visuals</span>
              
              {activeStep === 0 && (
                <div className="p-4 bg-black rounded-xl border border-white/5 flex items-center justify-between text-xs font-mono">
                  <div className="flex gap-2.5 items-center">
                    <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex justify-center items-center text-emerald-400 font-bold">APK</div>
                    <div>
                      <span className="block text-zinc-200 font-semibold text-[11px]">notification-filter-v1.1.2.apk</span>
                      <span className="text-zinc-650 block text-[10px]">4.2 MB • Verified Signature</span>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 text-[9px] uppercase font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/10 rounded-full">Secure Host</span>
                </div>
              )}

              {activeStep === 1 && (
                <div className="p-4 bg-black rounded-xl border border-white/5 space-y-2.5 text-xs font-sans">
                  <div className="flex justify-between items-center pb-2 border-b border-neutral-900">
                    <span className="text-zinc-400 font-semibold font-mono text-[10px]">Install Security Warning</span>
                    <span className="text-amber-500 text-[10px] font-bold">PENDING APPROVAL</span>
                  </div>
                  <div className="text-zinc-500 text-[11px] font-light">
                    "For your security, your phone is not allowed to install unknown apps from this source."
                  </div>
                  <div className="flex justify-end gap-2 text-[10px]">
                    <span className="px-2 py-1 text-zinc-500">Cancel</span>
                    <span className="px-2.5 py-1 bg-emerald-600 text-white font-semibold rounded">Settings & Allow</span>
                  </div>
                </div>
              )}

              {activeStep === 2 && (
                <div className="p-4 bg-black rounded-xl border border-white/5 space-y-2 text-xs font-sans">
                  <div className="flex justify-between items-center text-[10px] text-zinc-500 font-mono">
                    <span>Android Settings ➡️ Notification Access</span>
                  </div>
                  <div className="flex justify-between items-center p-2 bg-neutral-900/60 rounded-lg">
                    <div className="flex gap-2 items-center">
                      <div className="w-5 h-5 bg-emerald-500 rounded" />
                      <span className="text-zinc-200 font-semibold">Notification Filter (Kotlin)</span>
                    </div>
                    <div className="w-8 h-4 bg-emerald-600 rounded-full relative flex items-center justify-end px-0.5">
                      <div className="w-3 h-3 bg-white rounded-full" />
                    </div>
                  </div>
                </div>
              )}

              {activeStep === 3 && (
                <div className="p-4 bg-black rounded-xl border border-white/5 text-xs font-mono space-y-1">
                  <span className="text-emerald-400 text-[11px] font-bold">✓ SQLite local DB connection established successfully</span>
                  <p className="text-zinc-500 text-[10px]">↳ Generated rule hash for 'bitcoin' block behavior</p>
                  <p className="text-zinc-500 text-[10px]">↳ Self-Recovery rebind routine successfully loaded.</p>
                </div>
              )}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
