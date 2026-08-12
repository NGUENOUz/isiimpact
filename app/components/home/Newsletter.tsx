"use client";

import { useState } from "react";
import { Send } from "lucide-react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  return (
    <section className="py-16 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-gray-900 via-gray-900 to-[#1a0304] rounded-3xl px-8 sm:px-12 py-12 flex flex-col sm:flex-row items-center justify-between gap-8 relative overflow-hidden">
          {/* Decorative red circle */}
          <div
            className="absolute -top-10 -right-10 rounded-full bg-[#E30613] opacity-10 pointer-events-none"
            style={{ width: 260, height: 260 }}
          />
          <div
            className="absolute -bottom-16 -left-10 rounded-full bg-[#E30613] opacity-5 pointer-events-none"
            style={{ width: 200, height: 200 }}
          />

          {/* Icon + Text */}
          <div className="flex items-center gap-5 z-10">
            <div className="w-14 h-14 rounded-full bg-[#E30613] flex items-center justify-center shrink-0 shadow-lg">
              <Send className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-black text-white">
                Restez inspiré. Recevez nos conseils &amp; actualités.
              </h3>
              <p className="text-gray-400 text-sm mt-1">
                Inscrivez-vous à notre newsletter et ne manquez rien.
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="z-10 shrink-0 w-full sm:w-auto">
            {submitted ? (
              <div className="bg-green-500/20 border border-green-500/30 text-green-400 rounded-xl px-6 py-3 text-sm font-medium text-center">
                ✓ Merci ! Vous êtes bien inscrit(e).
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Votre adresse e-mail"
                  className="bg-white/10 border border-white/20 text-white placeholder-gray-500 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#E30613] transition-colors min-w-0 w-64"
                />
                <button
                  type="submit"
                  className="bg-[#E30613] hover:bg-[#c0040f] text-white px-5 py-3 rounded-lg font-bold text-sm transition-colors shrink-0"
                >
                  S'abonner
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
