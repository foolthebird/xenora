import { Search, ShoppingCart, Menu, LogOut, User, X } from "lucide-react";

const Navbar = ({
  onOpenCart,
  cartCount,
  user,
  onSignOut,
  searchQuery = "",
  onSearchChange,
}) => {
  const hasQuery = searchQuery.trim().length > 0;

  return (
    <header className="glass sticky top-0 z-50 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--xp-signal)]/15 px-4 py-4 sm:px-8">
      <div className="flex min-w-0 flex-1 items-center gap-3 sm:gap-6">
        <button
          type="button"
          className="flex shrink-0 cursor-pointer items-center gap-2 font-orbitron text-xs font-bold text-nexus-blue"
        >
          <Menu size={18} /> <span className="hidden sm:inline">BROWSE</span>
        </button>

        <div className="relative min-w-0 flex-1 md:max-w-lg lg:max-w-xl">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 z-10 -translate-y-1/2 text-gray-500 sm:left-4"
            size={16}
            aria-hidden
          />
          <input
            type="search"
            name="nexus-search"
            value={searchQuery}
            onChange={(e) => onSearchChange?.(e.target.value)}
            placeholder="Search titles, category, price…"
            autoComplete="off"
            aria-label="Search catalog"
            className="w-full rounded-full border border-white/10 bg-white/5 py-2.5 pl-10 pr-10 text-sm transition-all focus:border-nexus-blue/40 focus:outline-none sm:pl-12 sm:pr-11"
          />
          {hasQuery ? (
            <button
              type="button"
              onClick={() => onSearchChange?.("")}
              className="absolute right-2 top-1/2 z-10 -translate-y-1/2 rounded-full p-1.5 text-gray-500 transition hover:bg-white/10 hover:text-white"
              aria-label="Clear search"
            >
              <X size={16} />
            </button>
          ) : null}
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
        {user ? (
          <button
            type="button"
            onClick={onSignOut}
            title="Sign out"
            className="flex max-w-[11rem] items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-left transition hover:border-red-500/40 hover:bg-red-500/10 sm:max-w-xs sm:px-4 sm:py-2.5"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-nexus-blue text-xs font-black text-black">
              {user.username?.[0] ?? <User size={14} />}
            </span>
            <span className="hidden min-w-0 flex-1 flex-col sm:flex">
              <span className="truncate text-[10px] font-bold uppercase tracking-wider text-gray-400">
                Account
              </span>
              <span className="truncate text-xs font-semibold text-white">{user.username}</span>
            </span>
            <LogOut size={16} className="shrink-0 text-gray-400 sm:ml-1" aria-hidden />
          </button>
        ) : null}

        <button
          type="button"
          onClick={onOpenCart}
          className="group relative flex cursor-pointer items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 transition hover:border-nexus-blue/40 sm:gap-3 sm:px-5 sm:py-2.5"
        >
          <ShoppingCart
            size={18}
            className="text-gray-400 group-hover:text-nexus-blue"
          />
          <span className="hidden text-xs font-bold uppercase tracking-widest text-gray-300 sm:inline">
            Cart
          </span>
          <span className="rounded-md bg-nexus-blue px-1.5 py-0.5 text-[10px] font-black text-black">
            {cartCount}
          </span>
        </button>
      </div>
    </header>
  );
};

export default Navbar;
