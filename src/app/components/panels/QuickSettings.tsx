"use client";

import {Wifi, WifiOff, Bluetooth, BluetoothOff, Volume2, VolumeX, ChevronRight, SlidersHorizontal} from "lucide-react";

type QuickSettingsProps = {
  isWifiEnabled: boolean;
  isBluetoothEnabled: boolean;
  volume: number;
  onToggleWifi: () => void;
  onToggleBluetooth: () => void;
  onVolumeChange: (value: number) => void;
  onToggleMute: () => void;
};

export default function QuickSettings({isWifiEnabled, isBluetoothEnabled, volume, onToggleWifi, onToggleBluetooth, onVolumeChange, onToggleMute}: QuickSettingsProps) {
  return (
    <div
      className="os-glass os-themed absolute bottom-20 right-4 z-[60] w-[340px] max-w-[calc(100vw-32px)] overflow-hidden rounded-3xl">

      <header className="flex items-center gap-3 px-5 pb-5 pt-5">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--os-accent-soft)] text-[color:var(--os-accent)]">
          <SlidersHorizontal size={20} strokeWidth={1.7} />
        </div>

        <div>
          <h2 className="text-sm font-semibold tracking-wide">
            Quick Settings
          </h2>

          <p className="mt-0.5 text-[11px] text-[color:var(--os-muted)]">
            System controls
          </p>
        </div>
      </header>


      <div className="grid grid-cols-2 gap-3 px-5 pb-5">

        <button
          type="button"
          aria-label="Toggle Wi-Fi"
          aria-pressed={isWifiEnabled}
          onClick={onToggleWifi}
          data-active={isWifiEnabled}
          className="os-glass-tile flex cursor-pointer flex-col gap-4 rounded-2xl border p-4 text-left transition-all duration-200 active:scale-[0.97]">
          <div className="flex w-full items-center justify-between">
            {isWifiEnabled ? (
              <Wifi size={24} strokeWidth={1.8} />
            ) : (
              <WifiOff size={24} strokeWidth={1.8} />
            )}

            <ChevronRight
              size={15}
              className="opacity-40"
              aria-hidden="true"
            />
          </div>

          <div>
            <span className="block text-xs font-medium">
              Wi-Fi
            </span>

            <span className="mt-1 block text-[11px] text-[color:var(--os-muted)]">
              {isWifiEnabled ? "Enabled" : "Disabled"}
            </span>
          </div>
        </button>

        {/* Bluetooth */}

        <button
          type="button"
          aria-label="Toggle Bluetooth"
          aria-pressed={isBluetoothEnabled}
          onClick={onToggleBluetooth}
          data-active={isBluetoothEnabled}
          className="os-glass-tile flex cursor-pointer flex-col gap-4 rounded-2xl border p-4 text-left transition-all duration-200 active:scale-[0.97]">
          <div className="flex w-full items-center justify-between">
            {isBluetoothEnabled ? (
              <Bluetooth size={24} strokeWidth={1.8} />
            ) : (
              <BluetoothOff size={24} strokeWidth={1.8} />
            )}

            <ChevronRight
              size={15}
              className="opacity-40"
              aria-hidden="true" />
          </div>

          <div>
            <span className="block text-xs font-medium">
              Bluetooth
            </span>

            <span className="mt-1 block text-[11px] text-[color:var(--os-muted)]">
              {isBluetoothEnabled ? "Enabled" : "Disabled"}
            </span>
          </div>
        </button>

      </div>

      <div className="border-t border-[color:var(--os-border)] p-5">

        <div className="mb-3 flex items-center justify-between">
          <span className="text-xs font-medium">
            Volume
          </span>

          <span className="text-xs font-medium tabular-nums text-[color:var(--os-accent)]">
            {volume}%
          </span>
        </div>

        <div className="flex items-center gap-4">

          <button
            type="button"
            aria-label={
              volume === 0 ? "Unmute volume" : "Mute volume"
            }
            aria-pressed={volume === 0}
            onClick={onToggleMute}
            className={`os-glass-button flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl transition-all duration-200 active:scale-95 ${ volume === 0 ? "text-[color:var(--os-muted)]" : "text-[color:var(--os-accent)]"}`}>
            {volume === 0 ? (
              <VolumeX size={20} />
            ) : (
              <Volume2 size={20} />
            )}
          </button>

          <input
            type="range"
            aria-label="Master volume"
            min={0}
            max={100}
            value={volume}
            onChange={(event) =>
              onVolumeChange(event.target.valueAsNumber)
            }
            className="os-volume-slider h-1.5 min-w-0 flex-1 cursor-pointer appearance-none rounded-full"
            style={{
              background: `linear-gradient(
                to right,
                var(--os-accent) 0%,
                var(--os-accent) ${volume}%,
                var(--os-slider-track) ${volume}%,
                var(--os-slider-track) 100%
              )`,
            }}
          />

        </div>
      </div>

      <div className="h-px bg-linear-to-r from-transparent via-[var(--os-accent)] to-transparent opacity-40" />
    </div>
  );
}