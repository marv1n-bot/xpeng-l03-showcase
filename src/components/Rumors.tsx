import { research } from '@/content/research';

export function Rumors() {
  return (
    <section id="rumors" className="border-t border-border px-6 py-16 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-5xl">
        <h2 className="font-display text-2xl font-medium sm:text-3xl">
          Rumors &amp; what&apos;s not confirmed yet
        </h2>
        <ul className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {research.rumors.map((rumor) => (
            <li key={rumor.title} className="rounded-2xl border border-border bg-card p-5">
              <p className="font-display text-lg font-medium">{rumor.title}</p>
              <p className="mt-1 text-sm text-muted-foreground">{rumor.detail}</p>
              <p className="mt-3 inline-block rounded-full bg-accent-soft px-2.5 py-1 text-[11px] font-medium uppercase tracking-wide text-accent">
                {rumor.confidence}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
