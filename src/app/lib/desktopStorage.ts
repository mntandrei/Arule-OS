import type { IconPosition } from "../types/desktop";

export type DesktopPreferences = {
  volume: number;
  previousVolume: number;
  isWifiEnabled: boolean;
  isBluetoothEnabled: boolean;
  isAirplaneModeEnabled: boolean;
  isDarkMode: boolean;
  wallpaper: string;
  accentColor: string;
};

// ICON POSITIONS

export function saveIconPositions(iconPositions: IconPosition[]) {
  localStorage.setItem(
    "iconPositions",
    JSON.stringify(iconPositions)
  );
}

export function getIconPositions(): IconPosition[] | null {
  const stored = localStorage.getItem("iconPositions");

  return stored ? JSON.parse(stored) : null;
}

// DESKTOP PREFERENCES

export function savePreferences(preferences: DesktopPreferences) {
  try {
    localStorage.setItem(
      "desktopPreferences",
      JSON.stringify(preferences)
    );
  } catch {
    console.error("Could not save desktop preferences");
  }
}

export function getPreferences(): Partial<DesktopPreferences> | null {
  try {
    const stored = localStorage.getItem("desktopPreferences");

    return stored ? JSON.parse(stored) : null;
  } catch {
    return null;
  }
}