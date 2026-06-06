import React, { useState, useEffect } from "react";
import { Menu, X, ShieldCheck, Download, Settings, ChevronUp } from "lucide-react";
import { Hero } from "./components/Hero";
import { Features } from "./components/Features";
import { Simulator } from "./components/Simulator";
import { Instructions } from "./components/Instructions";
import { Testimonials } from "./components/Testimonials";
import { Changelog } from "./components/Changelog";
import { Newsletter } from "./components/Newsletter";
import { FAQ } from "./components/FAQ";
import { ContactForm } from "./components/ContactForm";
import { Footer } from "./components/Footer";

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
      setShowScrollTop(window.scrollY > 400);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const triggerGoogleDriveDownload = () => {
    window.open("https://drive.google.com/drive/folders/placeholder-apk-notify-filter-link", "_blank", "noopener,noreferrer");
  };

  const navLinks = [
    { name: "Features", href: "#features" },
    { name: "Interactive Lab", href: "#simulator" },
    { name: "Setup Manual", href: "#installation" },
    { name: "Changelogs", href: "#changelog" },
    { name: "FAQs", href: "#faq" },
    { name: "Feedback", href: "#feedback" }
  ];

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 selection:bg-emerald-500 selection:text-zinc-950 font-sans tracking-tight">
      
      {/* Sticky Top Header Navigation */}
      <nav
        id="main-nav"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-zinc-950/90 backdrop-blur-md border-b border-zinc-900 py-3.5"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex justify-between items-center">
          
          {/* Logo brand anchors */}
          <a href="#" className="flex items-center gap-2.5 focus:outline-none">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/10 flex justify-center items-center text-emerald-400 font-extrabold border border-emerald-500/20 shadow-inner">
              NF
            </div>
            <div className="text-left">
              <span className="block text-base font-bold text-white leading-none">Notification Filter</span>
              <span className="text-[9px] font-mono tracking-widest text-[#10b981] uppercase font-bold">Android Sandbox</span>
            </div>
          </a>

          {/* Large screens links */}
          <div className="hidden lg:flex items-center gap-6 text-xs font-semibold text-zinc-400">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="hover:text-white transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Quick download button */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              onClick={triggerGoogleDriveDownload}
              id="header-download-btn"
              className="inline-flex items-center gap-2 px-4 py-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-700 text-xs text-white font-semibold rounded-xl active:scale-95 transition-all cursor-pointer"
            >
              <Download size={14} className="text-emerald-400" />
              <span>Get APK (Google Drive)</span>
            </button>
          </div>

          {/* Mobile hamburger click toggling */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 bg-zinc-900 border border-zinc-800 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition cursor-pointer"
            aria-label="Toggle menu"
            id="mobile-menu-toggle"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile menu modal overlay */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-zinc-950 border-b border-zinc-900 px-6 py-6 absolute top-full left-0 right-0 space-y-4 animate-in fade-in-20 duration-200">
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2.5 text-sm font-semibold text-zinc-400 hover:text-white border-b border-zinc-900/60 leading-none"
                >
                  {link.name}
                </a>
              ))}
            </div>
            
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                triggerGoogleDriveDownload();
              }}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 text-sm font-bold rounded-xl shadow-lg transition cursor-pointer"
            >
              <Download size={16} />
              <span>Download Signed APK</span>
            </button>
          </div>
        )}
      </nav>

      {/* Main Page Columns Sections */}
      <main className="relative">
        <Hero />
        <Features />
        <Simulator />
        <Instructions />
        <Testimonials />
        <Changelog />
        <Newsletter />
        <FAQ />
        <ContactForm />
      </main>

      <Footer />

      {/* Floating Scroll Top controller */}
      {showScrollTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-6 right-6 z-40 p-3 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 rounded-xl shadow-xl hover:shadow-emerald-500/10 active:scale-95 transition cursor-pointer"
          aria-label="Scroll to top"
          title="Scroll to top"
        >
          <ChevronUp size={18} />
        </button>
      )}

    </div>
  );
}
