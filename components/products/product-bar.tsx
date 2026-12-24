"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

/* The product bar: three links that stay on screen while the three products
   scroll under it, so any product is one tap away from anywhere.

   It is plain anchors and `position: sticky`, so it works with no script at
   all. Script only adds three things:
     1. which product is on screen (aria-current on its link),
     2. opening a <details> row when a link or the address bar points at it,
        because a browser scrolls to a closed <details> but leaves it shut, and
     3. keeping the Back button honest after an in-page link (see
        keepRouterState below). */

type Item = { slug: string; name: string; label: string };

export function ProductBar({ items }: { items: Item[] }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const nav = ref.current;
    if (!nav) return;

    /* From here the bar tracks scrolling itself, so the no-script highlight
       (which follows the URL fragment) steps aside. */
    nav.classList.add("is-live");

    const links = new Map<string, HTMLAnchorElement>();
    nav.querySelectorAll<HTMLAnchorElement>("a[href^='#']").forEach((a) => {
      links.set(a.hash.slice(1), a);
    });
    const sections = items
      .map((i) => document.getElementById(i.slug))
      .filter((el): el is HTMLElement => el !== null);

    const onScreen = new Set<string>();
    const paint = () => {
      // Sections are stacked, so at most one crosses the reading line.
      const current = items.find((i) => onScreen.has(i.slug))?.slug ?? null;
      links.forEach((a, slug) => {
        if (slug === current) a.setAttribute("aria-current", "location");
        else a.removeAttribute("aria-current");
      });
    };
    /* A thin line 40% down the viewport: whichever product crosses it is the
       one being read. Never rewrites the URL while scrolling. */
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) onScreen.add(e.target.id);
          else onScreen.delete(e.target.id);
        });
        paint();
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((s) => io.observe(s));

    const openTarget = (id: string) => {
      if (!id) return;
      const el = document.getElementById(id);
      if (el instanceof HTMLDetailsElement) el.open = true;
    };
    const fromHash = () => {
      let id = "";
      try {
        id = decodeURIComponent(window.location.hash.slice(1));
      } catch {
        return;
      }
      openTarget(id);
    };
    /* Runs before the browser follows the link, so the row is already open
       when the page scrolls to it, including when the hash does not change. */
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href^='#']") as HTMLAnchorElement | null;
      if (a) openTarget(a.hash.slice(1));
    };

    /* Every in-page link on this page is a plain fragment anchor, and the
       browser gives the history entry it creates for one no state. Next's
       router ignores a popstate with no state, so after following such a link
       and then leaving the page, Back changed the address but left the other
       page on screen. Copy the router's own state onto the browser's entry.
       (Plain anchors are kept on purpose: :target, hashchange and the
       keyboard's focus starting point all depend on native navigation.) */
    let routerState = window.history.state;
    const keepRouterState = () => {
      const s = window.history.state;
      if (s?.__NA) routerState = s;
      else if (s == null && routerState?.__NA) {
        window.history.replaceState(routerState, "", window.location.href);
      }
    };

    fromHash();
    window.addEventListener("hashchange", keepRouterState);
    window.addEventListener("hashchange", fromHash);
    document.addEventListener("click", onClick);
    return () => {
      io.disconnect();
      window.removeEventListener("hashchange", keepRouterState);
      window.removeEventListener("hashchange", fromHash);
      document.removeEventListener("click", onClick);
      nav.classList.remove("is-live");
    };
  }, [items]);

  return (
    <nav ref={ref} className="pd-bar" aria-label="Products on this page">
      <div className="container pd-bar-in">
        <ul>
          {items.map((i) => (
            <li key={i.slug}>
              <a href={`#${i.slug}`}>
                <b>{i.name}</b>
                <span>{i.label}</span>
              </a>
            </li>
          ))}
        </ul>
        <Link href="/contact" className="btn-primary pd-bar-cta">
          Request a walkthrough&nbsp;&rarr;
        </Link>
      </div>
    </nav>
  );
}
