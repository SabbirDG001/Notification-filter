import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";
import { TESTIMONIALS_DATA } from "../data";

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevTestimonial = () => {
    setCurrentIndex(prev => (prev === 0 ? TESTIMONIALS_DATA.length - 1 : prev - 1));
  };

  const nextTestimonial = () => {
    setCurrentIndex(prev => (prev === TESTIMONIALS_DATA.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="py-24 px-4 md:px-8 border-b border-white/10 bg-[#0a0a0a] overflow-hidden relative font-sans">
      
      <div className="max-w-4xl mx-auto space-y-12">
        {/* Header section structure */}
        <div className="text-center space-y-3">
          <span className="text-xs uppercase tracking-widest font-semibold text-emerald-400">User Testimonials</span>
          <h2 className="text-3xl font-semibold text-white">Loved by Builders</h2>
          <p className="text-xs sm:text-sm text-zinc-500 max-w-lg mx-auto">See how other professionals, builders, and developers regained focus using Notification Filter.</p>
        </div>

        {/* Dynamic sliding cards */}
        <div className="relative bg-[#111] border border-white/10 rounded-3xl p-8 sm:p-12 shadow-xl">
          <Quote className="absolute right-8 top-8 text-neutral-900" size={80} strokeWidth={1} />
          
          <div className="space-y-6 relative z-10">
            {/* Stars rendering */}
            <div className="flex gap-1">
              {[...Array(TESTIMONIALS_DATA[currentIndex].stars)].map((_, i) => (
                <Star key={i} size={14} className="fill-emerald-500 text-emerald-500" />
              ))}
            </div>

            {/* Testimonials Quote string */}
            <p className="text-zinc-200 text-base sm:text-lg italic font-light leading-relaxed">
              "{TESTIMONIALS_DATA[currentIndex].content}"
            </p>

            {/* User credit bio profile info */}
            <div className="flex items-center gap-4 pt-4 border-t border-white/5">
              <div className={`w-10 h-10 rounded-full border border-white/10 flex justify-center items-center font-bold text-sm ${TESTIMONIALS_DATA[currentIndex].avatarBg}`}>
                {TESTIMONIALS_DATA[currentIndex].name[0]}
              </div>
              <div>
                <span className="block text-sm font-semibold text-white">{TESTIMONIALS_DATA[currentIndex].name}</span>
                <span className="block text-xs text-zinc-505">{TESTIMONIALS_DATA[currentIndex].role}</span>
              </div>
            </div>
          </div>

          {/* Buttons Navigation logic controls */}
          <div className="absolute right-6 bottom-6 flex gap-2">
            <button
              onClick={prevTestimonial}
              className="p-2 bg-black hover:bg-zinc-900 border border-white/10 text-zinc-400 hover:text-white rounded-lg transition-all active:scale-95 cursor-pointer"
              title="Previous testimony"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              onClick={nextTestimonial}
              className="p-2 bg-black hover:bg-zinc-900 border border-white/10 text-zinc-400 hover:text-white rounded-lg transition-all active:scale-95 cursor-pointer"
              title="Next testimony"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

        {/* Sliding dot indicators */}
        <div className="flex justify-center gap-2 font-sans">
          {TESTIMONIALS_DATA.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`w-2 h-2 rounded-full transition-all duration-300 cursor-pointer ${
                currentIndex === idx ? "bg-emerald-400 w-6" : "bg-neutral-800 hover:bg-neutral-700"
              }`}
              title={`View slide ${idx + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
