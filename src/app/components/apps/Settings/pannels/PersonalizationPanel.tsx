import { flushSync } from "react-dom";
import type { MouseEvent } from "react";

import { wallpapers } from "@/app/lib/wallpapers";

import { Moon, Folder, Settings, LayoutGrid, Sun } from "lucide-react";

const colors = [
  "#34d399",
  "#60a5fa",
  "#a78bfa",
  "#ff3131",
  "#fbbf24",
];

type PersonalizationPanelProps = {
  wallpaper: string;
  onWallpaperChange: (id: string) => void;
  isDarkMode: boolean;
  setIsDarkMode: (enabled: boolean) => void;
  accentColor: string;
  setAccentColor: (color: string) => void;
};

export default function PersonalizationPanel({ wallpaper, onWallpaperChange, isDarkMode, setIsDarkMode, accentColor, setAccentColor }: PersonalizationPanelProps) {

  const selectedWallpaper = wallpapers.find((item) => item.id === wallpaper);

  const handleThemeChange = (
  event: MouseEvent<HTMLButtonElement>
) => {
  const root = document.documentElement;

  if (root.classList.contains("os-theme-transition")) return;

  if (
    !document.startViewTransition ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    setIsDarkMode(!isDarkMode);
    return;
  }

  const rect = event.currentTarget.getBoundingClientRect();

  const x = rect.left + rect.width / 2;
  const y = rect.top + rect.height / 2;

  const radius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y)
  );

  root.style.setProperty("--reveal-x", `${x}px`);
  root.style.setProperty("--reveal-y", `${y}px`);
  root.style.setProperty("--reveal-radius", `${radius}px`);

  root.classList.add("os-theme-transition");

  const transition = document.startViewTransition(() => {
    flushSync(() => {
      setIsDarkMode(!isDarkMode);
    });
  });

  void transition.ready.catch(() => {});

  void transition.finished
    .catch(() => {})
    .finally(() => {
      root.classList.remove("os-theme-transition");

      root.style.removeProperty("--reveal-x");
      root.style.removeProperty("--reveal-y");
      root.style.removeProperty("--reveal-radius");
    });
};

  return (
    <div className="w-full p-8 text-white">
      <h1 className="text-2xl font-medium">Personalization</h1>
      <p className="mt-1 text-sm text-white/50">
        Make Arule OS your own.
      </p>

      <div className="my-6 flex aspect-video w-full items-end justify-center rounded-xl border border-[color:var(--os-border)] p-4"
        style={{background: selectedWallpaper?.background ?? "#090d15"}}>
        <div className="flex items-center gap-5 rounded-xl border border-[#ffffff40] bg-black/40 px-5 py-3 text-[#f8fafc] shadow-lg backdrop-blur-xl">
          <LayoutGrid size={18} />
          <Folder size={18} />
          <Settings size={18} />
        </div>
      </div>

      <h2 className="mb-3 text-sm font-medium">
        Desktop background
      </h2>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {wallpapers.map(({ id, name, background }) => (
          <button
            key={id}
            type="button"
            onClick={() => onWallpaperChange(id)}
            aria-pressed={wallpaper === id}
            className="group text-left">
            <div
              className={`aspect-video rounded-lg border-2 transition-colors ${wallpaper === id ? "border-emerald-400" : "border-transparent group-hover:border-emerald-400" }`}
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
            onClick={handleThemeChange}
            className="flex items-center gap-2 rounded-lg bg-[var(--os-hover)] px-4 py-2 text-sm">
            {isDarkMode ? <Moon size={16} /> : <Sun size={16} />}
            {isDarkMode ? "Dark" : "Light"}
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
                aria-pressed={accentColor === color}
                onClick={() => setAccentColor(color)}
                className={`h-7 w-7 rounded-full transition-all hover:scale-110 ${ accentColor === color ? "ring-2 ring-[var(--os-text)] ring-offset-2 ring-offset-[var(--os-surface)]" : ""}`}
                style={{ backgroundColor: color }}/>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}