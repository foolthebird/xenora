/**
 * Shared layout for sign-in and sign-up: void background, soft glows, glass panel.
 */
export function AuthScaffold({ title, subtitle, children, footer }) {
  return (
    <div className="relative min-h-svh w-full overflow-x-hidden bg-[var(--xp-void)] font-inter text-stone-100 antialiased">
      <div className="pointer-events-none fixed inset-0 z-[1] xp-grain" aria-hidden />
      <div
        className="pointer-events-none fixed -top-[20%] -right-[15%] z-0 h-[min(70vw,520px)] w-[min(70vw,520px)] rounded-full bg-xp-volt/25 blur-[100px]"
        aria-hidden
      />
      <div
        className="pointer-events-none fixed -bottom-[25%] -left-[20%] z-0 h-[min(65vw,480px)] w-[min(65vw,480px)] rounded-full bg-xp-signal/20 blur-[90px]"
        aria-hidden
      />
      <div className="pointer-events-none fixed left-1/2 top-1/2 z-0 h-[40vmin] w-[40vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-teal-500/10 blur-[80px]" aria-hidden />

      <div className="relative z-10 mx-auto w-full max-w-xl px-4 py-10 sm:max-w-2xl sm:px-8 sm:py-14">
        <div className="animate-fade-in rounded-[1.75rem] border border-white/[0.08] bg-stone-950/45 p-8 shadow-[0_0_0_1px_rgba(255,255,255,0.03),0_25px_80px_-12px_rgba(0,0,0,0.65),0_0_60px_-20px_rgba(167,139,250,0.25)] backdrop-blur-2xl sm:rounded-[2rem] sm:p-10 md:p-12">
          <header className="mb-8 text-center">
            <p className="font-mono-ui text-[10px] font-semibold uppercase tracking-[0.42em] text-xp-signal">
              XP-Bird
            </p>
            <h1 className="mt-3 font-display text-[1.65rem] font-bold leading-tight tracking-tight text-stone-50 sm:text-[1.85rem]">
              {title}
            </h1>
            {subtitle ? (
              <p className="mt-2 text-sm leading-relaxed text-stone-400">{subtitle}</p>
            ) : null}
          </header>

          {children}

          {footer ? <footer className="mt-8 border-t border-white/[0.06] pt-6 text-center">{footer}</footer> : null}
        </div>
      </div>
    </div>
  );
}
