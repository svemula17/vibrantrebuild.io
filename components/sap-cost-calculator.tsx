"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

/* Indicative cost model, directional planning figures only */
const BASE_COST = 150_000;

const MODULES = [
  { id: "fico", label: "Finance (FI/CO)", cost: 90_000 },
  { id: "sd", label: "Sales & Distribution (SD)", cost: 80_000 },
  { id: "mm", label: "Sourcing & Procurement (MM)", cost: 70_000 },
  { id: "pp", label: "Production Planning (PP)", cost: 110_000 },
  { id: "ewm", label: "Warehouse (EWM)", cost: 130_000 },
  { id: "tm", label: "Transportation (TM)", cost: 120_000 },
  { id: "ibp", label: "Planning (IBP)", cost: 100_000 }
] as const;

const LANDSCAPES = [
  { id: "single", label: "Single instance", multiplier: 1.0 },
  { id: "multi", label: "2–3 systems", multiplier: 1.35 },
  { id: "global", label: "Global multi-instance", multiplier: 1.8 }
] as const;

const APPROACHES = [
  { id: "greenfield", label: "Greenfield (new implementation)", multiplier: 1.0 },
  { id: "brownfield", label: "Brownfield (system conversion)", multiplier: 0.85 },
  { id: "selective", label: "Selective data transition", multiplier: 1.25 }
] as const;

function userCost(users: number) {
  const tier1 = Math.min(users, 500) * 200;
  const tier2 = Math.max(Math.min(users, 2000) - 500, 0) * 120;
  const tier3 = Math.max(users - 2000, 0) * 70;
  return tier1 + tier2 + tier3;
}

function roundTo25k(n: number) {
  return Math.round(n / 25_000) * 25_000;
}

function fmt(n: number) {
  return n >= 1_000_000
    ? `$${(n / 1_000_000).toFixed(n % 1_000_000 === 0 ? 0 : 1)}M`
    : `$${Math.round(n / 1000)}K`;
}

export function SapCostCalculator() {
  const [users, setUsers] = useState(250);
  const [modules, setModules] = useState<string[]>(["fico"]);
  const [landscape, setLandscape] = useState<string>("single");
  const [approach, setApproach] = useState<string>("brownfield");

  const toggleModule = (id: string) =>
    setModules((m) => (m.includes(id) ? m.filter((x) => x !== id) : [...m, id]));

  const { low, high } = useMemo(() => {
    const moduleCost = MODULES.filter((m) => modules.includes(m.id)).reduce(
      (sum, m) => sum + m.cost,
      0
    );
    const landscapeMult = LANDSCAPES.find((l) => l.id === landscape)?.multiplier ?? 1;
    const approachMult = APPROACHES.find((a) => a.id === approach)?.multiplier ?? 1;
    const estimate = (BASE_COST + userCost(users) + moduleCost) * landscapeMult * approachMult;
    return { low: roundTo25k(estimate * 0.8), high: roundTo25k(estimate * 1.25) };
  }, [users, modules, landscape, approach]);

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr,minmax(320px,400px)] lg:items-start">
      {/* Inputs */}
      {/* Sideways padding here and on the option labels below stops growing
          at its 16px-text size: with the text enlarged on a phone it doubled
          along with the type and left the labels 86px to fit in, so every
          long word was split. Hyphenation covers what still does not fit. */}
      <div className="card p-7 px-[min(1.75rem,28px)] space-y-8">
        {/* Users */}
        <div>
          <div className="flex items-baseline justify-between">
            <label htmlFor="calc-users" className="text-sm font-semibold text-navy-700">
              SAP users
            </label>
            <span className="text-sm font-bold text-brand-700">{users.toLocaleString()}</span>
          </div>
          <input
            id="calc-users"
            type="range"
            min={50}
            max={5000}
            step={50}
            value={users}
            onChange={(e) => setUsers(Number(e.target.value))}
            className="mt-3 w-full accent-brand-600"
          />
          <div className="mt-1 flex justify-between text-xs text-muted">
            <span>50</span>
            <span>5,000</span>
          </div>
        </div>

        {/* Modules */}
        <fieldset className="min-w-0">
          <legend className="text-sm font-semibold text-navy-700">Modules in scope</legend>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {MODULES.map((m) => (
              <label
                key={m.id}
                className={`flex cursor-pointer items-center gap-[min(0.625rem,10px)] rounded-xl border px-[min(0.875rem,14px)] py-2.5 text-sm [overflow-wrap:anywhere] hyphens-auto transition-all ${
                  modules.includes(m.id)
                    ? "border-sky/50 bg-sky/5 text-navy-700 font-medium"
                    : "border-line text-ink/70 hover:border-navy-200"
                }`}
              >
                <input
                  type="checkbox"
                  checked={modules.includes(m.id)}
                  onChange={() => toggleModule(m.id)}
                  className="rounded border-line text-brand-600 focus:ring-sky"
                />
                {m.label}
              </label>
            ))}
          </div>
        </fieldset>

        {/* Landscape */}
        <div>
          <label htmlFor="calc-landscape" className="text-sm font-semibold text-navy-700">
            Landscape size
          </label>
          <select
            id="calc-landscape"
            value={landscape}
            onChange={(e) => setLandscape(e.target.value)}
            className="mt-3 w-full rounded-xl border-line text-base sm:text-sm focus:border-sky focus:ring-sky"
          >
            {LANDSCAPES.map((l) => (
              <option key={l.id} value={l.id}>
                {l.label}
              </option>
            ))}
          </select>
        </div>

        {/* Approach */}
        <fieldset className="min-w-0">
          <legend className="text-sm font-semibold text-navy-700">Migration approach</legend>
          <div className="mt-3 space-y-2">
            {APPROACHES.map((a) => (
              <label
                key={a.id}
                className={`flex cursor-pointer items-center gap-[min(0.625rem,10px)] rounded-xl border px-[min(0.875rem,14px)] py-2.5 text-sm [overflow-wrap:anywhere] hyphens-auto transition-all ${
                  approach === a.id
                    ? "border-sky/50 bg-sky/5 text-navy-700 font-medium"
                    : "border-line text-ink/70 hover:border-navy-200"
                }`}
              >
                <input
                  type="radio"
                  name="approach"
                  checked={approach === a.id}
                  onChange={() => setApproach(a.id)}
                  className="border-line text-brand-600 focus:ring-sky"
                />
                {a.label}
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      {/* Result */}
      <div className="lg:sticky lg:top-28 space-y-4">
        <div className="relative isolate overflow-hidden rounded-2xl bg-brand-gradient p-7 text-white shadow-cardHover">
          {/* Every other brand-gradient surface on the site composites a
              darkening wash under its text; this card did not, so its copy
              measured 2.2-3.8:1 against the orange. Same wash as the footer. */}
          <div
            aria-hidden
            className="absolute inset-0 -z-10 pointer-events-none"
            style={{
              background:
                "radial-gradient(circle at 85% 15%, rgba(255,255,255,0.06) 0%, transparent 45%), linear-gradient(180deg, rgba(60,10,0,0.30) 0%, rgba(60,10,0,0.42) 100%)"
            }}
          />
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/90">
            Indicative range
          </p>
          {/* 36px as before from 327px wide up at the usual text size. The
              clamp only bites with enlarged text on a phone, where the full
              size split each amount in two ("$200" over "K"). */}
          <p className="mt-3 text-[clamp(1.5rem,11vw,2.25rem)] leading-[1.111] font-bold tracking-tight text-white [overflow-wrap:normal]" aria-live="polite">
            {fmt(low)} <span className="text-white/80">–</span> {fmt(high)}
          </p>
          <p className="mt-3 text-sm text-white/90">
            {users.toLocaleString()} users · {modules.length}{" "}
            {modules.length === 1 ? "module" : "modules"} ·{" "}
            {LANDSCAPES.find((l) => l.id === landscape)?.label.toLowerCase()} ·{" "}
            {APPROACHES.find((a) => a.id === approach)?.label.split(" ")[0].toLowerCase()}
          </p>
          <div className="mt-5 border-t border-white/25 pt-4 text-xs leading-relaxed text-white/90">
            Directional planning figure only. Actual cost depends on data quality,
            customizations, integrations, and change-management scope, a 30-minute scoping
            call gets you a real estimate.
          </div>
          <Link
            href={`/contact/?interest=${encodeURIComponent("SAP S/4HANA Implementation")}`}
            className="btn-primary mt-5 w-full"
          >
            Get these numbers reviewed by an SAP architect
          </Link>
          <a
            href={`mailto:info@vibrantinc.com?subject=${encodeURIComponent("My S/4HANA cost estimate")}&body=${encodeURIComponent(
              `My calculator inputs:\n\n• Users: ${users.toLocaleString()}\n• Modules: ${modules.join(", ") || "none selected"}\n• Landscape: ${LANDSCAPES.find((l) => l.id === landscape)?.label ?? landscape}\n• Approach: ${APPROACHES.find((a) => a.id === approach)?.label ?? approach}\n• Indicative range: ${fmt(low)} – ${fmt(high)}\n\nPlease send me the full cost breakdown.`
            )}`}
            className="mt-2.5 block w-full rounded-full border border-white/25 px-6 py-2.5 text-center text-sm font-semibold text-white hover:bg-white/15 transition-colors"
          >
            Email me the full breakdown
          </a>
          <p className="mt-2 text-center text-[11px] text-white/80">
            Opens your email app with your inputs prefilled.
          </p>
        </div>
        <p className="text-xs text-muted leading-relaxed">
          Model assumptions: implementation services only (no SAP licensing or infrastructure),
          blended onshore/offshore delivery, mid-market data complexity.
        </p>
      </div>
    </div>
  );
}
