import React, { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Zap } from "lucide-react";

const Gateway = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const user = localStorage.getItem("user");
    if (user) {
      navigate("/app");
    }
  }, [navigate]);

  return (
    <div className="relative min-h-screen overflow-hidden bg-[var(--xp-void)] text-stone-200">
      <div className="xp-grain" aria-hidden />
      <div
        className="pointer-events-none absolute -left-32 top-0 h-[140%] w-[70%] rotate-12 bg-gradient-to-br from-[var(--xp-signal)]/25 via-transparent to-transparent blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute right-0 bottom-0 h-[80%] w-[55%] bg-gradient-to-tl from-[var(--xp-volt)]/20 via-transparent to-transparent blur-3xl"
        aria-hidden
      />

      <div className="relative z-10 flex min-h-screen flex-col lg:flex-row">
        <section className="flex flex-1 flex-col justify-center px-8 py-16 lg:px-16 lg:py-24 text-left">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.35em] text-[var(--xp-signal)]">
            <Zap size={12} className="text-[var(--xp-volt)]" />
            Digital commerce lab
          </div>
          <h1 className="font-display mt-8 text-5xl font-black leading-[0.95] tracking-tight text-white sm:text-6xl lg:text-7xl">
            XP<span className="text-[var(--xp-signal)]">-</span>BIRD
          </h1>
          <p className="mt-6 max-w-md font-mono-ui text-sm leading-relaxed text-stone-400">
            A skewed storefront: trending titles, a hand-built hardware shelf with live web imagery,
            Nexus comms, and Bird Brain—your in-browser guide.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              to="/signin"
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--xp-signal)] px-6 py-3 text-sm font-bold uppercase tracking-widest text-black transition hover:brightness-110"
            >
              Sign in
              <ArrowRight size={18} />
            </Link>
            <Link
              to="/signup"
              className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-bold uppercase tracking-widest text-white transition hover:border-[var(--xp-volt)]/50 hover:bg-white/10"
            >
              Create account
            </Link>
            <Link
              to="/app"
              className="inline-flex items-center justify-center rounded-xl border border-dashed border-stone-600 px-6 py-3 text-sm font-bold uppercase tracking-widest text-stone-400 transition hover:border-[var(--xp-signal)] hover:text-white"
            >
              Guest flight
            </Link>
          </div>
        </section>

        <aside className="relative flex flex-1 items-center justify-center p-8 lg:p-16">
          <div className="relative w-full max-w-md rotate-1 rounded-3xl border border-white/10 bg-zinc-900/40 p-8 shadow-[0_40px_100px_rgba(0,0,0,0.55)] backdrop-blur-md">
            <div className="absolute -right-3 -top-3 h-16 w-16 rounded-2xl bg-[var(--xp-volt)]/30 blur-xl" aria-hidden />
            <p className="font-mono-ui text-[10px] uppercase tracking-[0.4em] text-stone-500">Signal 01</p>
            <p className="font-display mt-4 text-2xl font-bold text-white">No template grid.</p>
            <p className="mt-3 text-sm leading-relaxed text-stone-400">
              Orange signal accents, violet voltage glow, Syne headlines, and monospace telemetry copy—built
              to read more like a zine than a generic SaaS landing.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-3 text-left">
              <div className="rounded-xl border border-white/5 bg-black/30 p-3">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--xp-signal)]">Hardware</p>
                <p className="mt-1 text-xs text-stone-500">Manual rows · CDN photos</p>
              </div>
              <div className="rounded-xl border border-white/5 bg-black/30 p-3">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--xp-volt)]">Bird Brain</p>
                <p className="mt-1 text-xs text-stone-500">Local keyword bot</p>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Gateway;
