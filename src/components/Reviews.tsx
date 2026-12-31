'use client';

import * as Accordion from '@radix-ui/react-accordion';
import { ChevronDown } from 'lucide-react';
import { useMemo, useState } from 'react';

import { research } from '@/content/research';

const kinds = ['All', 'Hands-on test drive', 'Ride-along', 'Launch preview (no drive)'] as const;
type KindFilter = (typeof kinds)[number];

export function Reviews() {
  const [kind, setKind] = useState<KindFilter>('All');

  const items = useMemo(
    () =>
      kind === 'All'
        ? research.reviews.items
        : research.reviews.items.filter((item) => item.kind === kind),
    [kind],
  );

  return (
    <section id="reviews" className="border-t border-border px-6 py-16 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-5xl">
        <h2 className="font-display text-2xl font-medium sm:text-3xl">
          Launch reviews &amp; driving tests
        </h2>
        <p className="mt-2 max-w-2xl text-muted-foreground">{research.reviews.headline}</p>

        <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Filter reviews by type">
          {kinds.map((k) => {
            const active = k === kind;
            return (
              <button
                key={k}
                type="button"
                aria-pressed={active}
                onClick={() => setKind(k)}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                  active
                    ? 'border-accent bg-accent text-accent-foreground'
                    : 'border-border bg-card text-muted-foreground hover:text-foreground'
                }`}
              >
                {k === 'All' ? 'All' : k}
              </button>
            );
          })}
        </div>

        <Accordion.Root
          type="multiple"
          className="mt-5 divide-y divide-border rounded-2xl border border-border bg-card"
        >
          {items.map((item) => (
            <Accordion.Item key={item.url} value={item.url}>
              <Accordion.Header>
                <Accordion.Trigger className="group flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-muted/60">
                  <span>
                    <span className="block font-display text-base font-medium">
                      {item.outlet} — {item.author}
                    </span>
                    <span className="mt-0.5 block text-xs text-muted-foreground">
                      {item.date} · {item.kind}
                    </span>
                  </span>
                  <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-data-[state=open]:rotate-180" />
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Content className="overflow-hidden">
                <div className="px-5 pb-5">
                  <p className="text-sm text-muted-foreground">{item.summary}</p>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 inline-block text-xs text-accent underline underline-offset-4 hover:opacity-80"
                  >
                    Read the full piece
                  </a>
                </div>
              </Accordion.Content>
            </Accordion.Item>
          ))}
        </Accordion.Root>
        <p className="mt-2 text-xs text-muted-foreground">
          {items.length} of {research.reviews.items.length} pieces shown
        </p>

        <p className="mt-8 max-w-2xl text-xs text-muted-foreground">{research.reviews.rangeNote}</p>
      </div>
    </section>
  );
}
