"use client";

import { useEffect, useRef } from "react";

/**
 * A <section> that opts itself into the product entrance motion.
 *
 * Same contract as the rest of the site: the resting state is the visible
 * state. .is-armed is added from JavaScript, so with no script, a broken
 * script, or reduced motion, nothing inside is ever hidden.
 */
export function ArmedSection({
  id,
  className,
  children
}: {
  id?: string;
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (typeof IntersectionObserver === "undefined") return;
    el.classList.add("is-armed");
    let done = false;
    const show = () => {
      if (done) return;
      done = true;
      el.classList.add("is-in");
      io.disconnect();
      window.clearTimeout(t);
    };
    const io = new IntersectionObserver((e) => e[0]?.isIntersecting && show(), { rootMargin: "-8%" });
    io.observe(el);
    const t = window.setTimeout(show, 2800);
    return () => {
      io.disconnect();
      window.clearTimeout(t);
    };
  }, []);
  return (
    <section ref={ref} id={id} className={className}>
      {children}
    </section>
  );
}
