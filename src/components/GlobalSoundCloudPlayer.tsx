"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Play } from "lucide-react";

type StationId = "popi" | "wawawa";

type Station = {
  id: StationId;
  name: string;
  blurb: string;
  apiUrl: string;
  pageUrl: string;
  label: string;
};

/** Popi = previous ambient embed; Wawawa = current dembow embed. */
const STATIONS: Record<StationId, Station> = {
  popi: {
    id: "popi",
    name: "Popi",
    blurb: "smooth chill",
    apiUrl: "https://api.soundcloud.com/tracks/2399064840",
    pageUrl: "https://soundcloud.com/stefan-asemota/mchny-instrumental",
    label: "Popi — MCHNY instrumental",
  },
  wawawa: {
    id: "wawawa",
    name: "Wawawa",
    blurb: "dembow heat",
    apiUrl: "https://api.soundcloud.com/tracks/1913764742",
    pageUrl:
      "https://soundcloud.com/user-39028725/jey-one-yailin-la-mas-viral-ni",
    label: "Wawawa — Ni Un Ki Ki",
  },
};

const STATION_ORDER: StationId[] = ["popi", "wawawa"];
const STATION_STORAGE_KEY = "pop-soundcloud-station";
const WARM_STATION_ID: StationId = "popi";

const WIDGET_API_SRC = "https://w.soundcloud.com/player/api.js";
const IFRAME_ID = "pop-global-soundcloud";

type SoundCloudWidget = {
  bind: (event: string, listener: () => void) => void;
  play: () => void;
  pause: () => void;
  isPaused: (cb: (paused: boolean) => void) => void;
  getDuration: (cb: (ms: number) => void) => void;
  load: (
    url: string,
    options?: { auto_play?: boolean; callback?: () => void },
  ) => void;
};

type SoundCloudWidgetFactory = {
  (iframe: HTMLIFrameElement | string): SoundCloudWidget;
  Events: {
    READY: string;
    PLAY: string;
    PAUSE: string;
    FINISH: string;
  };
};

declare global {
  interface Window {
    SC?: { Widget: SoundCloudWidgetFactory };
  }
}

type GlobalSoundCloudValue = {
  ready: boolean;
  playing: boolean;
  stationId: StationId | null;
  pickerOpen: boolean;
  openPicker: () => void;
  closePicker: () => void;
  pickStation: (id: StationId) => void;
  toggle: () => void;
  warmEmbed: () => void;
  trackUrl: string | null;
};

const GlobalSoundCloudContext = createContext<GlobalSoundCloudValue | null>(
  null,
);

function isStationId(value: string | null | undefined): value is StationId {
  return value === "popi" || value === "wawawa";
}

function readStoredStation(): StationId | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(STATION_STORAGE_KEY);
    return isStationId(raw) ? raw : null;
  } catch {
    return null;
  }
}

function writeStoredStation(id: StationId) {
  try {
    window.sessionStorage.setItem(STATION_STORAGE_KEY, id);
  } catch {
    /* private mode — choice still works for this mount */
  }
}

function buildPlayerSrc(apiUrl: string): string {
  const params = new URLSearchParams({
    url: apiUrl,
    color: "#e11d48",
    auto_play: "false",
    hide_related: "true",
    show_comments: "false",
    show_user: "false",
    show_reposts: "false",
    show_teaser: "false",
    visual: "false",
    buying: "false",
    sharing: "false",
    download: "false",
  });
  return `https://w.soundcloud.com/player/?${params.toString()}`;
}

function loadWidgetApi(): Promise<SoundCloudWidgetFactory> {
  if (typeof window === "undefined") {
    return Promise.reject(new Error("no window"));
  }
  if (window.SC?.Widget) return Promise.resolve(window.SC.Widget);

  const existing = document.querySelector<HTMLScriptElement>(
    `script[src="${WIDGET_API_SRC}"]`,
  );

  return new Promise((resolve, reject) => {
    const done = () => {
      if (window.SC?.Widget) resolve(window.SC.Widget);
      else reject(new Error("SoundCloud Widget missing after load"));
    };

    if (existing) {
      if (window.SC?.Widget) {
        done();
        return;
      }
      existing.addEventListener("load", done, { once: true });
      existing.addEventListener(
        "error",
        () => reject(new Error("SoundCloud Widget script failed")),
        { once: true },
      );
      // Cached script: load may never fire again.
      window.setTimeout(() => {
        if (window.SC?.Widget) done();
      }, 50);
      window.setTimeout(() => {
        if (!window.SC?.Widget) {
          reject(new Error("SoundCloud Widget script timed out"));
        }
      }, 8000);
      return;
    }

    const script = document.createElement("script");
    script.src = WIDGET_API_SRC;
    script.async = true;
    script.onload = done;
    script.onerror = () => reject(new Error("SoundCloud Widget script failed"));
    document.body.appendChild(script);
  });
}

export function useGlobalSoundCloud(): GlobalSoundCloudValue | null {
  return useContext(GlobalSoundCloudContext);
}

/**
 * Persistent SoundCloud transport for the whole locale shell. Mount once in
 * the locale layout so audio keeps playing across page navigations.
 */
export function GlobalSoundCloudProvider({ children }: { children: ReactNode }) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const widgetRef = useRef<SoundCloudWidget | null>(null);
  const playingRef = useRef(false);
  const readyRef = useRef(false);
  /** True only after the header control asks to play. Never set on load. */
  const userRequestedRef = useRef(false);
  /** Station currently loaded in the widget (src or last load()). */
  const loadedStationRef = useRef<StationId | null>(null);
  /** Pending play if the user picks before Widget READY. */
  const pendingStationRef = useRef<StationId | null>(null);
  const [playing, setPlaying] = useState(false);
  const [ready, setReady] = useState(false);
  const [stationId, setStationId] = useState<StationId | null>(null);
  /**
   * Stable iframe seed — set once when warming. Do not change after mount;
   * station switches go through widget.load() so play stays in the tap gesture.
   */
  const [embedSeedId, setEmbedSeedId] = useState<StationId | null>(null);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const stored = readStoredStation();
    setStationId(stored);
    if (stored) {
      setEmbedSeedId(stored);
      loadedStationRef.current = stored;
    }
    setHydrated(true);
  }, []);

  const station = stationId ? STATIONS[stationId] : null;
  const embedSeed = embedSeedId ? STATIONS[embedSeedId] : null;

  useEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe || !embedSeed) {
      widgetRef.current = null;
      readyRef.current = false;
      setReady(false);
      return;
    }

    let cancelled = false;

    function setPlayingState(next: boolean) {
      playingRef.current = next;
      setPlaying(next);
    }

    function stopUnlessRequested(widget: SoundCloudWidget) {
      if (cancelled || userRequestedRef.current) return;
      widget.pause();
      setPlayingState(false);
    }

    function playPendingOrSeed(widget: SoundCloudWidget) {
      const pending = pendingStationRef.current;
      if (!pending || !userRequestedRef.current) {
        stopUnlessRequested(widget);
        return;
      }

      pendingStationRef.current = null;
      const target = STATIONS[pending];
      if (loadedStationRef.current === pending) {
        widget.play();
        return;
      }
      loadedStationRef.current = pending;
      widget.load(target.apiUrl, { auto_play: true });
    }

    function markReady(widget: SoundCloudWidget) {
      if (cancelled) return;
      readyRef.current = true;
      setReady(true);
      if (userRequestedRef.current) {
        playPendingOrSeed(widget);
        return;
      }
      // Widget can start on READY even with auto_play=false.
      stopUnlessRequested(widget);
      window.setTimeout(() => stopUnlessRequested(widget), 500);
      window.setTimeout(() => stopUnlessRequested(widget), 1500);
    }

    readyRef.current = false;
    setReady(false);
    widgetRef.current = null;

    void (async () => {
      try {
        const Widget = await loadWidgetApi();
        if (cancelled || !iframeRef.current) return;

        const widget = Widget(iframeRef.current);
        widgetRef.current = widget;
        loadedStationRef.current = embedSeed.id;

        let readyFired = false;
        widget.bind(Widget.Events.READY, () => {
          readyFired = true;
          markReady(widget);
        });
        widget.bind(Widget.Events.PLAY, () => {
          if (cancelled) return;
          if (!userRequestedRef.current) {
            widget.pause();
            setPlayingState(false);
            return;
          }
          setPlayingState(true);
        });
        widget.bind(Widget.Events.PAUSE, () => {
          if (!cancelled) setPlayingState(false);
        });
        widget.bind(Widget.Events.FINISH, () => {
          if (cancelled) return;
          userRequestedRef.current = false;
          pendingStationRef.current = null;
          setPlayingState(false);
        });

        const probe = () => {
          if (cancelled || readyFired) return;
          widget.getDuration((ms) => {
            if (cancelled || readyFired) return;
            if (typeof ms === "number" && ms > 0) {
              readyFired = true;
              markReady(widget);
            }
          });
        };
        window.setTimeout(probe, 400);
        window.setTimeout(probe, 1200);
        window.setTimeout(probe, 2500);
      } catch {
        /* Header stays clickable; toggle no-ops until a later reload. */
      }
    })();

    return () => {
      cancelled = true;
      widgetRef.current = null;
    };
  }, [embedSeed]);

  const ensureEmbed = useCallback((seed: StationId = WARM_STATION_ID) => {
    setEmbedSeedId((current) => current ?? seed);
  }, []);

  /** Start the SoundCloud iframe early (play button press / picker open). */
  const warmEmbed = useCallback(() => {
    ensureEmbed(stationId ?? WARM_STATION_ID);
  }, [ensureEmbed, stationId]);

  const openPicker = useCallback(() => {
    setPickerOpen(true);
    // Warm the embed while the menu is open so the first station tap can
    // call play()/load(auto_play) inside the user gesture.
    warmEmbed();
  }, [warmEmbed]);

  const closePicker = useCallback(() => setPickerOpen(false), []);

  const pickStation = useCallback(
    (id: StationId) => {
      const next = STATIONS[id];
      writeStoredStation(id);
      setStationId(id);
      setPickerOpen(false);
      userRequestedRef.current = true;
      pendingStationRef.current = id;

      const widget = widgetRef.current;
      // Use readyRef — React `ready` state can lag the Widget READY callback.
      if (widget && readyRef.current) {
        pendingStationRef.current = null;
        if (loadedStationRef.current === id) {
          widget.play();
          return;
        }
        loadedStationRef.current = id;
        widget.load(next.apiUrl, { auto_play: true });
        return;
      }

      // Not READY yet — keep pending; markReady will play/load when the widget binds.
      ensureEmbed(id);
    },
    [ensureEmbed],
  );

  const toggle = useCallback(() => {
    if (!hydrated) return;

    if (pickerOpen) {
      setPickerOpen(false);
      return;
    }

    // Only pause when audio is actually running. A failed first play must not
    // turn the next tap into a no-op "pause".
    if (playingRef.current) {
      const widget = widgetRef.current;
      userRequestedRef.current = false;
      pendingStationRef.current = null;
      playingRef.current = false;
      setPlaying(false);
      widget?.pause();
      return;
    }

    userRequestedRef.current = false;
    pendingStationRef.current = null;
    openPicker();
  }, [hydrated, pickerOpen, openPicker]);

  const value = useMemo(
    () => ({
      ready,
      playing,
      stationId,
      pickerOpen,
      openPicker,
      closePicker,
      pickStation,
      toggle,
      warmEmbed,
      trackUrl: station?.pageUrl ?? null,
    }),
    [
      ready,
      playing,
      stationId,
      pickerOpen,
      openPicker,
      closePicker,
      pickStation,
      toggle,
      warmEmbed,
      station?.pageUrl,
    ],
  );

  return (
    <GlobalSoundCloudContext.Provider value={value}>
      {/*
        Real size + tiny opacity (not display:none / 1×1 / hard clip). SoundCloud
        needs measurable layout for Widget READY; off-screen left:-9999 can break play().
        Seed src is stable after first warm; later stations use widget.load().
      */}
      {embedSeed ? (
        <iframe
          ref={iframeRef}
          id={IFRAME_ID}
          title={embedSeed.label}
          width={300}
          height={166}
          scrolling="no"
          frameBorder="no"
          allow="autoplay; encrypted-media"
          tabIndex={-1}
          aria-hidden
          className="pointer-events-none fixed bottom-0 left-0 z-[-1] h-[166px] w-[300px] opacity-[0.01]"
          src={buildPlayerSrc(embedSeed.apiUrl)}
        />
      ) : null}
      {children}
    </GlobalSoundCloudContext.Provider>
  );
}

/** Header control — same chrome language as ThemeToggle, plus a fun first-play vibe picker. */
export function SoundCloudHeaderToggle() {
  const player = useGlobalSoundCloud();
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!player?.pickerOpen) return;

    function onPointerDown(event: PointerEvent) {
      const root = rootRef.current;
      if (!root?.contains(event.target as Node)) {
        player?.closePicker();
      }
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") player?.closePicker();
    }

    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [player]);

  if (!player) return null;

  const station = player.stationId ? STATIONS[player.stationId] : null;
  const label = station?.label ?? "Pick a vibe";
  const ariaLabel = player.pickerOpen
    ? "Close vibe picker"
    : player.playing
      ? `Pause ${label}`
      : "Pick a vibe — Popi or Wawawa";

  return (
    <div ref={rootRef} className="relative shrink-0">
      <button
        type="button"
        onPointerDown={() => player.warmEmbed()}
        onClick={player.toggle}
        aria-label={ariaLabel}
        title={ariaLabel}
        aria-pressed={player.playing}
        aria-expanded={player.pickerOpen}
        aria-haspopup="dialog"
        aria-busy={Boolean(station) && !player.ready && player.playing}
        className={`
          flex h-9 w-9 items-center justify-center rounded-full
          bg-white/85 shadow-sm ring-1 backdrop-blur
          transition-[color,box-shadow,ring-color] active:scale-95
          dark:bg-neutral-800/85
          ${
            player.playing || player.pickerOpen
              ? "text-rose-600 ring-rose-400/70 hover:text-rose-700 dark:text-rose-300 dark:ring-rose-300/50 dark:hover:text-rose-200"
              : "text-neutral-600 ring-neutral-200/70 hover:text-neutral-900 dark:text-neutral-300 dark:ring-neutral-700/70 dark:hover:text-neutral-100"
          }
        `}
      >
        {player.playing ? (
          <span className="sc-eq" aria-hidden>
            <span className="sc-eq__bar" />
            <span className="sc-eq__bar" />
            <span className="sc-eq__bar" />
          </span>
        ) : (
          <Play className="h-4 w-4 translate-x-px" aria-hidden />
        )}
      </button>

      {player.pickerOpen ? (
        <div
          role="dialog"
          aria-label="Pick a vibe"
          className="
            sc-vibe-pop absolute right-0 top-full z-50 mt-2 w-[13.5rem]
            origin-top-right rounded-2xl bg-white/95 p-2 shadow-lg
            ring-1 ring-neutral-200/80 backdrop-blur
            dark:bg-neutral-900/95 dark:ring-neutral-700/80
          "
        >
          <p className="px-1.5 pb-1.5 pt-0.5 text-center text-[11px] font-semibold tracking-wide text-neutral-500 dark:text-neutral-400">
            Who&apos;s on the aux?
          </p>
          <div className="grid gap-1.5">
            {STATION_ORDER.map((id, index) => {
              const option = STATIONS[id];
              const selected = player.stationId === id;
              return (
                <button
                  key={id}
                  type="button"
                  onPointerDown={(event) => {
                    // Start in the pointer gesture (more reliable than click on iOS).
                    if (event.button !== 0) return;
                    event.preventDefault(); // suppress duplicate click after this pick
                    player.pickStation(id);
                  }}
                  onKeyDown={(event) => {
                    if (event.key !== "Enter" && event.key !== " ") return;
                    event.preventDefault();
                    player.pickStation(id);
                  }}
                  className={`
                    sc-vibe-option group flex flex-col items-start rounded-xl px-3 py-2.5 text-left
                    transition-[transform,background-color,box-shadow] active:scale-[0.98]
                    ${
                      selected
                        ? "bg-rose-500 text-white shadow-sm shadow-rose-500/30"
                        : "bg-neutral-100/90 text-neutral-800 hover:bg-rose-50 dark:bg-neutral-800/90 dark:text-neutral-100 dark:hover:bg-rose-950/50"
                    }
                  `}
                  style={{ animationDelay: `${80 + index * 70}ms` }}
                >
                  <span className="text-sm font-bold tracking-tight">
                    {option.name}
                  </span>
                  <span
                    className={`text-[11px] leading-tight ${
                      selected
                        ? "text-white/85"
                        : "text-neutral-500 dark:text-neutral-400"
                    }`}
                  >
                    {option.blurb}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      ) : null}
    </div>
  );
}
