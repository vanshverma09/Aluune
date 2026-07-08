import { ReactNode } from 'react';

export function PageHeader({
  title,
  description,
  right,
}: {
  title: ReactNode;
  description?: ReactNode;
  right?: ReactNode;
}) {
  return (
    <header className="border-b border-border bg-background/70 backdrop-blur-sm">
      <div className="container py-10 md:py-12">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h1 className="font-serif text-3xl md:text-4xl leading-tight">{title}</h1>
            {description ? (
              <p className="mt-3 text-muted-foreground leading-relaxed">{description}</p>
            ) : null}
          </div>
          {right ? <div className="shrink-0">{right}</div> : null}
        </div>
      </div>
    </header>
  );
}
