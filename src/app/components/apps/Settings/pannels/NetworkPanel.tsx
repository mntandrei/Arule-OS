"use client";

import { Wifi, WifiOff, Plane, Activity } from "lucide-react";

type NetworkPanelProps = {
  wifiEnabled: boolean;
  setWifiEnabled: (enabled: boolean) => void;
  isAirplaneModeEnabled: boolean;
  setIsAirplaneModeEnabled: (enabled: boolean) => void;
};

export default function NetworkPanel({wifiEnabled, setWifiEnabled, isAirplaneModeEnabled, setIsAirplaneModeEnabled}: NetworkPanelProps) {
  return (
    <div className="w-full p-8 text-white">
      <h1 className="text-2xl font-medium">
        Network & Internet
      </h1>

      <p className="mt-1 text-sm text-white/50">
        Manage your network connections.
      </p>

      <div className="my-6 flex items-center gap-4 rounded-xl bg-white/5 p-5">
        {wifiEnabled ? (
          <Wifi size={36} className="text-emerald-400" />
        ) : (
          <WifiOff size={36} className="text-white/40" />
        )}

        <div>
          <h2 className="text-sm font-medium">
            {wifiEnabled ? "Connected" : "Disconnected"}
          </h2>

          <p className="mt-1 text-xs text-white/50">
            {wifiEnabled ? "Wi-Fi is enabled" : "Wi-Fi is disabled"}
          </p>
        </div>
      </div>

      <div className="divide-y divide-white/10">
        <label className="flex cursor-pointer items-center gap-4 py-5">
          {wifiEnabled ? (
            <Wifi size={22} className="shrink-0 text-white/50" />
          ) : (
            <WifiOff size={22} className="shrink-0 text-white/50" />
          )}

          <div className="flex-1">
            <h2 className="text-sm font-medium">Wi-Fi</h2>
            <p className="mt-1 text-xs text-white/50">
              Wireless connections
            </p>
          </div>

          <input
            type="checkbox"
            checked={wifiEnabled}
            onChange={(e) => setWifiEnabled(e.target.checked)}
            className="peer sr-only"/>

          <span className="relative h-6 w-11 shrink-0 rounded-full bg-white/15 transition-colors after:absolute after:left-1 after:top-1 after:h-4 after:w-4 after:rounded-full after:bg-white after:transition-transform peer-checked:bg-emerald-500 peer-checked:after:translate-x-5 peer-focus-visible:ring-2 peer-focus-visible:ring-emerald-400" />
        </label>

        <label className="flex cursor-pointer items-center gap-4 py-5">
          <Plane size={22} className="shrink-0 text-white/50" />

          <div className="flex-1">
            <h2 className="text-sm font-medium">Airplane mode</h2>
            <p className="mt-1 text-xs text-white/50">
              Disable wireless connections
            </p>
          </div>

          <input
            type="checkbox"
            checked={isAirplaneModeEnabled}
            onChange={(e) => setIsAirplaneModeEnabled(e.target.checked)}
            className="peer sr-only"/>

          <span className="relative h-6 w-11 shrink-0 rounded-full bg-white/15 transition-colors after:absolute after:left-1 after:top-1 after:h-4 after:w-4 after:rounded-full after:bg-white after:transition-transform peer-checked:bg-emerald-500 peer-checked:after:translate-x-5 peer-focus-visible:ring-2 peer-focus-visible:ring-emerald-400" />
        </label>

        <label className="flex cursor-pointer items-center gap-4 py-5">
          <Activity size={22} className="shrink-0 text-white/50" />

          <div className="flex-1">
            <h2 className="text-sm font-medium">
              Metered connection
            </h2>

            <p className="mt-1 text-xs text-white/50">
              Limit network data usage
            </p>
          </div>

          <input type="checkbox" className="peer sr-only" />

          <span className="relative h-6 w-11 shrink-0 rounded-full bg-white/15 transition-colors after:absolute after:left-1 after:top-1 after:h-4 after:w-4 after:rounded-full after:bg-white after:transition-transform peer-checked:bg-emerald-500 peer-checked:after:translate-x-5 peer-focus-visible:ring-2 peer-focus-visible:ring-emerald-400" />
        </label>
      </div>
    </div>
  );
}