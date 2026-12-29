"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties, type MouseEvent as ReactMouseEvent } from "react";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { navigationItems, siteSettings } from "@/content/site-content";
import { isProductPath, productNav } from "@/content/product-nav";
import logoSrc from "@/vibrant-logo-header.png";

/* Services mega-menu, grouped like the big-firm pattern, all Vibrant content.
   Seven services; SAP depth lives inside the SAP Solutions page.

   Each row carries a one-line blurb, because a list of ten titles asks the
   reader to already know what "Zero Trust Architecture" buys them. The icon is
   the same 24px stroke set the service cards use, so a row here and a card on
   /services read as the same thing. */
type MenuLink = { label: string; href: string; blurb?: string; icon?: string };

const SERVICES_MENU: { heading: string; links: MenuLink[] }[] = [
  {
    heading: "Security",
    links: [
      {
        label: "Cybersecurity & Compliance",
        href: "/services/cybersecurity",
        blurb: "Detect, analyze, respond and predict on one spine",
        icon: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"
      },
      {
        label: "Zero Trust Architecture",
        href: "/services/zero-trust-architecture",
        blurb: "Identity-first access, segment by segment",
        icon: "M12 2a5 5 0 0 0-5 5v3H5v12h14V10h-2V7a5 5 0 0 0-5-5zm-3 8V7a3 3 0 0 1 6 0v3"
      },
      {
        label: "Managed Detection & Response",
        href: "/services/managed-detection-response",
        blurb: "24×7 SOC cover, containment in minutes",
        icon: "M2 12h4l3 8 4-16 3 8h6"
      },
      {
        label: "Compliance Readiness",
        href: "/services/compliance-readiness",
        blurb: "SOC 2, HIPAA, PCI and CMMC, evidence as you go",
        icon: "M9 11l3 3L22 4M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"
      }
    ]
  },
  {
    heading: "AI",
    links: [
      {
        label: "Generative AI",
        href: "/services/ai-readiness",
        blurb: "Start with the workflow, not the model",
        icon: "M12 3v3m0 12v3M3 12h3m12 0h3M5.6 5.6l2.1 2.1m8.6 8.6 2.1 2.1m0-12.8-2.1 2.1m-8.6 8.6-2.1 2.1M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z"
      },
      {
        label: "AI Digital Experience",
        href: "/services/ai-digital-experience",
        blurb: "Interfaces that adapt to the person using them",
        icon: "M3 3h18v13H3zM8 21h8M12 16v5"
      }
    ]
  },
  {
    heading: "ERP",
    links: [
      {
        label: "ERP & Enterprise Applications",
        href: "/services/erp-optimization",
        blurb: "SAP, Oracle and S/4HANA on a clean core",
        icon: "M3 7h18v4H3zm0 6h18v4H3zM7 7V3m10 4V3M7 21v-4m10 4v-4"
      }
    ]
  },
  {
    heading: "Cloud & Data",
    links: [
      {
        label: "Cloud & Platform Engineering",
        href: "/services/cloud-modernization",
        blurb: "Migration and platform work that survives audit",
        icon: "M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"
      },
      {
        label: "Automation & Managed IT",
        href: "/services/managed-it",
        blurb: "Run the estate, automate the repetitive parts",
        icon: "M10.3 3.6a2 2 0 0 1 3.4 0l7 12.1a2 2 0 0 1-1.7 3H5a2 2 0 0 1-1.7-3zM12 9v4m0 4h.01"
      },
      {
        label: "Data & Analytics",
        href: "/services/data-analytics",
        blurb: "One governed number the business agrees on",
        icon: "M3 3v18h18M7 15l4-5 3 3 5-7"
      }
    ]
  },
  {
    heading: "Explore",
    links: [
      { label: "All services", href: "/services" },
      { label: "Industries", href: "/industries" },
      { label: "S/4HANA Cost Calculator", href: "/resources/sap-cost-calculator" },
      { label: "Guides & insights", href: "/resources" }
    ]
  }
];

/* The desktop row. Resources is pulled out of the list and shown as the
   button on the right. */
const DESKTOP_NAV = navigationItems.filter((item) => item.href !== "/resources");
const SERVICES_INDEX = DESKTOP_NAV.findIndex((item) => item.href === "/services");

/* The mobile drawer reads this rather than navigationItems directly. It is a
   flat list: the three products follow "Products" as indented rows (on
   desktop they are that item's dropdown), and the Company sub-links, which
   have no top-level home on mobile, are appended. */
const MOBILE_NAV: { href: string; label: string; blurb?: string; sub?: boolean }[] = [
  ...navigationItems
    .filter((n) => n.href !== "/about")
    .flatMap((n) =>
      n.href === "/products"
        ? [n, ...productNav.map((p) => ({ href: p.href, label: p.name, blurb: p.label, sub: true }))]
        : [n]
    ),
  { href: "/about", label: "About Us" },
  { href: "/team", label: "Leadership" },
  { href: "/careers", label: "Careers" },
  { href: "/partners", label: "Partners" },
  { href: "/social-responsibility", label: "Social Responsibility" }
];

/* About dropdown, compact section menu (reference-style, our content) */
const ABOUT_MENU: [string, string][] = [
  ["About Us", "/about"],
  ["Leadership", "/team"],
  ["Careers", "/careers"],
  ["Partners", "/partners"],
  ["Social Responsibility", "/social-responsibility"],
  ["Vision", "/about#vision"],
  ["Core Values", "/about#values"]
];

/* The two small dropdowns that hang from a nav item: Products (the three
   products, each with a line saying what it is) and Company. Keyed by the
   nav item's href. Services is not here: its menu is the full-width panel. */
type ListLink = { label: string; href: string; blurb?: string };
const NAV_LISTS: Record<string, { id: string; links: ListLink[] }> = {
  "/products": {
    id: "nav-menu-products",
    links: productNav.map((p) => ({ label: p.name, href: p.href, blurb: p.label }))
  },
  "/about": {
    id: "nav-menu-company",
    links: ABOUT_MENU.map(([label, href]) => ({ label, href }))
  }
};

export function Header() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  /* Which small dropdown is open, by its nav item's href ("/products" or
     "/about"), or null. One value, so the two can never be open together. */
  const [listOpen, setListOpen] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  /* framer-motion writes an inline opacity onto a layoutId element on the
     client that the static export does not contain, so hydration fails with
     React #418. Render the plain span until mounted, then upgrade. */
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();
  /* A product's own page lives under /vibrant/, outside /products, but it
     belongs to the Products item: that is the one to light up there. */
  const navPath = isProductPath(pathname) ? "/products" : pathname;
  /* Picks which featured card the Services menu shows. */
  const onSecurity =
    navPath.startsWith("/services/cybersecurity") || navPath.startsWith("/products");

  /* Only the most specific match is active. A plain prefix test lit up both
     Cybersecurity and Services on /services/cybersecurity/, because that path
     starts with /services/ too — which also gave two elements the same
     layoutId and made the underline fight itself. Longest href wins, so a
     child page with no nav entry of its own (say /services/erp-optimization/)
     still highlights its parent. */
  const activeHref = navigationItems
    .filter((n) => n.href !== "/" && (navPath === n.href || navPath.startsWith(n.href + "/")))
    .sort((a, b) => b.href.length - a.href.length)[0]?.href;
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const listTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const listIntent = useRef<ReturnType<typeof setTimeout> | null>(null);
  const megaIntent = useRef<ReturnType<typeof setTimeout> | null>(null);
  const megaScrollRef = useRef<HTMLDivElement>(null);
  /* When hover or focus last opened each menu. A tap on a chevron, and a
     click with a mouse already resting on it, first opens the menu through
     the item's mouseenter and then delivers the click, which toggled it shut
     again: the first tap on a tablet appeared to do nothing. */
  const megaOpenedAt = useRef(0);
  const listOpenedAt = useRef<Record<string, number>>({});
  const JUST_OPENED_MS = 400;
  /* How long the pointer has to stay on "Services" before its panel opens.
     Short normally, so a pointer flicked across the header on its way
     somewhere else does not flash a full-width panel over the page. Longer
     while the Products or Company list is open: that list is wider than its
     item, so a hand moving from "Products" down to the right-hand part of
     the list crosses the "Services" item on the way, and the panel used to
     open there and take the list away. */
  const MEGA_INTENT_MS = 90;
  const MEGA_INTENT_OVER_LIST_MS = 180;

  const clearTimers = () => {
    for (const t of [closeTimer, listTimer, listIntent, megaIntent]) {
      if (t.current) clearTimeout(t.current);
      t.current = null;
    }
  };

  const openMega = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    if (listIntent.current) clearTimeout(listIntent.current);
    if (megaIntent.current) clearTimeout(megaIntent.current);
    if (!servicesOpen) megaOpenedAt.current = Date.now();
    setServicesOpen(true);
    /* Products sits next to Services: without this, moving the pointer from
       one to the other left the small list hanging over the panel. */
    setListOpen(null);
  };
  /* The pointer arriving on "Services" or on its open panel. Keyboard focus
     does not wait: it calls openMega directly. */
  const hoverMega = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    if (megaIntent.current) clearTimeout(megaIntent.current);
    if (servicesOpen) return;
    megaIntent.current = setTimeout(openMega, listOpen ? MEGA_INTENT_OVER_LIST_MS : MEGA_INTENT_MS);
  };
  const scheduleMegaClose = () => {
    if (megaIntent.current) clearTimeout(megaIntent.current);
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setServicesOpen(false), 150);
  };
  /* Hover alone strands touch users: tapping "Services" or "Company" just
     navigates, so the menu is unreachable on a phone or a trackpad tap. The
     chevron is a real button that toggles, which also makes the menus
     keyboard-operable.
     The "just opened" guard is for a pointer only (a click made by Enter or
     Space reports detail 0 and always toggles), and it is used up by the
     click it protects, so the next click closes the menu however soon it
     comes. */
  const toggleMega = (e: ReactMouseEvent) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    if (megaIntent.current) clearTimeout(megaIntent.current);
    const justOpened = e.detail !== 0 && Date.now() - megaOpenedAt.current < JUST_OPENED_MS;
    megaOpenedAt.current = 0;
    setListOpen(null);
    setServicesOpen((v) => (v && justOpened ? true : !v));
  };
  const toggleList = (href: string, e: ReactMouseEvent) => {
    if (listTimer.current) clearTimeout(listTimer.current);
    if (listIntent.current) clearTimeout(listIntent.current);
    if (megaIntent.current) clearTimeout(megaIntent.current);
    const justOpened = e.detail !== 0 && Date.now() - (listOpenedAt.current[href] ?? 0) < JUST_OPENED_MS;
    listOpenedAt.current[href] = 0;
    setServicesOpen(false);
    setListOpen((cur) => (cur === href ? (justOpened ? href : null) : href));
  };

  const openList = (href: string) => {
    if (listTimer.current) clearTimeout(listTimer.current);
    if (megaIntent.current) clearTimeout(megaIntent.current);
    if (listOpen !== href) listOpenedAt.current[href] = Date.now();
    setListOpen(href);
  };
  /* The pointer arriving on an item that has a list. While the Services panel
     is open the list waits a moment: a hand travelling from "Services" down
     to the panel's left columns crosses "Products" on the way, and the list
     would otherwise drop over the links it was heading for. Once it does
     open, the panel closes, so the two are never stacked. */
  const hoverList = (href: string) => {
    if (listIntent.current) clearTimeout(listIntent.current);
    if (!servicesOpen) {
      openList(href);
      return;
    }
    listIntent.current = setTimeout(() => {
      if (closeTimer.current) clearTimeout(closeTimer.current);
      setServicesOpen(false);
      openList(href);
    }, 160);
  };
  /* Closes only the list it was started for: a late timer from Products must
     not shut Company, which may have opened since. */
  const scheduleListClose = (href: string) => {
    if (listIntent.current) clearTimeout(listIntent.current);
    if (listTimer.current) clearTimeout(listTimer.current);
    listTimer.current = setTimeout(() => setListOpen((cur) => (cur === href ? null : cur)), 150);
  };

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* A new page closes everything, and drops any timer still waiting: a tap
     on a nav link starts the hover timers too, and one of them used to fire
     after the navigation and open a list over the page just arrived at. */
  useEffect(() => {
    clearTimers();
    setOpen(false);
    setServicesOpen(false);
    setListOpen(null);
    return clearTimers;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  /* Dropdowns: Escape and outside-click close them */
  useEffect(() => {
    if (!servicesOpen && !listOpen) return;
    const closeAll = () => {
      clearTimers();
      setServicesOpen(false);
      setListOpen(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      /* A closed menu is inert, so a link inside it that had focus would
         drop it to the page. Hand focus to the button that owns the menu
         first; the button does not reopen it (only the link opens on focus). */
      const at = document.activeElement;
      const menu = at instanceof HTMLElement ? at.closest<HTMLElement>('[id^="nav-menu-"]') : null;
      if (menu) headerRef.current?.querySelector<HTMLElement>(`button[aria-controls="${menu.id}"]`)?.focus();
      closeAll();
    };
    const onDown = (e: MouseEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) closeAll();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
    };
  }, [servicesOpen, listOpen]);

  /* The Services scroller, each time it opens. Back to the top: it kept the
     position it was left at, so it could reopen with its headings under the
     header. And while the window is too short for it, wheel and arrow keys
     stay inside it instead of carrying on into the page hidden behind. Only
     then: where nothing is cut, the wheel over the panel still moves the
     page, which `overscroll-behavior: contain` set in CSS would stop. */
  useEffect(() => {
    if (!servicesOpen) return;
    const el = megaScrollRef.current;
    if (!el) return;
    el.scrollTop = 0;
    const fit = () => {
      el.style.overscrollBehavior = el.scrollHeight > el.clientHeight + 1 ? "contain" : "";
    };
    fit();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, [servicesOpen]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  /* Mobile menu: focus in on open, trap Tab, Escape closes + restores focus */
  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    panel?.querySelector<HTMLElement>("a, button")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (e.key !== "Tab" || !panel) return;
      const items = panel.querySelectorAll<HTMLElement>("a, button");
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      ref={headerRef}
      /* The menus open when their nav link takes focus. Close them once
         focus lands outside the header, so neither is left open over the page
         below. This is the only close-on-blur for Services: its panel follows
         Resources in tab order, so closing it when focus left the nav item
         would make the panel unreachable. Only on a real destination: a null
         target is a click on bare panel area or the window losing focus. */
      onBlur={(e) => {
        const to = e.relatedTarget;
        if (to instanceof Node && !e.currentTarget.contains(to)) {
          setServicesOpen(false);
          setListOpen(null);
        }
      }}
      className={`sticky top-0 z-40 w-full relative transition-all duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-md shadow-[0_1px_0_0_rgba(15,31,51,0.06)]"
          : "bg-white"
      }`}
    >
      {/* Top announcement strip, home page only, hides on scroll */}
      {pathname === "/" && (
        <div
          className={`w-full bg-brand-800 text-white text-xs transition-all duration-300 overflow-hidden ${
            scrolled ? "max-h-0 py-0 opacity-0" : "max-h-16 py-2 opacity-100"
          }`}
        >
          {/* max-h-16 above, not max-h-10: on a phone with enlarged text the
              address wraps to a second line, which the lower cap cut off
              whole while leaving its link in the tab order. */}
          <div className="container flex items-center justify-center gap-x-4 gap-y-0 flex-wrap">
            <span className="hidden sm:inline text-white/90">Princeton, NJ · Hyderabad, IN</span>
            <span className="hidden sm:inline text-white/50" aria-hidden="true">|</span>
            <a href={`tel:${siteSettings.phonePrimary}`} className="font-semibold hover:underline underline-offset-2">
              {siteSettings.phonePrimary}
            </a>
            <span className="text-white/50" aria-hidden="true">|</span>
            <a href={`mailto:${siteSettings.email}`} className="text-white/90 hover:text-white hover:underline underline-offset-2 transition-colors">
              {siteSettings.email}
            </a>
          </div>
        </div>
      )}
      {/* Heights in rem (72px / 80px / 92px at the usual text size), because
          what the row holds is sized in rem: with enlarged text a 72px row
          held a 96px logo, which hung out over the page below. --hdr-h in
          globals.css carries the same three values. */}
      <div className="container flex h-[4.5rem] md:h-20 lg:h-[5.75rem] items-center justify-between gap-6">
        <Link href="/" aria-label={`${siteSettings.brandName} home`} className="shrink-0">
          <Image
            src={logoSrc}
            alt="Vibrant Inc"
            width={240}
            height={203}
            priority
            className="h-12 md:h-14 lg:h-16 w-auto object-contain"
          />
        </Link>

        {/* Desktop nav. Resources is pulled out of the list and rendered as the
            right-side utility button instead */}
        {/* The nav and the Services item fill the row's height, so the pointer
            passes from the item straight into the panel below it. Centred in
            the row there were 28px of header between the two, and a slow
            hand lost the menu on the way down. */}
        <nav className="hidden lg:flex items-center self-stretch gap-0.5" aria-label="Primary">
          {DESKTOP_NAV.map((item, index) => {
            const active = item.href === "/" ? pathname === "/" : item.href === activeHref;
            const isServices = item.href === "/services";
            const list = NAV_LISTS[item.href];
            const hasMenu = isServices || !!list;
            const menuOpen = isServices ? servicesOpen : list ? listOpen === item.href : false;
            /* A list that comes before Services in the row (Products) closes
               the panel when focus reaches it, as the pointer does; the two
               were drawn on top of each other. Company comes after Services
               and must not: the panel's links follow it in the tab order. */
            const focusFn = isServices
              ? openMega
              : list
                ? () => {
                    if (index < SERVICES_INDEX) setServicesOpen(false);
                    openList(item.href);
                  }
                : undefined;
            const enterFn = isServices ? hoverMega : list ? () => hoverList(item.href) : undefined;
            const closeFn = isServices ? scheduleMegaClose : list ? () => scheduleListClose(item.href) : undefined;
            const toggleFn = isServices
              ? toggleMega
              : list
                ? (e: ReactMouseEvent) => toggleList(item.href, e)
                : undefined;
            return (
              <span
                key={item.href}
                className={`inline-flex items-center${list ? " relative" : ""}${isServices ? " self-stretch" : ""}`}
                onMouseEnter={enterFn}
                onMouseLeave={closeFn}
                /* A list (Products, Company) sits inside its item, so it can
                   close as soon as focus moves on to the next one. Left open,
                   it covered the Services panel's links further along the tab
                   order. Services cannot do the same: its panel comes after
                   Resources, so it waits for focus to leave the header. */
                onBlur={
                  list
                    ? (e) => {
                        const to = e.relatedTarget;
                        if (to instanceof Node && !e.currentTarget.contains(to)) {
                          setListOpen((cur) => (cur === item.href ? null : cur));
                        }
                      }
                    : undefined
                }
              >
                <Link
                  href={item.href}
                  onFocus={focusFn}
                  className={`relative inline-flex items-center gap-1 px-2 xl:px-2.5 py-2 text-[13px] font-medium rounded-full whitespace-nowrap transition-colors ${
                    active ? "text-navy-700" : "text-ink/70 hover:text-brand-700"
                  }`}
                >
                  {item.label}
                  {active &&
                    (mounted ? (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute inset-x-2 -bottom-0.5 h-0.5 bg-brand-600 rounded"
                        transition={{ type: "spring", stiffness: 480, damping: 38 }}
                      />
                    ) : (
                      <span className="absolute inset-x-2 -bottom-0.5 h-0.5 bg-brand-600 rounded" />
                    ))}
                </Link>

                {hasMenu && (
                  <button
                    type="button"
                    onClick={toggleFn}
                    aria-expanded={menuOpen}
                    aria-controls={isServices ? "nav-menu-services" : list?.id}
                    aria-label={`${item.label} menu`}
                    /* relative: the link before it is positioned and was
                       painted over the button's first 4px, leaving 20px to
                       hit. */
                    className="relative -ml-1 grid h-7 w-6 place-items-center rounded-full text-ink/70 hover:text-brand-700 transition-colors"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className={`h-3 w-3 transition-transform duration-200 ${menuOpen ? "rotate-180 text-brand-600" : ""}`}
                      fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </button>
                )}

                {/* Compact dropdown (Products, Company), anchored to the nav
                    item. The links are in the server HTML on every page. */}
                {list && (
                  <div
                    id={list.id}
                    inert={!menuOpen}
                    aria-hidden={!menuOpen}
                    className={`absolute left-0 top-full z-50 w-64 pt-2 transition-all duration-200 ease-brand ${
                      menuOpen ? "visible opacity-100 translate-y-0" : "invisible opacity-0 -translate-y-1 pointer-events-none"
                    }`}
                  >
                    {/* Scrolls inside a short window instead of ending below
                        the fold; 2.5rem covers the home page strip and the
                        gap above the list. */}
                    <div className="max-h-[calc(100vh-var(--hdr-h)-2.5rem)] supports-[height:100dvh]:max-h-[calc(100dvh-var(--hdr-h)-2.5rem)] overflow-y-auto scroll-py-1 rounded-xl border border-black/10 shadow-cardHover divide-y divide-white/15 bg-brand-gradient">
                      {list.links.map((l) => (
                        <Link
                          key={l.href}
                          href={l.href}
                          onClick={() => setListOpen(null)}
                          aria-current={pathname.replace(/\/$/, "") === l.href ? "page" : undefined}
                          /* The focus mark is drawn inside the row. The
                             site's ring sits outside its element, and this
                             scrolling box cut it down to one thin line. */
                          className="block px-4 py-2.5 text-sm text-white hover:bg-black/15 aria-[current=page]:bg-black/20 transition-colors focus-visible:rounded-none focus-visible:bg-black/25 focus-visible:ring-inset focus-visible:ring-white focus-visible:ring-offset-0"
                        >
                          {l.blurb ? (
                            <>
                              <span className="block font-semibold">{l.label}</span>
                              {/* Full white, not a tint: at this size the
                                  light end of the gradient leaves no room. */}
                              <span className="mt-0.5 block text-xs leading-snug">{l.blurb}</span>
                            </>
                          ) : (
                            l.label
                          )}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </span>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center shrink-0">
          <Link
            href="/resources"
            className={`btn text-sm px-5 py-2.5 border transition-colors ${
              pathname.startsWith("/resources")
                ? "border-brand-600 text-brand-700 bg-brand-600/5"
                : "border-neutral-200 text-neutral-900 hover:border-brand-600/50 hover:text-brand-700"
            }`}
          >
            Resources
          </Link>
        </div>

        <button
          type="button"
          ref={toggleRef}
          onClick={() => setOpen((o) => !o)}
          className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-lg border border-line text-navy-700"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label="Toggle navigation menu"
        >
          <span className="sr-only">Menu</span>
          {/* The bars are drawn with a background, which forced colours
              (Windows High Contrast) repaint as the page ground: say which
              system colour they take there, so the icon stays visible. */}
          <div className="relative h-4 w-5">
            <span
              className={`absolute left-0 top-0 h-0.5 w-full bg-current forced-color-adjust-none forced-colors:bg-[ButtonText] transition-transform ${
                open ? "translate-y-1.5 rotate-45" : ""
              }`}
            />
            <span
              className={`absolute left-0 top-1.5 h-0.5 w-full bg-current forced-color-adjust-none forced-colors:bg-[ButtonText] transition-opacity ${
                open ? "opacity-0" : ""
              }`}
            />
            <span
              className={`absolute left-0 top-3 h-0.5 w-full bg-current forced-color-adjust-none forced-colors:bg-[ButtonText] transition-transform ${
                open ? "-translate-y-1.5 -rotate-45" : ""
              }`}
            />
          </div>
        </button>
      </div>

      {/* Services mega-menu, full-width panel under the header, desktop only */}
      <div
        onMouseEnter={hoverMega}
        onMouseLeave={scheduleMegaClose}
        id="nav-menu-services"
        inert={!servicesOpen}
        aria-hidden={!servicesOpen}
        aria-label="Services menu"
        /* max-h: the panel is never taller than the window below the header.
           100% here is the header's own height (the panel is positioned
           against it), so the home page's announcement strip is counted
           while it shows. In a short window the links scroll inside the
           panel; before, the last ones sat below the fold and tabbing to
           them scrolled the page behind the menu. The ground and the wash
           stay on this outer box so they do not scroll with the links. */
        className={`hidden lg:flex flex-col absolute inset-x-0 top-full max-h-[calc(100vh-100%)] supports-[height:100dvh]:max-h-[calc(100dvh-100%)] overflow-hidden bg-brand-gradient text-white border-b border-black/10 shadow-cardHover transition-all duration-200 ease-brand ${
          servicesOpen ? "visible opacity-100 translate-y-0" : "invisible opacity-0 -translate-y-1 pointer-events-none"
        }`}
      >
        {/* On a wide, short panel the 135deg gradient runs nearly horizontal, so
            the right-hand column lands on the light stop where white drops to
            3.7:1. This wash pulls that edge back over 4.5:1, same hue. */}
        <div
          aria-hidden
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(rgba(0,0,0,0.25), rgba(0,0,0,0.25)), linear-gradient(to right, transparent 45%, rgba(90,25,4,0.38) 100%)"
          }}
        />
        {/* The scroller. It shrinks to the height the outer box allows
            (min-h-0) and is `relative` so it paints above the wash. At normal
            window heights it has nothing to scroll and changes nothing.
            scroll-py-2 leaves room for the focus ring of a link that is
            tabbed into view at either edge. */}
        <div ref={megaScrollRef} className="relative min-h-0 overflow-y-auto scroll-py-2">
        {/* 1.15fr 1fr .9fr 1fr 1.15fr: Security and Explore carry the most
            rows, ERP the fewest, so equal columns left ERP mostly empty. */}
        <div
          className="container relative grid py-10"
          style={{ gridTemplateColumns: "1.15fr 1fr .9fr 1fr 1.15fr", gap: "28px" }}
        >
          {SERVICES_MENU.map((group, gi) => {
            const isExplore = group.heading === "Explore";
            const links = group.links;
            return (
              <div
                key={group.heading}
                style={gi > 0 ? { borderLeft: "1px solid rgba(255,255,255,.2)", paddingLeft: "28px" } : undefined}
              >
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/75">
                  {group.heading}
                </p>
                <ul className="mt-4 space-y-1">
                  {links.map((l) => (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        onClick={() => setServicesOpen(false)}
                        className="flex items-start gap-3 rounded-lg px-2 py-2 -mx-2 hover:bg-black/15 transition-colors group/row"
                      >
                        {l.icon && (
                          <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-white/12 border border-white/20 text-white group-hover/row:bg-white/20 transition-colors">
                            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                              <path d={l.icon} />
                            </svg>
                          </span>
                        )}
                        <span className="min-w-0">
                          <span className="block text-sm font-medium text-white/95 leading-snug">{l.label}</span>
                          {l.blurb && (
                            <span className="mt-0.5 block text-[11px] leading-snug text-white/90">{l.blurb}</span>
                          )}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>

                {/* The Explore column runs shortest, so it takes the featured
                    card. Inside the security practice that card is the three
                    products, each landing on its own page. */}
                {isExplore && (
                  onSecurity ? (
                    <div className="mt-5 rounded-xl border border-white/25 bg-black/15 p-4">
                      <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/75">
                        Built by Vibrant
                      </p>
                      <ul className="mt-2.5 space-y-1.5">
                        {productNav.map(({ name, label: kind, href }) => (
                          <li key={name}>
                            <Link
                              href={href}
                              onClick={() => setServicesOpen(false)}
                              className="flex items-baseline gap-2 rounded-md px-1.5 py-1 -mx-1.5 hover:bg-black/20 transition-colors"
                            >
                              <span className="text-sm font-semibold text-white">{name}</span>
                              <span className="text-[11px] leading-snug text-white/90">{kind}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : (
                    <Link
                      href="/contact"
                      onClick={() => setServicesOpen(false)}
                      className="mt-5 block rounded-xl border border-white/25 bg-black/15 p-4 hover:bg-black/25 transition-colors"
                    >
                      <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-white/75">
                        Not sure where to start
                      </span>
                      <span className="mt-1.5 block text-sm font-semibold text-white leading-snug">
                        A 30-minute senior-led call.
                      </span>
                      <span className="mt-1.5 block text-[11px] leading-snug text-white/75">
                        We will tell you what we would do, whether or not you hire us.
                      </span>
                      <span className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-semibold text-white">
                        Request a call →
                      </span>
                    </Link>
                  )
                )}
              </div>
            );
          })}
        </div>
        </div>
      </div>

      {/* Mobile menu. CSS grid-rows transition; kept mounted, inert when closed */}
      <div
        id="mobile-menu"
        ref={panelRef}
        inert={!open}
        aria-hidden={!open}
        className={`lg:hidden grid transition-[grid-template-rows,opacity] duration-200 ease-brand ${
          open ? "grid-rows-[1fr] opacity-100 border-t border-line bg-white" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          {/* The list scrolls inside whatever the window leaves under the
              header: --hdr-h is the header row (globals.css), and on the home
              page the announcement strip (at most 4rem) is taken off while
              it shows; the 1px is this panel's own top border. The old fixed
              4rem was less than every header height, so in a short window the
              last link ended below the fold with the page behind locked. */}
          <nav
            /* dvh where the browser knows it, vh where it does not (Safari
               before 15.4 drops a dvh value, which left the menu with no
               height limit and its last links off screen). --menu-strip is
               the extra bar above the menu on the home page before the
               first scroll. */
            className="container flex flex-col py-4 max-h-[calc(100vh-var(--hdr-h)-var(--menu-strip,0px)-1px)] supports-[height:100dvh]:max-h-[calc(100dvh-var(--hdr-h)-var(--menu-strip,0px)-1px)] overflow-y-auto scroll-py-2"
            style={pathname === "/" && !scrolled ? ({ "--menu-strip": "4rem" } as CSSProperties) : undefined}
            aria-label="Mobile"
          >
            {MOBILE_NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`py-3 text-base text-navy-700 border-b border-line last:border-0 ${
                  item.sub ? "pl-5 font-normal" : "font-medium"
                }`}
              >
                {item.label}
                {item.blurb && <span className="text-sm text-muted"> · {item.blurb}</span>}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
