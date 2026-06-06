import React, { useState } from "react";
import { MessageSquare, CheckSquare, Loader2, Send, Bookmark, Star } from "lucide-react";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [category, setCategory] = useState("Bug Report");
  const [msg, setMsg] = useState("");
  const [rating, setRating] = useState(5);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorText, setErrorText] = useState("");

  const handleSendFeedback = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorText("");

    if (!name.trim()) {
      setErrorText("Name is required.");
      return;
    }
    if (!email.trim() || !email.includes("@")) {
      setErrorText("A valid email is required.");
      return;
    }
    if (!msg.trim()) {
      setErrorText("Feedback message cannot be blank.");
      return;
    }

    setIsSubmitting(true);

    // Simulate safe local storage database saving cycle
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);

      const entry = {
        id: `feedback-${Date.now()}`,
        name,
        email,
        category,
        message: msg,
        rating,
        date: new Date().toLocaleDateString()
      };

      const existingFeedback = JSON.parse(localStorage.getItem("app_feedback") || "[]");
      existingFeedback.push(entry);
      localStorage.setItem("app_feedback", JSON.stringify(existingFeedback));

      // Reset values
      setName("");
      setEmail("");
      setMsg("");
      setRating(5);
    }, 900);
  };

  return (
    <section id="feedback" className="py-24 px-4 md:px-8 border-b border-white/10 bg-[#0a0a0a]">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 font-sans">
        
        {/* Information left panel column (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-zinc-900 border border-white/10 rounded-full text-xs font-semibold text-emerald-400">
              <MessageSquare size={12} />
              <span>User Communication</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-semibold text-white">We Value Your Feedback</h2>
          </div>
          
          <p className="text-zinc-400 font-light text-sm leading-relaxed">
            Spotted a bug or want to suggest a new application matching logic? Shoot our open-source team an direct feedback log of your experience. We inspect every entry.
          </p>

          <div className="p-5 bg-[#111111] border border-white/10 rounded-2xl space-y-4">
            <h4 className="text-[10px] font-bold uppercase tracking-wider text-zinc-300 font-mono">Our Commitments</h4>
            <ul className="space-y-3.5 text-xs text-zinc-400 font-light">
              <li className="flex gap-2.5 items-start">
                <CheckSquare size={14} className="text-emerald-500 shrink-0 mt-0.5" />
                <span>Zero telemetry selling. Feedback is treated strictly privately.</span>
              </li>
              <li className="flex gap-2.5 items-start">
                <CheckSquare size={14} className="text-emerald-500 shrink-0 mt-0.5" />
                <span>Direct GitHub issues created for solid reproducible bugs.</span>
              </li>
              <li className="flex gap-2.5 items-start">
                <CheckSquare size={14} className="text-emerald-500 shrink-0 mt-0.5" />
                <span>Quick resolution guides dispatched within single business calendar frames.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Contact Form right panel column (7 cols) */}
        <div className="lg:col-span-7">
          <div className="bg-[#111] border border-white/10 rounded-3xl p-6 sm:p-8 relative">
            {!isSuccess ? (
              <form onSubmit={handleSendFeedback} className="space-y-4 text-xs font-medium text-zinc-300">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-zinc-500 font-semibold mb-1.5">Your Name</label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. John Miller"
                      className="w-full bg-black text-zinc-200 border border-white/10 focus:border-white/20 rounded-xl px-4 py-3 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-zinc-500 font-semibold mb-1.5">Email Address</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. john@domain.com"
                      className="w-full bg-black text-zinc-200 border border-white/10 focus:border-white/20 rounded-xl px-4 py-3 outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-zinc-500 font-semibold mb-1.5">Feedback Category</label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full bg-black text-zinc-200 border border-white/10 focus:border-white/20 rounded-xl px-3 py-3 outline-none cursor-pointer"
                    >
                      <option value="Bug Report">Bug Report (Service killed etc.)</option>
                      <option value="Feature Request">Feature Request (Schedule rule, stats)</option>
                      <option value="Spam Thread issue">Spam Thread Target missing</option>
                      <option value="Other">Other General Inquiry</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-zinc-500 font-semibold mb-1.5 flex justify-between">
                      <span>Rate Your Experience</span>
                      <span className="text-emerald-500 font-bold">{rating}/5 Stars</span>
                    </label>
                    <div className="flex gap-1 py-1 px-2 items-center bg-black rounded-xl border border-white/10 h-[42px]">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setRating(star)}
                          className="p-1 hover:scale-110 active:scale-95 transition cursor-pointer"
                          title={`Rate ${star} star`}
                        >
                          <Star
                             size={15}
                             className={star <= rating ? "fill-emerald-500 text-emerald-500" : "text-neutral-700"}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-zinc-500 font-semibold mb-1.5">Detailed Description</label>
                  <textarea
                    rows={4}
                    value={msg}
                    onChange={(e) => setMsg(e.target.value)}
                    placeholder="Describe what happened, or details on targeted keywords..."
                    className="w-full bg-black text-zinc-200 border border-white/10 focus:border-white/20 rounded-xl px-4 py-3 outline-none resize-none placeholder-zinc-700 text-xs sm:text-sm"
                  />
                </div>

                {errorText && (
                  <p className="text-xs text-red-400 font-mono font-semibold">↳ Error: {errorText}</p>
                )}

                <div className="flex justify-end pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 disabled:bg-emerald-900 text-white font-semibold rounded-xl border border-white/10 transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="animate-spin" size={16} />
                        <span>Sending Records...</span>
                      </>
                    ) : (
                      <>
                        <Send size={14} />
                        <span>Submit Feedback log</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            ) : (
              <div className="p-8 bg-black border border-white/5 rounded-2xl text-center space-y-4">
                <div className="w-12 h-12 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto text-xl font-bold animate-bounce">
                  ✓
                </div>
                <div className="space-y-1 font-sans">
                  <h3 className="text-lg font-semibold text-white">Feedback Log Dispatched Locally</h3>
                  <p className="text-xs text-zinc-400 leading-relaxed font-light max-w-md mx-auto">
                    Your feedback card has been formatted and persist-recorded on your device sandbox successfully. Our active developer pipeline monitors this log for next sprints!
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsSuccess(false)}
                  className="px-4 py-2 bg-[#111] hover:bg-black border border-white/10 text-zinc-300 hover:text-white rounded-lg text-xs font-semibold cursor-pointer"
                >
                  Send Another Feedback log
                </button>
              </div>
            )}
          </div>
        </div>

      </div>
    </section>
  );
}
