import {ShieldCheck, MapPin, Camera, Mic, Bell, Activity} from "lucide-react";

const permissions = [
  {
    name: "Location",
    description: "Allow access to your location",
    icon: MapPin,
    enabled: false,
  },
  {
    name: "Camera",
    description: "Allow camera access",
    icon: Camera,
    enabled: false,
  },
  {
    name: "Microphone",
    description: "Allow microphone access",
    icon: Mic,
    enabled: true,
  },
  {
    name: "Notifications",
    description: "Allow application notifications",
    icon: Bell,
    enabled: true,
  },
  {
    name: "Diagnostics",
    description: "Share diagnostic information",
    icon: Activity,
    enabled: false,
  },
];

export default function PrivacyPanel() {
  return (
    <div className="w-full p-8 text-white">
      <h1 className="text-2xl font-medium">
        Privacy & security
      </h1>

      <p className="mt-1 text-sm text-white/50">
        Manage your privacy and application permissions.
      </p>

      <div className="my-6 flex items-center gap-4 rounded-xl bg-white/5 p-5">
        <ShieldCheck size={36} className="text-emerald-400" />

        <div>
          <h2 className="text-sm font-medium">
            Privacy controls
          </h2>

          <p className="mt-1 text-xs text-white/50">
            Manage application permissions.
          </p>
        </div>
      </div>

      <h2 className="mb-2 text-sm font-medium text-white/70">
        Application permissions
      </h2>

      <div className="divide-y divide-white/10">
        {permissions.map(({ name, description, icon: Icon, enabled }) => (
          <label
            key={name}
            className="flex items-center gap-4 py-5">
            <Icon
              size={22}
              strokeWidth={1.5}
              className="shrink-0 text-white/50"/>

            <div className="flex-1">
              <h3 className="text-sm font-medium">{name}</h3>
              <p className="mt-1 text-xs text-white/50">
                {description}
              </p>
            </div>

            <input
              type="checkbox"
              defaultChecked={enabled}
              className="peer sr-only" />

            <span className="relative h-6 w-11 rounded-full bg-white/15 transition-colors after:absolute after:left-1 after:top-1 after:h-4 after:w-4 after:rounded-full after:bg-white after:transition-transform peer-checked:bg-emerald-500 peer-checked:after:translate-x-5 peer-focus-visible:ring-2 peer-focus-visible:ring-emerald-400" />
          </label>
        ))}
      </div>
    </div>
  );
}