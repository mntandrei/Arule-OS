"use client";

import { Wifi, WifiOff, Volume2, VolumeX } from "lucide-react";
import { useState, useEffect } from "react";
import Image from "next/image";

import type { WindowState, AppId } from "../../types/desktop";
import DesktopIcon from "./DesktopIcon";
import { apps } from "@/app/lib/apps";

type TaskbarProps = {
  openWindows: WindowState[];
  onToggleMinimize: (id: AppId) => void;
  onQuickSettingsClick: () => void;
  isWifiEnabled: boolean;
  volume: number;
};

export default function Taskbar({openWindows, onToggleMinimize, onQuickSettingsClick, isWifiEnabled, volume}: TaskbarProps) {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());

    const interval = setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const time = now?.toLocaleTimeString("ro-RO", {
    hour: "2-digit",
    minute: "2-digit",
  });

  const date = now?.toLocaleDateString("ro-RO");

  return (
    <footer
      className="pointer-events-none fixed inset-x-0 bottom-3 z-50 grid h-14 grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
      <div className="hidden lg:block" />
      
      <div className="os-glass os-themed pointer-events-auto flex h-14 min-w-0 items-center gap-2 overflow-x-auto rounded-2xl px-3 scrollbar-none lg:justify-self-center">

        <button
          type="button"
          aria-label="Open Start Menu"
          className="os-glass-button flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-xl transition-all duration-200 hover:-translate-y-0.5 active:scale-95">
          <Image
            src="/arule-os-taskbar.svg"
            alt=""
            width={30}
            height={30}
            loading="eager"/>
        </button>

        {openWindows.length > 0 && (
          <div className="mx-1 h-7 w-px shrink-0 bg-[var(--os-border)]" />
        )}

        {openWindows.map((win) => {
          const app = apps[win.id];

          return (
            <DesktopIcon
              key={win.id}
              name={app.name}
              type={app.type}
              variant="taskbar"
              isActive={!win.isMinimized}
              onClick={() => onToggleMinimize(win.id)}
            />
          );
        })}
      </div>

      <div className="os-glass os-themed pointer-events-auto flex h-14 shrink-0 items-center gap-2 rounded-2xl px-2.5 justify-self-end">

        <button
          type="button"
          aria-label="Open Quick Settings"
          onClick={onQuickSettingsClick}
          className="os-glass-button flex h-10 cursor-pointer items-center gap-3 rounded-xl px-3 transition-all duration-200 active:scale-95">
          {isWifiEnabled ? (
            <Wifi
              size={19}
              className="text-[color:var(--os-accent)]"/>
          ) : (
            <WifiOff
              size={19}
              className="text-[color:var(--os-muted)]"/>
          )}

          {volume === 0 ? (
            <VolumeX
              size={19}
              className="text-[color:var(--os-muted)]"/>
          ) : (
            <Volume2
              size={19}
              className="text-[color:var(--os-accent)]"/>
          )}
        </button>

        <div className="h-7 w-px bg-[var(--os-border)]" />

        <div className="flex flex-col items-end px-1.5 tabular-nums">
          <span className="text-xs font-medium">
            {time ?? "--:--"}
          </span>

          <span className="text-[10px] text-[color:var(--os-muted)]">
            {date ?? "--.--.----"}
          </span>
        </div>

      </div>
    </footer>
  );
}