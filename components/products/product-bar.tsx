"use client";

import Link from "next/link";
import { useEffect } from "react";

/* The product bar: the three products, one tap apart, on every product page.
   It stays on screen under the header while the page scrolls, and marks the
   product you are reading (aria-current="page", set in the HTML).

   The links are pages, so the bar works with no script at all. Script adds
   two things for the page it sits on, both about in-page links:
     1. opening a <details> row when a link or the address bar points at it,
        because a browser scrolls to a closed <details> but leaves it shut, and
     2. keeping the Back button honest after an in-page link (see
        keepRouterState below). */

type Item = { slug: string; name: string; label: string; href: string };

export function ProductBar({ items, current }: { items: Item[]; current: string }) {
  useEffect(() => {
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
      window.removeEventListener("hashchange", keepRouterState);
      window.removeEventListener("hashchange", fromHash);
      document.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <nav className="pd-bar" aria-label="Vibrant security products">
      <div className="container pd-bar-in">
        <ul>
          {items.map((i) => (
            <li key={i.slug}>
              <Link href={i.href} aria-current={i.slug === current ? "page" : undefined}>
                <b>{i.name}</b>
                <span>{i.label}</span>
              </Link>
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
