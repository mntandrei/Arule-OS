"use client";

import { Speaker, Volume2, VolumeX, Mic } from "lucide-react";
import { useState } from "react";

type SoundPanelProps = {
  volume: number;
  setVolume: (volume: number) => void;
};

export default function SoundPanel({volume,setVolume}: SoundPanelProps) {
  const [inputVolume, setInputVolume] = useState(50);

  return (
    <div className="w-full p-8 text-white">
      <h1 className="text-2xl font-medium">Sound</h1>

      <p className="mt-1 text-sm text-white/50">
        Manage your audio preferences.
      </p>

      <div className="mt-8">
        <div className="mb-4 flex items-center gap-3">
          <Speaker size={22} className="text-emerald-400" />
          <h2 className="text-base font-medium">Output</h2>
        </div>

        <label className="block text-xs text-white/50">
          Output device

          <select className="mt-2 w-full rounded-lg border border-white/10 bg-[#151b25] p-3 text-sm text-white outline-none">
            <option>Speakers</option>
            <option>Headphones</option>
          </select>
        </label>

        <div className="mt-5">
          <h3 className="mb-3 text-sm">Master volume</h3>

          <div className="flex items-center gap-4">
            {volume === 0 ? (
              <VolumeX size={20} className="shrink-0 text-white/60" />
            ) : (
              <Volume2 size={20} className="shrink-0 text-white/60" />
            )}

            <input
              type="range"
              aria-label="Master volume"
              min={0}
              max={100}
              value={volume}
              onChange={(e) => setVolume(e.target.valueAsNumber)}
              className="h-1 min-w-0 flex-1 cursor-pointer accent-emerald-400"/>

            <span className="w-10 text-right text-xs tabular-nums text-white/60">
              {volume}%
            </span>
          </div>
        </div>
      </div>

      <div className="mt-8 border-t border-white/10 pt-6">
        <div className="mb-4 flex items-center gap-3">
          <Mic size={22} className="text-emerald-400" />
          <h2 className="text-base font-medium">Input</h2>
        </div>

        <label className="block text-xs text-white/50">
          Input device

          <select className="mt-2 w-full rounded-lg border border-white/10 bg-[#151b25] p-3 text-sm text-white outline-none">
            <option>Default microphone</option>
          </select>
        </label>

        <div className="mt-5">
          <h3 className="mb-3 text-sm">Input volume</h3>

          <div className="flex items-center gap-4">
            <Mic size={20} className="shrink-0 text-white/60" />

            <input
              type="range"
              aria-label="Input volume"
              min={0}
              max={100}
              value={inputVolume}
              onChange={(e) => setInputVolume(e.target.valueAsNumber)}
              className="h-1 min-w-0 flex-1 cursor-pointer accent-emerald-400"/>

            <span className="w-10 text-right text-xs tabular-nums text-white/60">
              {inputVolume}%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}