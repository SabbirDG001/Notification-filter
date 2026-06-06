import React, { useState } from "react";
import { FAQ_DATA } from "../data";
import { ChevronDown, HelpCircle, ShieldCheck } from "lucide-react";

export function FAQ() {
  const [openId, setOpenId] = useState<string | null>("faq-1");
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = ["All", "Security", "Configuration", "Troubleshooting", "General"];

  const filteredFaqs = activeCategory === "All"
    ? FAQ_DATA
    : FAQ_DATA.filter(faq => faq.category === activeCategory);

  const toggleFaq = (id: string) => {
    setOpenId(prev => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="py-24 px-4 md:px-8 border-b border-white/10 bg-[#0a0a0a] relative font-sans">

      <div className="max-w-4xl mx-auto space-y-12">
        
        {/* FAQ Header info */}
        <div className="text-center space-y-3">
          <span className="text-xs uppercase tracking-widest font-semibold text-emerald-400">Knowledge Hub</span>
          <h2 className="text-3xl font-semibold text-white">Frequently Answered Queries</h2>
          <p className="text-sm font-light text-zinc-400 max-w-lg mx-auto">
            Everything you need to know about setting up permissions, verifying local databases, and keeping the background listener active.
          </p>
        </div>

        {/* Categories togglers row */}
        <div className="flex flex-wrap justify-center gap-1.5 pb-2">
          {categories.map((cat, i) => (
            <button
              key={i}
              type="button"
              onClick={() => {
                setActiveCategory(cat);
                setOpenId(null);
              }}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-all cursor-pointer ${
                activeCategory === cat
                  ? "bg-[#111] border-white/10 text-white"
                  : "bg-transparent border-transparent text-zinc-500 hover:text-zinc-350"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Accordions container holding faq details */}
        <div className="space-y-3">
          {filteredFaqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className="bg-[#111] border border-white/10 hover:border-white/15 rounded-2xl overflow-hidden transition-all duration-200"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full text-left p-5 flex justify-between items-center gap-4 cursor-pointer"
                >
                  <div className="flex gap-3 items-center text-left">
                    <HelpCircle size={16} className={isOpen ? "text-emerald-400" : "text-zinc-650"} />
                    <span className={`text-sm sm:text-base font-semibold ${isOpen ? "text-white" : "text-zinc-305"}`}>
                      {faq.question}
                    </span>
                  </div>
                  <ChevronDown
                    size={16}
                    className={`text-zinc-500 transition-transform duration-300 shrink-0 ${isOpen ? "rotate-180 text-emerald-400" : ""}`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-zinc-400 font-light leading-relaxed border-t border-white/5 bg-black/40">
                    <p className="mb-2">{faq.answer}</p>
                    <div className="inline-flex items-center gap-1.5 text-[10px] uppercase font-mono tracking-wider text-zinc-650">
                      <span>Category Group:</span>
                      <span className="text-zinc-500 px-1.5 py-0.5 bg-black rounded border border-white/5">{faq.category}</span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
