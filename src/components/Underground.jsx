import React from "react";
import { Skull, ExternalLink, AlertTriangle } from "lucide-react";

/**
 * Third-party destinations only — XP-Bird does not host or distribute files.
 * URLs are entered as requested; availability and legality vary by region.
 */
const OUTBOUND_LINKS = [
  {
    id: "unlocksteam",
    label: "UnlockSteam",
    description: "Third-party Steam-related site (verify authenticity before use).",
    href: "https://unlocksteam.com/",
    accent: "from-amber-500/20 to-orange-600/5",
    border: "border-amber-500/25",
    chip: "text-amber-400",
  },
  {
    id: "fitgirl",
    label: "FitGirl Repacks",
    description: "Official repack blog — large installers, read each post’s notes.",
    href: "https://fitgirl-repacks.site/",
    accent: "from-emerald-500/15 to-teal-900/10",
    border: "border-emerald-500/25",
    chip: "text-emerald-400",
  },
  {
    id: "piratebay",
    label: "The Pirate Bay",
    description: "Public torrent index — blocked in many regions; use only where lawful.",
    href: "https://thepiratebay.org/",
    accent: "from-red-600/20 to-red-950/20",
    border: "border-red-500/30",
    chip: "text-red-400",
  },
];

const Underground = () => {
  return (
    <div className="mx-auto mt-8 max-w-4xl animate-fade-in px-2 sm:px-4">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex items-start gap-4">
          <Skull className="mt-1 shrink-0 animate-pulse text-red-500" size={36} />
          <div>
            <h3 className="font-orbitron text-2xl font-bold uppercase italic tracking-widest text-red-500">
              The Underground
            </h3>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-500">
              Outbound links only. XP-Bird does not host downloads, bypass DRM, or endorse any
              specific source. You are responsible for local laws, antivirus hygiene, and verifying
              URLs before you leave this app.
            </p>
          </div>
        </div>
      </div>

      <div
        role="note"
        className="mb-8 flex gap-3 rounded-2xl border border-red-500/25 bg-red-950/20 p-4 text-sm text-red-100/90"
      >
        <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-red-400" aria-hidden />
        <p>
          These sites are independent of XP-Bird. Malware, scams, and region blocks are common in
          this category — use a VPN or legal storefronts when that is the safer option.
        </p>
      </div>

      <ul className="grid gap-5 sm:grid-cols-1 md:grid-cols-3">
        {OUTBOUND_LINKS.map((site) => (
          <li key={site.id}>
            <a
              href={site.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex h-full flex-col rounded-2xl border bg-gradient-to-b p-6 shadow-[0_0_30px_rgba(0,0,0,0.35)] transition hover:brightness-110 ${site.border} ${site.accent}`}
            >
              <span
                className={`inline-flex w-fit items-center gap-1 rounded-full border border-white/10 bg-black/40 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${site.chip}`}
              >
                External
              </span>
              <span className="mt-4 font-display text-lg font-bold text-white">{site.label}</span>
              <p className="mt-2 flex-1 text-xs leading-relaxed text-zinc-400">{site.description}</p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white">
                Open site
                <ExternalLink size={16} className="opacity-80" />
              </span>
              <span className="mt-1 break-all font-mono text-[10px] text-zinc-600">{site.href}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Underground;
