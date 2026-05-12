import React from "react";
import { Skull, X } from "lucide-react";

export function UndergroundWarningModal({ open, onCancel, onConfirm }) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[220] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="underground-warning-title"
      aria-describedby="underground-warning-desc"
    >
      <button
        type="button"
        className="absolute inset-0 bg-black/75 backdrop-blur-sm"
        aria-label="Close dialog backdrop"
        onClick={onCancel}
      />
      <div className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl border border-red-500/30 bg-[#0c0a0a] shadow-[0_0_60px_rgba(239,68,68,0.2)]">
        <div className="flex items-start justify-between gap-4 border-b border-red-500/20 p-5 sm:p-6">
          <div className="flex items-start gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-500/15 text-red-400">
              <Skull size={22} />
            </span>
            <div>
              <h2
                id="underground-warning-title"
                className="font-display text-lg font-bold text-white sm:text-xl"
              >
                Enter the Underground?
              </h2>
              <p id="underground-warning-desc" className="mt-2 text-sm leading-relaxed text-zinc-400">
                This section only lists <strong className="text-zinc-300">external links</strong>{" "}
                (UnlockSteam, FitGirl Repacks, The Pirate Bay). XP-Bird does not control those
                sites. You may encounter adult ads, aggressive redirects, or files that violate
                copyright or local law. Continue only if you accept full responsibility.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onCancel}
            className="shrink-0 rounded-lg p-2 text-zinc-500 transition hover:bg-white/5 hover:text-white"
            aria-label="Close"
          >
            <X size={20} />
          </button>
        </div>
        <div className="flex flex-col-reverse gap-2 p-5 sm:flex-row sm:justify-end sm:gap-3 sm:p-6">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-xl border border-white/15 px-4 py-3 text-sm font-semibold text-zinc-300 transition hover:bg-white/5"
          >
            Stay on current page
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="rounded-xl bg-red-600 px-4 py-3 text-sm font-bold uppercase tracking-wide text-white shadow-lg shadow-red-900/40 transition hover:bg-red-500"
          >
            I understand — open Underground
          </button>
        </div>
      </div>
    </div>
  );
}
