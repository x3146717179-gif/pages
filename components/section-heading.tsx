type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <div className="animate-fade-up max-w-3xl">
      <p className="text-xs font-medium uppercase tracking-[0.35em] text-zinc-500">{eyebrow}</p>
      <h2 className="mt-4 text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl">
        {title}
      </h2>
      <p className="mt-4 text-lg leading-8 text-zinc-600">{description}</p>
    </div>
  );
}
