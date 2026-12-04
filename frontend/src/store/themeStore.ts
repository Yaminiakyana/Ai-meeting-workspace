import { create } from "zustand";

export type ThemeMode = "light" | "dark";
export const COLOR_THEMES = {
  studio: { name: "Studio", description: "Ivory, ink, and cobalt" },
  midnight: { name: "Midnight", description: "Graphite and violet" },
  editorial: { name: "Editorial", description: "Cream and terracotta" },
} as const;

export type ColorTheme = keyof typeof COLOR_THEMES;

interface ThemeState {
  theme: ThemeMode;
  colorTheme: ColorTheme;
  setTheme: (theme: ThemeMode) => void;
  setColorTheme: (colorTheme: ColorTheme) => void;
}

const STORAGE_KEY = "meeting-workspace-theme";
const COLOR_STORAGE_KEY = "meeting-workspace-color-theme";

function getInitialTheme(): ThemeMode {
  if (typeof window === "undefined") return "light";

  const saved = localStorage.getItem(STORAGE_KEY) as ThemeMode | null;
  if (saved === "light" || saved === "dark") {
    return saved;
  }

  return "light";
}

function getInitialColorTheme(): ColorTheme {
  if (typeof window === "undefined") return "studio";

  const saved = localStorage.getItem(COLOR_STORAGE_KEY);
  if (saved === "midnight" || saved === "ocean" || saved === "violet") return "midnight";
  if (saved === "editorial" || saved === "rose") return "editorial";
  return "studio";
}

function applyThemeClass(theme: ThemeMode) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  if (theme === "dark") {
    root.classList.add("dark");
  } else {
    root.classList.remove("dark");
  }
  localStorage.setItem(STORAGE_KEY, theme);
}

function applyColorTheme(color: ColorTheme) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.setAttribute("data-color-theme", color);
  localStorage.setItem(COLOR_STORAGE_KEY, color);
}

export const useThemeStore = create<ThemeState>((set) => {
  const initialTheme = getInitialTheme();
  const initialColorTheme = getInitialColorTheme();

  applyThemeClass(initialTheme);
  applyColorTheme(initialColorTheme);

  return {
    theme: initialTheme,
    colorTheme: initialColorTheme,
    setTheme: (theme: ThemeMode) => {
      applyThemeClass(theme);
      set({ theme });
    },
    setColorTheme: (colorTheme: ColorTheme) => {
      applyColorTheme(colorTheme);
      set({ colorTheme });
    },
  };
});
