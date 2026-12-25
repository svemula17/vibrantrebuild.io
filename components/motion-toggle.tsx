"use client";

import { useEffect, useState, useSyncExternalStore, type MouseEvent } from "react";
import { MOTION_KEY as KEY } from "@/lib/motion";

/* One switch for every animation on the site that loops for as long as the
   page is open: the security bands, the hero grids, the logo marquee, the
   capability flow. Anything that moves on its own for more than five seconds
   needs a way to stop it (WCAG 2.2.2), and a reader who has not set "reduce
   motion" in their system had none.

   The choice lives in one attribute, <html data-motion="off">, which the
   stylesheet reads (see "Motion switch" in globals.css), and is remembered in
   localStorage so it holds from page to page and visit to visit. An inline
   script in the root layout puts it back before the first paint (lib/motion.ts);
   the hook below keeps it in step afterwards. */

const listeners = new Set<() => void>();

const isOff = () => document.documentElement.dataset.motion === "off";
const subscribe = (cb: () => void) => {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
};

export function setMotionOff(off: boolean) {
  const root = document.documentElement;
  if (off) root.dataset.motion = "off";
  else delete root.dataset.motion;
  try {
    if (off) window.localStorage.setItem(KEY, "off");
    else window.localStorage.removeItem(KEY);
  } catch {
    /* Private mode or storage disabled: the switch still works for this page. */
  }
  listeners.forEach((l) => l());
}

/** True while the reader has motion switched off. False on the server. */
export function useMotionOff() {
  return useSyncExternalStore(subscribe, isOff, () => false);
}

/** Keeps this page in step with the remembered choice. Mounted once. On
    mount it covers a page whose inline script could not run; after that it
    follows a change made in another tab (`storage`) and a page brought back
    from the back/forward cache (`pageshow`), which otherwise kept whatever
    state it was left in. It only reads storage, never writes it. */
export function useRestoreMotionChoice() {
  useEffect(() => {
    const sync = () => {
      let stored: boolean;
      try {
        stored = window.localStorage.getItem(KEY) === "off";
      } catch {
        return; /* No storage, nothing to follow. */
      }
      if (stored === isOff()) return;
      /* Pausing can make the page taller above the reader (see press()
         below). Hold whatever is in the middle of the window where it was,
         for a browser that does not anchor scrolling by itself. */
      const held = document.elementFromPoint(window.innerWidth / 2, window.innerHeight / 2);
      const before = held?.getBoundingClientRect().top;
      const root = document.documentElement;
      if (stored) root.dataset.motion = "off";
      else delete root.dataset.motion;
      if (held && before !== undefined) {
        const moved = held.getBoundingClientRect().top - before;
        if (moved) window.scrollBy({ top: moved, behavior: "instant" });
      }
      listeners.forEach((l) => l());
    };
    const onStorage = (e: StorageEvent) => {
      if (e.key === KEY || e.key === null) sync();
    };
    sync();
    window.addEventListener("storage", onStorage);
    window.addEventListener("pageshow", sync);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("pageshow", sync);
    };
  }, []);
}

/** The switch itself. `band` is the round icon button that sits in the corner
    of an animated band; `footer` is the text button in the first column of
    the footer every page carries. Neither is rendered until script has run,
    so a page without script never shows a button that does nothing. */
export function MotionToggle({ variant }: { variant: "band" | "footer" }) {
  const off = useMotionOff();
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  if (!ready) return null;

  /* Pausing wraps the logo rail on the two pages that have one, which makes
     the page up to 720px taller above the button. Browsers that anchor
     scrolling absorb that; in one that does not, the button slid out from
     under the pointer. Put it back where it was pressed. */
  const press = (e: MouseEvent<HTMLButtonElement>) => {
    const button = e.currentTarget;
    const before = button.getBoundingClientRect().top;
    setMotionOff(!off);
    const moved = button.getBoundingClientRect().top - before;
    if (moved) window.scrollBy({ top: moved, behavior: "instant" });
  };

  const label = off ? "Play animations" : "Pause animations";
  const icon = off ? (
    <path d="M8 5.5v13l10.5-6.5z" fill="currentColor" stroke="none" />
  ) : (
    <path d="M8.5 5.5v13M15.5 5.5v13" />
  );

  if (variant === "band") {
    return (
      <button
        type="button"
        data-motion-toggle
        onClick={press}
        aria-label={label}
        title={label}
        className="motion-toggle-band"
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          {icon}
        </svg>
      </button>
    );
  }

  return (
    <button
      type="button"
      data-motion-toggle
      onClick={press}
      className="btn border border-white/35 text-white hover:bg-white hover:text-brand-700 gap-1.5 px-3 py-1.5 text-xs"
    >
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {icon}
      </svg>
      {label}
    </button>
  );
}
