import { Monitor } from "lucide-react";

const displaySettings = [
  { name: "Display resolution", options: ["1920 × 1080", "2560 × 1440", "3840 × 2160"] },
  { name: "Display scale", options: ["100%", "125%", "150%"] },
  { name: "Refresh rate", options: ["60 Hz", "120 Hz", "144 Hz"] },
  { name: "Orientation", options: ["Landscape", "Portrait"] },
];

export default function SystemPanel() {
  return (
    <div className="w-full p-8 text-white">
      <h1 className="text-2xl font-medium">System</h1>
      <p className="mt-1 text-sm text-white/50">
        Manage your display and system preferences.
      </p>

      <div className="my-6 flex items-center gap-4 rounded-xl bg-white/5 p-5">
        <Monitor size={40} strokeWidth={1.5}
          className="text-emerald-400"/>

        <div>
          <h2 className="text-sm font-medium">Primary display</h2>
          <p className="text-xs text-white/50">Desktop display</p>
        </div>
      </div>

      <div className="divide-y divide-white/10">
        {displaySettings.map(({ name, options }) => (
          <label
            key={name}
            className="flex items-center justify-between gap-4 py-4">
            <span className="text-sm">{name}</span>

            <select className="rounded-lg border border-white/10 bg-[#151b25] px-3 py-2 text-sm outline-none focus:border-emerald-400">
              {options.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </label>
        ))}
      </div>
    </div>
  );
}