'use client';

import { useMemo, useState } from 'react';

import { research } from '@/content/research';

export function MarketSpecs() {
  const markets = useMemo(() => {
    const seen: string[] = [];
    for (const row of research.specsByMarket) {
      if (!seen.includes(row.market)) seen.push(row.market);
    }
    return ['All', ...seen];
  }, []);

  const [market, setMarket] = useState('All');

  const rows = useMemo(
    () =>
      market === 'All'
        ? research.specsByMarket
        : research.specsByMarket.filter((row) => row.market === market),
    [market],
  );

  return (
    <section
      id="specs-by-market"
      className="border-t border-border px-6 py-16 sm:px-10 lg:px-16"
    >
      <div className="mx-auto max-w-5xl">
        <h2 className="font-display text-2xl font-medium sm:text-3xl">Specs by market &amp; trim</h2>
        <p className="mt-2 max-w-2xl text-muted-foreground">{research.marketNote}</p>

        <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Filter by market">
          {markets.map((m) => {
            const active = m === market;
            return (
              <button
                key={m}
                type="button"
                aria-pressed={active}
                onClick={() => setMarket(m)}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                  active
                    ? 'border-accent bg-accent text-accent-foreground'
                    : 'border-border bg-card text-muted-foreground hover:text-foreground'
                }`}
              >
                {m}
              </button>
            );
          })}
        </div>

        <div className="mt-5 max-h-[28rem] overflow-auto rounded-2xl border border-border bg-card">
          <table className="w-full min-w-[760px] border-collapse text-left text-sm">
            <thead className="sticky top-0 z-10 bg-muted text-xs uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="px-4 py-3 font-normal">Variant</th>
                <th className="px-4 py-3 font-normal">Market</th>
                <th className="px-4 py-3 font-normal">Power</th>
                <th className="px-4 py-3 font-normal">Battery</th>
                <th className="px-4 py-3 font-normal">Range</th>
                <th className="px-4 py-3 font-normal">0–100 km/h</th>
                <th className="px-4 py-3 font-normal">Price</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr
                  key={`${row.variant}-${row.market}`}
                  className="border-t border-border/70 align-top"
                >
                  <td className="px-4 py-3 font-medium">{row.variant}</td>
                  <td className="px-4 py-3 text-muted-foreground">{row.market}</td>
                  <td className="px-4 py-3 text-muted-foreground">{row.power}</td>
                  <td className="px-4 py-3 text-muted-foreground">{row.battery}</td>
                  <td className="px-4 py-3 text-muted-foreground">{row.range}</td>
                  <td className="px-4 py-3 text-muted-foreground">{row.zeroToHundred}</td>
                  <td className="px-4 py-3 text-muted-foreground">{row.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          {rows.length} of {research.specsByMarket.length} variants shown · scroll for more
        </p>
      </div>
    </section>
  );
}
