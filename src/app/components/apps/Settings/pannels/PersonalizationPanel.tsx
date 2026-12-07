import { Moon, Folder, Settings, LayoutGrid } from "lucide-react";

const wallpapers = [
  { name: "Emerald", background: "linear-gradient(135deg, #041c23, #34d399)" },
  { name: "Ocean", background: "linear-gradient(135deg, #172554, #3b82f6)" },
  { name: "Purple", background: "linear-gradient(135deg, #2e1065, #a855f7)" },
  { name: "Midnight", background: "linear-gradient(135deg, #0f172a, #64748b)" },
];

const colors = [
  "#34d399",
  "#60a5fa",
  "#a78bfa",
  "#fb7185",
  "#fbbf24",
];

export default function PersonalizationPanel() {
  return (
    <div className="w-full p-8 text-white">
      <h1 className="text-2xl font-medium">Personalization</h1>
      <p className="mt-1 text-sm text-white/50">
        Make Arule OS your own.
      </p>

      <div
        className="my-6 flex aspect-video w-full items-end justify-center rounded-xl border border-white/10 p-4"
        style={{ background: wallpapers[0].background }}>
        <div className="flex items-center gap-5 rounded-xl border border-white/20 bg-black/30 px-5 py-3 backdrop-blur-xl">
          <LayoutGrid size={18} />
          <Folder size={18} />
          <Settings size={18} />
        </div>
      </div>

      <h2 className="mb-3 text-sm font-medium">
        Desktop background
      </h2>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {wallpapers.map(({ name, background }) => (
          <button
            key={name}
            type="button"
            className="group text-left">
            <div
              className="aspect-video rounded-lg border-2 border-transparent transition-colors group-hover:border-emerald-400"
              style={{ background }}/>
            <span className="mt-2 block text-xs text-white/60">
              {name}
            </span>
          </button>
        ))}
      </div>

      <div className="mt-6 divide-y divide-white/10">
        <div className="flex items-center justify-between py-4">
          <h2 className="text-sm">Appearance</h2>

          <button
            type="button"
            className="flex items-center gap-2 rounded-lg bg-white/5 px-4 py-2 text-sm">
            <Moon size={16} />
            Dark
          </button>
        </div>

        <div className="flex items-center justify-between py-4">
          <h2 className="text-sm">Accent color</h2>

          <div className="flex gap-2">
            {colors.map((color) => (
              <button
                key={color}
                type="button"
                aria-label={`Accent color ${color}`}
                className="h-7 w-7 rounded-full transition-transform hover:scale-110"
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}