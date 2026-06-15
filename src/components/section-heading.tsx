type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
};

export function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <div>
      <p className="text-sm font-semibold uppercase tracking-[0.22em] text-accent">{eyebrow}</p>
      <h2 className="mt-4 max-w-3xl text-balance text-3xl font-semibold leading-tight tracking-normal text-brand-strong sm:text-5xl">
        {title}
      </h2>
      {description ? <p className="mt-5 max-w-2xl text-base leading-8 text-muted">{description}</p> : null}
    </div>
  );
}
