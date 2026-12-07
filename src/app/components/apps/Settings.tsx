import {
  House,
  Monitor,
  Palette,
  Wifi,
  Bluetooth,
  Volume2,
  ShieldCheck,
  Info,
  UserRound,
  ChevronRight,
} from "lucide-react";

const categories = [
  {
    id: "system",
    name: "System",
    description: "Display and preferences",
    icon: Monitor,
  },
  {
    id: "personalization",
    name: "Personalization",
    description: "Wallpaper and appearance",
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
    description: "Connected devices",
    icon: Bluetooth,
  },
  {
    id: "sound",
    name: "Sound",
    description: "Audio and volume",
    icon: Volume2,
  },
  {
    id: "privacy",
    name: "Privacy & security",
    description: "Permissions and security",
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
    <div className="flex h-full w-full min-h-0 overflow-hidden text-white">
      <aside className="flex w-56 shrink-0 flex-col overflow-y-auto border-r border-white/10 bg-white/[0.02]">

        <div className="flex items-center gap-3 px-5 py-6">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10">
            <UserRound size={23} strokeWidth={1.5} />
          </div>

          <div>
            <h2 className="text-sm font-medium">User</h2>
            <p className="text-xs text-white/40">
              Local account
            </p>
          </div>
        </div>

        <nav className="flex flex-col gap-1">
          <button
            type="button"
            className="flex items-center gap-3 border-l-2 border-emerald-400 bg-emerald-400/10 px-5 py-3.5 text-left text-sm text-emerald-400"
          >
            <House size={18} strokeWidth={1.5} />
            Home
          </button>

          {categories.map(({ id, name, icon: Icon }) => (
            <button
              key={id}
              type="button"
              className="flex items-center gap-3 border-l-2 border-transparent px-5 py-3.5 text-left text-sm text-white/60 transition-colors hover:bg-white/5 hover:text-white"
            >
              <Icon size={18} strokeWidth={1.5} className="shrink-0" />
              <span className="truncate">{name}</span>
            </button>
          ))}
        </nav>

      </aside>

      <section className="min-w-0 flex-1 overflow-y-auto">
        <div className="px-8 py-6">
          <h1 className="text-2xl font-medium">Settings</h1>
          <p className="mt-2 text-sm text-white/40">
            Manage your Arule OS experience.
          </p>
        </div>

        <div className="divide-y divide-white/5">
          {categories.map(({ id, name, description, icon: Icon }) => (
            <button
              key={id}
              type="button"
              className="group flex w-full items-center gap-5 px-8 py-5 text-left transition-colors hover:bg-white/5"
            >
              <Icon
                size={23}
                strokeWidth={1.5}
                className="shrink-0 text-white/60 transition-colors group-hover:text-emerald-400"
              />

              <div className="min-w-0 flex-1">
                <h3 className="text-sm font-medium">{name}</h3>
                <p className="mt-1 text-xs text-white/40">
                  {description}
                </p>
              </div>

              <ChevronRight
                size={18}
                className="shrink-0 text-white/20 group-hover:text-white/60"
              />
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}