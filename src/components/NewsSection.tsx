import { research } from '@/content/research';

export function NewsSection() {
  return (
    <section id="news" className="border-t border-border px-6 py-16 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-5xl">
        <p className="text-xs uppercase tracking-wide text-muted-foreground">
          Updated {research.updated}
        </p>
        <h2 className="mt-1 font-display text-2xl font-medium sm:text-3xl">Latest news</h2>
        <p className="mt-2 max-w-2xl text-muted-foreground">{research.intro}</p>

        <ol className="mt-8 space-y-6">
          {research.news.map((item) => (
            <li key={item.headline} className="border-b border-border pb-6">
              <p className="text-xs uppercase tracking-wide text-muted-foreground">{item.date}</p>
              <p className="mt-1 font-display text-lg font-medium">{item.headline}</p>
              <p className="mt-1 text-sm text-muted-foreground">{item.summary}</p>
              <a
                href={item.url}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-block text-xs text-accent underline underline-offset-4 hover:opacity-80"
              >
                {item.source}
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
