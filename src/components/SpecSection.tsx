import type { Section } from '@/content/car';

export function SpecSection({ section }: { section: Section }) {
  return (
    <section id={section.id} className="border-t border-border px-6 py-16 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-5xl">
        <h2 className="font-display text-2xl font-medium sm:text-3xl">{section.title}</h2>
        {section.description && (
          <p className="mt-2 max-w-2xl text-muted-foreground">{section.description}</p>
        )}

        <dl className="mt-8 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
          {section.facts.map((fact) => (
            <div key={fact.label} className="border-b border-border pb-4">
              <dt className="text-xs uppercase tracking-wide text-muted-foreground">{fact.label}</dt>
              <dd className="mt-1 font-display text-lg font-medium">{fact.value}</dd>
              {fact.note && <dd className="text-sm text-muted-foreground">{fact.note}</dd>}
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
