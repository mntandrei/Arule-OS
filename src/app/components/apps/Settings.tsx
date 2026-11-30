import {House, Monitor, Palette, Wifi,  Bluetooth, Volume2, ShieldCheck, Info, Search, UserRound, ChevronRight} from "lucide-react";

const categories = [
  {
    id: "system",
    name: "System",
    description: "Display and system preferences",
    icon: Monitor,
  },
  {
    id: "personalization",
    name: "Personalization",
    description: "Background, themes and colors",
    icon: Palette,
  },
  {
    id: "network",
    name: "Network & Internet",
    description: "Wi-Fi and connections",
    icon: Wifi,
  },
  {
    id: "bluetooth",
    name: "Bluetooth & devices",
    description: "Manage connected devices",
    icon: Bluetooth,
  },
  {
    id: "sound",
    name: "Sound",
    description: "Volume and audio settings",
    icon: Volume2,
  },
  {
    id: "privacy",
    name: "Privacy & security",
    description: "Permissions and privacy",
    icon: ShieldCheck,
  },
  {
    id: "about",
    name: "About",
    description: "System information",
    icon: Info,
  },
];

export default function Settings() {
  return (
    <div className="flex h-full min-h-0 gap-4 text-white">
      <aside className="flex w-52 shrink-0 flex-col gap-5 overflow-y-auto border-r border-white/10 pr-4">

        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/10">
            <UserRound size={23} />
          </div>

          <div className="min-w-0">
            <h2 className="truncate text-sm font-medium">
              User
            </h2>
            <p className="text-xs text-white/40">
              Local account
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2.5 focus-within:border-emerald-400/50">
          <Search size={16} className="shrink-0 text-white/40" />

          <input
            type="search"
            aria-label="Find a setting"
            placeholder="Find a setting"
            className="w-full min-w-0 bg-transparent text-xs outline-none placeholder:text-white/40"
          />
        </div>

        <nav
          aria-label="Settings navigation"
          className="flex flex-col gap-1"
        >
          <button
            type="button"
            className="flex items-center gap-3 rounded-lg bg-emerald-500/10 px-3 py-3 text-left text-xs text-emerald-400 transition-colors hover:bg-emerald-500/15"
          >
            <House size={18} />
            Home
          </button>

          {categories.map(({ id, name, icon: Icon }) => (
            <button
              key={id}
              type="button"
              className="flex items-center gap-3 rounded-lg px-3 py-3 text-left text-xs text-white/60 transition-colors hover:bg-white/10 hover:text-emerald-400"
            >
              <Icon size={18} className="shrink-0" />

              <span className="truncate">{name}</span>
            </button>
          ))}
        </nav>

      </aside>

      <section
        aria-label="Settings content"
        className="min-w-0 flex-1 overflow-y-auto pr-2"
      >
        <h1 className="mb-5 text-2xl font-semibold">
          Home
        </h1>

        <div className="mb-6 flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-5">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-emerald-400/20 bg-emerald-500/10">
            <Monitor
              size={28}
              className="text-emerald-400"
            />
          </div>

          <div>
            <h2 className="text-lg font-medium">
              Arule OS
            </h2>

            <p className="text-xs text-white/40">
              Personal workspace
            </p>
          </div>
        </div>

        <h2 className="mb-3 text-sm font-medium text-white/70">
          Settings categories
        </h2>

        <div className="flex flex-col gap-2">
          {categories.map(
            ({ id, name, description, icon: Icon }) => (
              <button
                key={id}
                type="button"
                className="group flex w-full items-center gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-4 text-left transition-all duration-200 hover:border-emerald-400/30 hover:bg-emerald-500/5"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/5 transition-colors group-hover:bg-emerald-500/10">
                  <Icon
                    size={21}
                    className="text-emerald-400"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="text-sm font-medium text-white/90">
                    {name}
                  </h3>

                  <p className="mt-1 text-xs text-white/40">
                    {description}
                  </p>
                </div>

                <ChevronRight
                  size={17}
                  className="shrink-0 text-white/30 transition-all group-hover:translate-x-1 group-hover:text-emerald-400"
                />
              </button>
            )
          )}
        </div>
      </section>
    </div>
  );
}