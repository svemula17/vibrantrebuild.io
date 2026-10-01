"use client";

import { useEffect, useRef, useState } from "react";
import manifest from "@/content/hero-video.json";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const POSTER = `${BASE}/media/products-hero-poster.webp`;

/* The first ten seconds of the cut fly through the agent layer's tool cards
   faster than they can be read, so they play at 0.4x; from ten seconds on the
   cut plays at its own pace. Measured in footage time, not wall-clock time. */
const SLOW_UNTIL = 10;
const SLOW_RATE = 0.4;
/* Seconds into the cut when its own closing headline takes the top of the
   frame, which is where the page's heading sits. */
const FINALE_AT = 25.8;

type EncodeKey = keyof typeof manifest;

/* A frame no wider than 1280 device pixels gets the 720p encode. */
function pickEncode(frame: HTMLElement): EncodeKey {
  return frame.clientWidth * (window.devicePixelRatio || 1) <= 1280 ? "720" : "1080";
}

/* The video is served as ~180KB parts (see scripts/split-video.mjs for why).
   Fetch them all, refuse the result unless the total length is exactly what
   the manifest says, and hand the browser one Blob. A missing or short part
   means the poster simply stays up. */
async function loadEncode(key: EncodeKey, signal: AbortSignal): Promise<string | null> {
  const enc = manifest[key];
  const buffers = await Promise.all(
    enc.parts.map(async (p) => {
      const res = await fetch(`${BASE}${p}`, { signal });
      if (!res.ok) throw new Error(`part ${p}: ${res.status}`);
      return res.arrayBuffer();
    })
  );
  const total = buffers.reduce((n, b) => n + b.byteLength, 0);
  if (total !== enc.bytes) return null;
  return URL.createObjectURL(new Blob(buffers, { type: "video/mp4" }));
}

/**
 * Products hero. The film is the background of the whole band: full width,
 * at its own 16:9, object-fit: contain, on the film's own ground (#F2F2F2), so
 * no part of the frame is ever cropped — its cards pan right off the left and
 * right edges, and its captions sit in the bottom-left corner.
 *
 * The heading is one line across the top strip the cut keeps clear, and steps
 * aside for the cut's closing seconds. On phones it sits under the frame.
 *
 * Resting state is the poster. The film plays only by script, and only when
 * motion is welcome: never under prefers-reduced-motion, on Save-Data or a
 * 2G/3G connection, in a hidden tab, off screen, or after the reader presses
 * Pause. Without JavaScript the poster and the heading are the hero.
 */
export function ProductsHeroVideo({ children }: { children: React.ReactNode }) {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<string | null>(null);
  const [allowed, setAllowed] = useState(false); // motion is welcome on this device
  const [onScreen, setOnScreen] = useState(true);
  const [hidden, setHidden] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [finale, setFinale] = useState(false);

  // Is motion welcome at all? Decided once the page is running in a browser.
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    const frugal = Boolean(conn?.saveData) || /(^|-)2g|3g/.test(conn?.effectiveType ?? "");
    const decide = () => setAllowed(!reduce.matches && !frugal);
    decide();
    reduce.addEventListener("change", decide);
    const onVis = () => setHidden(document.hidden);
    onVis();
    document.addEventListener("visibilitychange", onVis);
    return () => {
      reduce.removeEventListener("change", decide);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Fetch the parts once, the first time the film could actually play.
  const wanted = allowed && onScreen && !hidden;
  useEffect(() => {
    if (!wanted || src || !frameRef.current) return;
    const ctrl = new AbortController();
    let url: string | null = null;
    loadEncode(pickEncode(frameRef.current), ctrl.signal)
      .then((u) => {
        url = u;
        if (u && !ctrl.signal.aborted) setSrc(u);
      })
      .catch(() => {
        /* the poster stays up */
      });
    return () => {
      ctrl.abort();
      // an unfinished load that resolved after unmount
      if (url && !src) URL.revokeObjectURL(url);
    };
    // src is deliberately read, not depended on: one successful load is enough
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [wanted]);

  useEffect(() => () => { if (src) URL.revokeObjectURL(src); }, [src]);

  // Speed and the finale, both driven by footage time.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const onTime = () => {
      const t = video.currentTime;
      setFinale(t >= FINALE_AT);
      const rate = t < SLOW_UNTIL ? SLOW_RATE : 1;
      if (video.playbackRate !== rate) video.playbackRate = rate;
    };
    const events = ["timeupdate", "play", "seeked", "loadeddata"] as const;
    events.forEach((e) => video.addEventListener(e, onTime));
    return () => events.forEach((e) => video.removeEventListener(e, onTime));
  }, []);

  const play = Boolean(src) && wanted && !userPaused;
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !src) return;
    if (play) {
      video.playbackRate = video.currentTime < SLOW_UNTIL ? SLOW_RATE : 1;
      video.play().catch(() => {
        /* autoplay refused: the poster or the current frame stays */
      });
    } else {
      video.pause();
    }
  }, [play, src]);

  return (
    <section ref={sectionRef} className="pv-hero" aria-labelledby="products-heading">
      <div ref={frameRef} className="pv-hero-frame">
        <video
          ref={videoRef}
          className="pv-hero-media"
          src={src ?? undefined}
          poster={POSTER}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          tabIndex={-1}
          disablePictureInPicture
        />
      </div>
      <div className="pv-hero-copy" data-finale={finale && play ? "true" : "false"}>
        {children}
      </div>
      {/* Outside the frame and outside the copy: on a phone it sits under the
          heading so nothing covers the film, and it must not fade out with the
          heading during the finale. */}
      {src && allowed && (
        <button
          type="button"
          className="pv-hero-pause"
          aria-pressed={userPaused}
          onClick={() => setUserPaused((p) => !p)}
        >
          <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true">
            {userPaused ? <path d="M8 5v14l11-7z" /> : <path d="M6 5h4v14H6zM14 5h4v14h-4z" />}
          </svg>
          {userPaused ? "Play video" : "Pause video"}
        </button>
      )}
      <p className="sr-only">
        A thirty-second animation in three parts. AI agents call tools on their own, and a gateway
        stops a call carrying a poisoned instruction. The brokers, gateways and meshes between
        services are mapped and scored, read-only. A cloud attack path from the internet to a
        data store is closed, and the fix is proven by a re-scan. It ends on the line: one
        platform, three layers, security you can prove, from the cloud to the agent.
      </p>
    </section>
  );
}
