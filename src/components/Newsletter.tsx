import React, { useState } from "react";
import { Mail, CheckCircle, Bell, Loader2 } from "lucide-react";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (!email.trim() || !email.includes("@")) {
      setErrorMessage("Please supply a valid email address.");
      return;
    }

    setIsSubmitting(true);

    // Simulate small backend writing delay
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setEmail("");

      // Mock save to local directories for records
      const subscribers = JSON.parse(localStorage.getItem("news_subscribers") || "[]");
      if (!subscribers.includes(email)) {
        subscribers.push(email);
        localStorage.setItem("news_subscribers", JSON.stringify(subscribers));
      }
    }, 800);
  };

  return (
    <section className="py-20 px-4 md:px-8 border-b border-white/10 bg-[#0a0a0a] relative overflow-hidden font-sans">

      <div className="max-w-5xl mx-auto bg-[#111] border border-white/10 rounded-3xl p-8 sm:p-12 relative">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center relative z-10">
          
          {/* Left panel headers detail */}
          <div className="md:col-span-6 space-y-4">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-zinc-900 border border-white/10 rounded-full text-xs font-semibold text-emerald-400">
              <Bell size={12} className="animate-bounce" />
              <span>Stay Synced</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-semibold text-white leading-tight">
              Get Notified of New APK Builds & Features
            </h3>
            <p className="text-zinc-400 font-light text-sm leading-relaxed">
              Subscribe to stay in the loop for security patches, Jetpack Compose UI updates, and rule matching algorithm improvements. No spam, ever.
            </p>
          </div>

          {/* Right panel subscription form */}
          <div className="md:col-span-6">
            {!isSuccess ? (
              <form onSubmit={handleSubscribe} className="space-y-3">
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={18} />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter support email..."
                    className="w-full bg-black text-zinc-200 border border-white/10 focus:border-white/20 pl-12 pr-4 py-3.5 rounded-xl outline-none transition text-sm placeholder-zinc-700"
                    disabled={isSubmitting}
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-500 disabled:bg-emerald-990 text-white font-semibold rounded-xl border border-white/10 transition duration-150 flex justify-center items-center gap-2 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      <span>Subscribing...</span>
                    </>
                  ) : (
                    <span>Become a Subscriber</span>
                  )}
                </button>

                {errorMessage && (
                  <p className="text-xs text-red-400 pl-1 font-mono font-medium">↳ {errorMessage}</p>
                )}
              </form>
            ) : (
              <div className="p-6 bg-black border border-white/10 rounded-2xl flex gap-4 items-start">
                <CheckCircle className="text-emerald-400 mt-0.5 shrink-0" size={20} />
                <div className="space-y-1">
                  <span className="block text-sm font-semibold text-white">Subscription Saved Successfully!</span>
                  <p className="text-xs text-zinc-400 leading-relaxed font-light">
                    Your email has been listed. You'll receive instant notification payloads whenever fresh Android releases compile.
                  </p>
                  <button
                    onClick={() => setIsSuccess(false)}
                    className="text-[11px] text-emerald-400 underline font-semibold mt-2 block cursor-pointer"
                  >
                    Subscribe another email
                  </button>
                </div>
              </div>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
