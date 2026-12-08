"use client";

import type { CSSProperties } from "react";

import { useCallback, useRef, useState, useEffect } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import DesktopGrid from "./DesktopGrid";
import Taskbar from "./Taskbar";

import type { AppId, IconPosition, WindowState} from "../../types/desktop";
import {saveIconPositions, getIconPositions, savePreferences, getPreferences} from "../../lib/desktopStorage";
import { saveOpenWindows, getOpenWindows } from "../../lib/session";
import { wallpapers } from "../../lib/wallpapers";

import AppWindow from "../workspace/AppWindow";
import Browser from "../apps/Browser";
import About from "../apps/About";
import FileExplorer from "../apps/FileExplorer";
import Settings from "../apps/Settings/Settings";
import Trash from "../apps/Trash";

import QuickSettings from "../panels/QuickSettings";

export default function Desktop() {
  const desktopRef = useRef<HTMLElement>(null);

  const [openWindows, setOpenWindows] = useState<WindowState[]>([]);
  const [isQuickSettingsOpen, setIsQuickSettingsOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [areWindowsLoaded, setAreWindowsLoaded] = useState(false);

  const [isWifiEnabled, setIsWifiEnabled] = useState(true);
  const [isBluetoothEnabled, setIsBluetoothEnabled] = useState(false);
  const [isAirplaneModeEnabled, setIsAirplaneModeEnabled] = useState(false);

  const [volume, setVolume] = useState(100);
  const [previousVolume, setPreviousVolume] = useState(100);

  const [wallpaper, setWallpaper] = useState("midnight");
  const [accentColor, setAccentColor] = useState("#34d399");

  const [isDarkMode, setIsDarkMode] = useState(true);

  const [arePreferencesLoaded, setArePreferencesLoaded] = useState(false);

  const handleWifiChange = (enabled: boolean) => {
    setIsWifiEnabled(enabled);

    if (enabled) {
      setIsAirplaneModeEnabled(false);
    }
  };

  const handleBluetoothChange = (enabled: boolean) => {
    setIsBluetoothEnabled(enabled);

    if (enabled) {
      setIsAirplaneModeEnabled(false);
    }
  };

  const handleAirplaneModeChange = (enabled: boolean) => {
    setIsAirplaneModeEnabled(enabled);

    if (enabled) {
      setIsWifiEnabled(false);
      setIsBluetoothEnabled(false);
    }
  };


  const toggleMute = () => {
    if (volume > 0) {
      setPreviousVolume(volume);
      setVolume(0);
    } else {
      setVolume(previousVolume);
    }
  };

  const openApp = (id: AppId) => {
    const desktop = desktopRef.current;

    if (!desktop) return;

    const availableWidth = desktop.clientWidth;
    const availableHeight = Math.max(0, desktop.clientHeight - 72);

    const width = Math.min(800, availableWidth);
    const height = Math.min(600, availableHeight);

    setOpenWindows((prev) => {
      const isAlreadyOpen = prev.some((win) => win.id === id);
      const zIndex = Math.max(0, ...prev.map((win) => win.zIndex)) + 1;

      if (isAlreadyOpen) {
        return prev.map((win) =>
          win.id === id
            ? { ...win, isMinimized: false, zIndex }
            : win
        );
      }

      const newWindow: WindowState = {
        id,
        x: (availableWidth - width) / 2,
        y: (availableHeight - height) / 2,
        width,
        height,
        isMinimized: false,
        isMaximized: false,
        zIndex,
      };

      return [...prev, newWindow];
    });
  };

  const moveWindow = (id: AppId, x: number, y: number) => {
    const desktop = desktopRef.current;

    if (!desktop) return;

    const desktopWidth = desktop.clientWidth;
    const desktopHeight = desktop.clientHeight - 72;

    setOpenWindows((prev) =>
      prev.map((win) => {
        if (win.id !== id || win.isMaximized) return win;

        const minX = -win.width * 0.75;
        const maxX = desktopWidth - win.width * 0.25;

        const minY = -win.height * 0.75;
        const maxY = desktopHeight - win.height * 0.25;

        return {
          ...win,
          x: Math.max(minX, Math.min(x, maxX)),
          y: Math.max(minY, Math.min(y, maxY)),
        };
      })
    );
  };

  const [iconPositions, setIconPositions] = useState<IconPosition[]>([
    { id: "explorer", row: 1, column: 1 },
    { id: "browser", row: 2, column: 1 },
    { id: "settings", row: 3, column: 1 },
    { id: "trash", row: 4, column: 1 },
    { id: "about", row: 5, column: 1 },
  ]);

  useEffect(() => {
    const saved = getIconPositions();

    if (saved !== null) {
      setIconPositions(saved);
    }

    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (!isLoaded) return;

    saveIconPositions(iconPositions);
  }, [iconPositions, isLoaded]);

  useEffect(() => {
  const saved = getPreferences();

  if (saved) {
    setVolume(saved.volume ?? 100);
    setPreviousVolume(saved.previousVolume ?? 100);
    setIsWifiEnabled(saved.isWifiEnabled ?? true);
    setIsBluetoothEnabled(saved.isBluetoothEnabled ?? false);
    setIsAirplaneModeEnabled(saved.isAirplaneModeEnabled ?? false);
    setIsDarkMode(saved.isDarkMode ?? true);
    setWallpaper(saved.wallpaper ?? "midnight");
    setAccentColor(saved.accentColor ?? "#34d399");
  }

  setArePreferencesLoaded(true);
}, []);

useEffect(() => {
  if (!arePreferencesLoaded) return;

  savePreferences({
    volume,
    previousVolume,
    isWifiEnabled,
    isBluetoothEnabled,
    isAirplaneModeEnabled,
    isDarkMode,
    wallpaper,
    accentColor,
  });
}, [
  arePreferencesLoaded,
  volume,
  previousVolume,
  isWifiEnabled,
  isBluetoothEnabled,
  isAirplaneModeEnabled,
  isDarkMode,
  wallpaper,
  accentColor,
]);

  const moveIcon = (id: AppId, row: number, column: number) => {
    setIconPositions((previous) => {
      const isOccupied = previous.some(
        (icon) =>
          icon.id !== id &&
          icon.row === row &&
          icon.column === column
      );

      if (isOccupied) {
        return previous;
      }

      return previous.map((icon) =>
        icon.id === id ? { ...icon, row, column } : icon
      );
    });
  };

  const toggleMaximize = (id: AppId) => {
    setOpenWindows((prev) =>
      prev.map((win) =>
        win.id === id
          ? { ...win, isMaximized: !win.isMaximized }
          : win
      )
    );
  };

  const handleGridResize = useCallback(
    (columns: number, rows: number) => {
      setIconPositions((previous) => {
        const occupied = new Set<string>();
        const preserved = new Set<AppId>();

        for (const icon of previous) {
          const valid =
            icon.row >= 1 &&
            icon.row <= rows &&
            icon.column >= 1 &&
            icon.column <= columns;

          const key = `${icon.row}:${icon.column}`;

          if (valid && !occupied.has(key)) {
            occupied.add(key);
            preserved.add(icon.id);
          }
        }

        const next = previous.map((icon) => {
          if (preserved.has(icon.id)) {
            return icon;
          }

          for (let row = 1; row <= rows; row++) {
            for (let column = 1; column <= columns; column++) {
              const key = `${row}:${column}`;

              if (!occupied.has(key)) {
                occupied.add(key);

                return {
                  ...icon,
                  row,
                  column,
                };
              }
            }
          }

          return icon;
        });

        const changed = next.some(
          (icon, index) =>
            icon.row !== previous[index].row ||
            icon.column !== previous[index].column
        );

        return changed ? next : previous;
      });
    },
    []
  );

  useEffect(() => {
    const saved = getOpenWindows();

    if (saved !== null) {
      setOpenWindows(saved);
    }

    setAreWindowsLoaded(true);
  }, []);

  useEffect(() => {
    if (!areWindowsLoaded) return;

    saveOpenWindows(openWindows);
  }, [openWindows, areWindowsLoaded]);

  const toggleMinimize = (id: AppId) => {
    setOpenWindows((prev) =>
      prev.map((win) =>
        win.id === id
          ? {
              ...win,
              isMinimized: !win.isMinimized,
              zIndex: win.isMinimized
                ? Math.max(0, ...prev.map((w) => w.zIndex)) + 1
                : win.zIndex,
            }
          : win
      )
    );
  };

  useGSAP(() => {
    gsap.fromTo(
      desktopRef.current,
      { opacity: 0 },
      {
        opacity: 1,
        duration: 0.7,
        ease: "power2.out",
      }
    );
  }, []);

  const selectedWallpaper = wallpapers.find((item) => item.id === wallpaper);

  const handleWallpaperChange = (id: string) => {
    if (id === wallpaper) return;

    setWallpaper(id);
  };

  return (
    <main
      ref={desktopRef}
      data-theme={isDarkMode ? "dark" : "light"}
      style={{background: selectedWallpaper?.background ?? "#090d15", "--os-accent-selected": accentColor,} as CSSProperties}
      className="relative h-dvh w-full overflow-hidden text-white">
      {isLoaded && (
        <DesktopGrid
          onOpenApp={openApp}
          iconPositions={iconPositions}
          onMoveIcon={moveIcon}
          onGridResize={handleGridResize}/>
      )}

      {openWindows.map((win) => (
        <AppWindow
          key={win.id}
          title={win.id}
          windowState={win}
          onMove={moveWindow}
          onClickClose={() =>
            setOpenWindows((prev) =>
              prev.filter((item) => item.id !== win.id)
            )
          }
          onMinimize={toggleMinimize}
          onMaximize={toggleMaximize}>
          {win.id === "browser" && (
            <Browser isWifiEnabled={isWifiEnabled} />
          )}

          {win.id === "about" && <About />}

          {win.id === "explorer" && <FileExplorer />}

          {win.id === "trash" && <Trash />}

          {win.id === "settings" && (
            <Settings
              volume={volume}
              setVolume={setVolume}
              isWifiEnabled={isWifiEnabled}
              setIsWifiEnabled={handleWifiChange}
              isBluetoothEnabled={isBluetoothEnabled}
              setIsBluetoothEnabled={handleBluetoothChange}
              isAirplaneModeEnabled={isAirplaneModeEnabled}
              setIsAirplaneModeEnabled={handleAirplaneModeChange}
              wallpaper={wallpaper}
              onWallpaperChange={handleWallpaperChange}
              isDarkMode={isDarkMode}
              setIsDarkMode={setIsDarkMode}
              accentColor={accentColor}
              setAccentColor={setAccentColor}/>
          )}
        </AppWindow>
      ))}

      <Taskbar
        openWindows={openWindows}
        onToggleMinimize={toggleMinimize}
        onQuickSettingsClick={() =>
          setIsQuickSettingsOpen((prev) => !prev)
        }
        isWifiEnabled={isWifiEnabled}
        volume={volume}/>

      {isQuickSettingsOpen && (
        <QuickSettings
          isWifiEnabled={isWifiEnabled}
          isBluetoothEnabled={isBluetoothEnabled}
          volume={volume}
          onToggleWifi={() => handleWifiChange(!isWifiEnabled)}
          onToggleBluetooth={() => handleBluetoothChange(!isBluetoothEnabled)}
          onVolumeChange={setVolume}
          onToggleMute={toggleMute}/>
      )}
    </main>
  );
}