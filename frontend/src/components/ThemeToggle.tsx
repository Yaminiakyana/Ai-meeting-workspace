import { useEffect, useId, useRef, useState } from "react";
import { Check, ChevronDown, Moon, Palette, Sun } from "lucide-react";
import { COLOR_THEMES, useThemeStore, type ColorTheme, type ThemeMode } from "../store/themeStore";

const MODES = [
  { id: "light", label: "Light", icon: Sun },
  { id: "dark", label: "Dark", icon: Moon },
] satisfies { id: ThemeMode; label: string; icon: typeof Sun }[];

export default function ThemeToggle() {
  const { theme, setTheme, colorTheme, setColorTheme } = useThemeStore();
  const [isOpen, setIsOpen] = useState(false);
  const panelId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const modeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    modeRef.current?.focus();

    function closeOnOutsideClick(event: PointerEvent) {
      if (event.target instanceof Node && !rootRef.current?.contains(event.target)) {
        setIsOpen(false);
      }
    }

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setIsOpen(false);
      triggerRef.current?.focus();
    }

    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [isOpen]);

  return (
    <div ref={rootRef} className="relative inline-flex shrink-0">
      <button
        ref={triggerRef}
        type="button"
        aria-label="Appearance"
        aria-expanded={isOpen}
        aria-controls={isOpen ? panelId : undefined}
        onClick={() => setIsOpen(!isOpen)}
        className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-xs font-semibold text-slate-700 hover:border-indigo-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
      >
        <Palette aria-hidden="true" className="size-4 text-indigo-600 dark:text-indigo-400" />
        <span className="hidden lg:inline">Appearance</span>
        <ChevronDown aria-hidden="true" className="hidden size-3 lg:block" />
      </button>

      {isOpen && (
        <section
          id={panelId}
          aria-label="Appearance settings"
          className="fixed inset-x-4 top-16 z-50 max-h-[calc(100dvh-5rem)] overflow-auto rounded-2xl border border-slate-200 bg-white p-3 text-slate-900 shadow-xl shadow-slate-950/15 sm:absolute sm:inset-x-auto sm:right-0 sm:top-full sm:mt-2 sm:w-72 sm:max-h-[min(65dvh,25rem)] dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
        >
          <fieldset>
            <legend className="mb-2 px-1 text-xs font-semibold">Mode</legend>
            <div className="grid grid-cols-2 gap-1 rounded-xl bg-slate-100 p-1 dark:bg-slate-950">
              {MODES.map(({ id, label, icon: Icon }) => (
                  <button
                    key={id}
                    ref={theme === id ? modeRef : undefined}
                    type="button"
                    aria-pressed={theme === id}
                    onClick={() => setTheme(id)}
                    className="flex cursor-pointer items-center justify-center gap-1.5 rounded-lg px-2 py-2 text-xs font-semibold text-slate-600 hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-indigo-500 aria-pressed:bg-white aria-pressed:text-indigo-700 aria-pressed:shadow-xs dark:text-slate-300 dark:hover:text-white dark:aria-pressed:bg-slate-800 dark:aria-pressed:text-indigo-300"
                  >
                    <Icon aria-hidden="true" className="size-3.5" />
                    {label}
                  </button>
                ))}
            </div>
          </fieldset>

          <fieldset className="mt-3 border-t border-slate-200 pt-2 dark:border-slate-800">
            <legend className="sr-only">Theme</legend>
            <p aria-hidden="true" className="mb-1 px-1 text-xs font-semibold">Theme</p>
            {(Object.keys(COLOR_THEMES) as ColorTheme[]).map((id) => (
              <button
                key={id}
                type="button"
                aria-pressed={colorTheme === id}
                onClick={() => setColorTheme(id)}
                className="flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-2 py-1.5 text-left text-xs font-medium hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-indigo-500 aria-pressed:bg-indigo-50 aria-pressed:font-semibold dark:hover:bg-slate-800 dark:aria-pressed:bg-indigo-400/12"
              >
                <span
                  aria-hidden="true"
                  data-color-theme={id}
                  className="theme-preview grid h-9 w-12 shrink-0 grid-cols-[1fr_1.3fr] items-center gap-1 px-1"
                />
                <span className="min-w-0 flex-1">
                  <span className="block">{COLOR_THEMES[id].name}</span>
                  <span className="block text-[11px] font-normal text-slate-600 dark:text-slate-400">{COLOR_THEMES[id].description}</span>
                </span>
                {colorTheme === id && <Check aria-hidden="true" className="size-3.5 text-indigo-600 dark:text-indigo-300" />}
              </button>
            ))}
          </fieldset>
        </section>
      )}
    </div>
  );
}
