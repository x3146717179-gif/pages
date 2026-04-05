type PageIntroProps = {
  eyebrow: string;
  title: string;
  description: string;
  dark?: boolean;
};

export function PageIntro({ eyebrow, title, description, dark = false }: PageIntroProps) {
  return (
    <div className="animate-fade-up max-w-3xl">
      <p className={`text-xs font-medium uppercase tracking-[0.35em] ${dark ? "text-zinc-400" : "text-zinc-500"}`}>
        {eyebrow}
      </p>
      <h1 className={`mt-5 text-4xl font-semibold tracking-tight sm:text-5xl ${dark ? "text-white" : "text-zinc-950"}`}>
        {title}
      </h1>
      <p className={`mt-5 max-w-2xl text-lg leading-8 ${dark ? "text-zinc-300" : "text-zinc-600"}`}>
        {description}
      </p>
    </div>
  );
}
