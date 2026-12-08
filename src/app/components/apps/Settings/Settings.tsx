"use client";

import {House, Monitor, Palette, Wifi, Bluetooth, Volume2, ShieldCheck, UserRound, Sun} from "lucide-react";

import { useState } from "react";

import HomePanel from "./pannels/HomePanel";
import BluetoothPanel from "./pannels/BluetoothPanel";
import SystemPanel from "./pannels/SystemPanel";
import PersonalizationPanel from "./pannels/PersonalizationPanel";
import NetworkPanel from "./pannels/NetworkPanel";
import SoundPanel from "./pannels/SoundPanel";
import PrivacyPanel from "./pannels/PrivacyPanel";

type SettingsProps = {
  volume: number;
  setVolume: (volume: number) => void;
  isWifiEnabled: boolean;
  setIsWifiEnabled: (enabled: boolean) => void;
  isBluetoothEnabled: boolean;
  setIsBluetoothEnabled: (enabled: boolean) => void;
  isAirplaneModeEnabled: boolean;
  setIsAirplaneModeEnabled: (enabled: boolean) => void;
  wallpaper: string;
  onWallpaperChange: (id: string) => void;
  isDarkMode: boolean;
  setIsDarkMode: (enabled: boolean) => void;
  accentColor: string;
  setAccentColor: (color: string) => void;
};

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
];

export default function Settings({volume, setVolume, isWifiEnabled, setIsWifiEnabled, isBluetoothEnabled, setIsBluetoothEnabled, isAirplaneModeEnabled, setIsAirplaneModeEnabled, wallpaper, onWallpaperChange, isDarkMode, setIsDarkMode, accentColor, setAccentColor}: SettingsProps) {
  const [activePanel, setActivePanel] = useState("home");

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

        <nav
          className="flex flex-col gap-1"
          aria-label="Settings navigation">
          <button
            type="button"
            onClick={() => setActivePanel("home")}
            aria-pressed={activePanel === "home"}
            className={`flex items-center gap-3 border-l-2 px-5 py-3.5 text-left text-sm transition-colors ${activePanel === "home" ? "border-emerald-400 bg-emerald-400/10 text-emerald-400" : "border-transparent text-white/60 hover:bg-white/5 hover:text-white"}`}>
            <House size={18} strokeWidth={1.5} />
            Home
          </button>

          {categories.map(({ id, name, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setActivePanel(id)}
              aria-pressed={activePanel === id}
              className={`flex items-center gap-3 border-l-2 px-5 py-3.5 text-left text-sm transition-colors ${ activePanel === id ? "border-emerald-400 bg-emerald-400/10 text-emerald-400" : "border-transparent text-white/60 hover:bg-white/5 hover:text-white" }`}>
              <Icon
                size={18}
                strokeWidth={1.5}
                className="shrink-0"/>

              <span className="truncate">{name}</span>
            </button>
          ))}
        </nav>
      </aside>

      <section className="min-w-0 flex-1 overflow-y-auto">
        {activePanel === "home" && (
          <HomePanel
            categories={categories}
            onSelectPanel={setActivePanel}/>
        )}

        {activePanel === "system" && <SystemPanel />}

        {activePanel === "network" && (
          <NetworkPanel
            wifiEnabled={isWifiEnabled}
            setWifiEnabled={setIsWifiEnabled}
            isAirplaneModeEnabled={isAirplaneModeEnabled}
            setIsAirplaneModeEnabled={setIsAirplaneModeEnabled}/>
        )}

        {activePanel === "bluetooth" && (
          <BluetoothPanel
            isBluetoothEnabled={isBluetoothEnabled}
            setIsBluetoothEnabled={setIsBluetoothEnabled}/>
        )}

        {activePanel === "sound" && (
          <SoundPanel
            volume={volume}
            setVolume={setVolume}/>
        )}

        {activePanel === "privacy" && <PrivacyPanel />}

        {activePanel === "personalization" && (
          <PersonalizationPanel
            wallpaper={wallpaper}
            onWallpaperChange={onWallpaperChange}
            isDarkMode={isDarkMode}
            setIsDarkMode={setIsDarkMode}
            accentColor={accentColor}
            setAccentColor={setAccentColor}/>
        )}
      </section>
    </div>
  );
}