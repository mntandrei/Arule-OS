"use client";

import {
  Bluetooth,
  BluetoothOff,
  BluetoothSearching,
  Plus,
} from "lucide-react";

type BluetoothPanelProps = {
  isBluetoothEnabled: boolean;
  setIsBluetoothEnabled: (enabled: boolean) => void;
};

export default function BluetoothPanel({
  isBluetoothEnabled,
  setIsBluetoothEnabled,
}: BluetoothPanelProps) {
  return (
    <div className="w-full p-8 text-white">
      <h1 className="text-2xl font-medium">
        Bluetooth & devices
      </h1>

      <p className="mt-1 text-sm text-white/50">
        Manage your connected devices.
      </p>

      <label className="my-6 flex cursor-pointer items-center gap-4 border-b border-white/10 py-5">
        {isBluetoothEnabled ? (
          <Bluetooth size={25} className="text-emerald-400" />
        ) : (
          <BluetoothOff size={25} className="text-white/40" />
        )}

        <div className="flex-1">
          <h2 className="text-sm font-medium">Bluetooth</h2>

          <p className="mt-1 text-xs text-white/50">
            {isBluetoothEnabled
              ? "Bluetooth is enabled"
              : "Bluetooth is disabled"}
          </p>
        </div>

        <input
          type="checkbox"
          checked={isBluetoothEnabled}
          onChange={(e) => setIsBluetoothEnabled(e.target.checked)}
          className="peer sr-only"
        />

        <span className="relative h-6 w-11 shrink-0 rounded-full bg-white/15 transition-colors after:absolute after:left-1 after:top-1 after:h-4 after:w-4 after:rounded-full after:bg-white after:transition-transform peer-checked:bg-emerald-500 peer-checked:after:translate-x-5 peer-focus-visible:ring-2 peer-focus-visible:ring-emerald-400" />
      </label>

      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-sm font-medium">Devices</h2>

        <button
          type="button"
          disabled={!isBluetoothEnabled}
          className="flex items-center gap-2 rounded-lg bg-emerald-500/10 px-4 py-2 text-xs text-emerald-400 transition-colors hover:bg-emerald-500/20 disabled:cursor-not-allowed disabled:opacity-30"
        >
          <Plus size={16} />
          Add device
        </button>
      </div>

      <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-white/10 py-12">
        {isBluetoothEnabled ? (
          <BluetoothSearching size={40} className="text-white/30" />
        ) : (
          <BluetoothOff size={40} className="text-white/30" />
        )}

        <h3 className="text-sm font-medium">
          {isBluetoothEnabled
            ? "No devices connected"
            : "Bluetooth is turned off"}
        </h3>

        <p className="text-xs text-white/40">
          {isBluetoothEnabled
            ? "Add a device to get started."
            : "Enable Bluetooth to connect devices."}
        </p>
      </div>
    </div>
  );
}