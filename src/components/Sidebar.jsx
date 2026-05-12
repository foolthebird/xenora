import React from "react";
import {
  Store,
  Gamepad2,
  MessageSquare,
  Skull,
  ChevronRight,
  User as UserIcon,
  LogOut,
} from "lucide-react";

const Sidebar = ({ activeTab, onSelectTab, user, onSignOut }) => {
  const menuItems = [
    { id: "home", label: "Store Front", icon: <Store size={20} /> },
    { id: "consoles", label: "Hardware", icon: <Gamepad2 size={20} /> },
    { id: "chat", label: "Nexus Chat", icon: <MessageSquare size={20} /> },
    {
      id: "underground",
      label: "Underground",
      icon: <Skull size={20} />,
      color: "text-red-500",
    },
  ];

  return (
    <div className="group fixed inset-y-0 left-0 z-[100] flex">
      <aside className="flex h-full w-0 flex-col overflow-hidden border-r border-white/10 bg-[#0a0a0c]/95 shadow-[20px_0_50px_rgba(0,0,0,0.5)] backdrop-blur-xl transition-all duration-500 ease-in-out group-hover:w-64">
        <h3 className="font-display px-4 pt-6 text-2xl font-black tracking-tighter text-[var(--xp-signal)] italic">
          XP-BIRD
        </h3>

        <nav className="flex-1 space-y-2 overflow-y-auto px-4 pt-4">
          {menuItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              className={`flex w-full items-center gap-4 whitespace-nowrap rounded-xl px-4 py-4 transition-all duration-200 ${
                activeTab === item.id
                  ? "border border-nexus-blue/20 bg-nexus-blue/10 text-nexus-blue"
                  : "text-gray-500 hover:bg-white/5 hover:text-white"
              } ${item.color || ""}`}
            >
              {item.icon}
              <span className="text-sm font-bold uppercase tracking-widest opacity-0 transition-opacity group-hover:opacity-100">
                {item.label}
              </span>
            </button>
          ))}
        </nav>

        <div className="border-t border-white/5 bg-black/20 p-6 opacity-0 transition-opacity delay-200 duration-300 group-hover:opacity-100">
          {user ? (
            <button
              type="button"
              onClick={onSignOut}
              title="Sign out"
              className="flex w-full items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3 text-left transition hover:border-red-500/35 hover:bg-red-500/10"
            >
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-black uppercase shadow-[0_0_15px_rgba(0,242,255,0.2)] transition-all duration-500 ${
                  user
                    ? "bg-nexus-blue text-black"
                    : "border border-white/10 bg-white/5 text-gray-500"
                }`}
              >
                {user.username?.[0] ?? <UserIcon size={18} />}
              </div>
              <div className="min-w-0 flex-1 overflow-hidden">
                <span className="mb-1 block text-[9px] font-black uppercase leading-none tracking-tighter text-gray-500">
                  Signed in — tap to sign out
                </span>
                <span className="block truncate text-xs font-bold uppercase tracking-widest text-white">
                  {user.username}
                </span>
              </div>
              <LogOut size={16} className="shrink-0 text-gray-400" aria-hidden />
            </button>
          ) : (
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-gray-500">
                <UserIcon size={18} />
              </div>
              <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
                <span className="mb-1 text-[9px] font-black uppercase leading-none tracking-tighter text-gray-500">
                  Guest link
                </span>
                <span className="truncate text-xs font-bold uppercase tracking-widest text-white">
                  XP_BIRD_OFFLINE
                </span>
              </div>
            </div>
          )}

          <div className="mt-4 h-[2px] w-full overflow-hidden rounded-full bg-white/5">
            <div
              className={`h-full bg-nexus-blue transition-all duration-1000 ${user ? "w-[65%]" : "w-0"}`}
            />
          </div>
        </div>
      </aside>

      <div className="flex h-full w-1.5 items-center justify-center bg-nexus-blue/20 transition-all duration-300 group-hover:w-0 group-hover:bg-transparent">
        <ChevronRight
          size={12}
          className="animate-pulse text-nexus-blue group-hover:hidden"
        />
      </div>
    </div>
  );
};

export default Sidebar;
