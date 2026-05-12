import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function PaginationFooter({ page, pageCount, onPageChange, className = "" }) {
  if (pageCount <= 1) return null;

  const safePage = Math.min(Math.max(1, page), pageCount);

  return (
    <nav
      className={`mt-10 flex flex-wrap items-center justify-center gap-3 ${className}`}
      aria-label="Catalog pagination"
    >
      <button
        type="button"
        disabled={safePage <= 1}
        onClick={() => onPageChange(safePage - 1)}
        className="inline-flex items-center gap-1 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-xs font-bold uppercase tracking-wider text-zinc-300 transition hover:border-nexus-blue/40 hover:text-white disabled:cursor-not-allowed disabled:opacity-35"
      >
        <ChevronLeft size={16} aria-hidden />
        Prev
      </button>
      <span className="font-mono text-xs text-zinc-500">
        Page <span className="text-nexus-blue">{safePage}</span> / {pageCount}
      </span>
      <button
        type="button"
        disabled={safePage >= pageCount}
        onClick={() => onPageChange(safePage + 1)}
        className="inline-flex items-center gap-1 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-xs font-bold uppercase tracking-wider text-zinc-300 transition hover:border-nexus-blue/40 hover:text-white disabled:cursor-not-allowed disabled:opacity-35"
      >
        Next
        <ChevronRight size={16} aria-hidden />
      </button>
    </nav>
  );
}
