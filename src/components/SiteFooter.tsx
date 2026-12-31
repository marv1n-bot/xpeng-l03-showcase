import type { Car } from '@/content/car';
import { research } from '@/content/research';

export function SiteFooter({ car }: { car: Car }) {
  return (
    <footer className="border-t border-border px-6 py-10 text-sm text-muted-foreground sm:px-10 lg:px-16">
      <div className="mx-auto max-w-5xl">
        <p>
          {car.make} {car.model} {car.trim} — fan showcase site, not affiliated with {car.make}{' '}
          Motors.
        </p>
        <p className="mt-1">
          Specs sourced from public {car.make} materials and subject to change.
        </p>
        <p className="mt-1">
          Vehicle photography courtesy of {car.make} Motors press/product materials.
        </p>

        <details className="mt-6 rounded-2xl border border-border bg-card p-4">
          <summary className="cursor-pointer text-xs font-medium uppercase tracking-wide">
            Sources ({research.sources.length})
          </summary>
          <p className="mt-3 text-xs leading-relaxed">
            {research.sources.map((source, index) => (
              <span key={source.url}>
                {index > 0 && ', '}
                <a
                  href={source.url}
                  target="_blank"
                  rel="noreferrer"
                  className="underline underline-offset-4 hover:text-foreground"
                >
                  {source.label}
                </a>
              </span>
            ))}
          </p>
        </details>

        <p className="mt-6 text-xs text-muted-foreground/70">
          Content researched and drafted with AI assistance, human-reviewed before publishing.
        </p>
      </div>
    </footer>
  );
}
