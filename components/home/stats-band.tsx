"use client";

import { Reveal } from "@/components/reveal";
import { AnimatedCounter } from "@/components/animated-counter";
import { stats } from "@/content/site-content";

export function StatsBand() {
  return (
    <section className="relative overflow-hidden text-white bg-brand-gradient">
      {/* Brand-coloured radial glow, logo orange-red */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            /* Bottom-right wash strengthened: at 0.25 the light stop still left
               white/85 at ~4.3:1, just under the 4.5 AA floor. A pale glow on
               the left used to sit behind the first figure; it took the label
               and the chip under it below 4.5:1 and is gone. */
            "radial-gradient(ellipse at 95% 90%, rgba(90,25,4,0.42) 0%, transparent 60%)"
        }}
      />

      <div className="container relative py-20 md:py-28">
        <Reveal className="max-w-3xl">
          <p className="text-eyebrow uppercase text-white">By the numbers</p>
          {/* Says what the numbers below add up to. The company tagline still
              carries the brand line in the footer and page metadata. */}
          <h2 className="mt-3 text-white">
            Twenty-six years, 200+ programs, and a client list that keeps coming back.
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((s, i) => (
            <Reveal
              key={s.label}
              delay={i * 0.06}
              className="border-l-2 border-white/45 pl-5"
            >
              {s.highlight ? (
                <>
                  {/* Anniversary medallion, celebratory treatment for the 26+ stat */}
                  <div className="text-6xl md:text-7xl font-bold tracking-tight text-white">
                    <AnimatedCounter value={s.value} suffix={s.suffix} />
                  </div>
                  <p className="mt-2 text-sm text-white">{s.label}</p>
                  <span className="mt-3 inline-flex items-center gap-2 rounded-full border border-white/40 bg-[rgba(60,10,0,0.3)] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-white">
                    Est. 2000 · Celebrating 26+ Years
                  </span>
                </>
              ) : (
                <>
                  <div className="text-5xl font-semibold tracking-tight text-white">
                    <AnimatedCounter value={s.value} suffix={s.suffix} />
                  </div>
                  <p className="mt-2 text-sm text-white">{s.label}</p>
                </>
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
