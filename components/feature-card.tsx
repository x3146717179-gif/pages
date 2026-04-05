import { IconBadge } from "@/components/icon-badge";

type FeatureCardProps = {
  item: {
    icon: string;
    title: string;
    description: string;
  };
  index: number;
};

export function FeatureCard({ item, index }: FeatureCardProps) {
  return (
    <article
      className="card-surface animate-fade-up p-8 hover:-translate-y-1 hover:shadow-[0_30px_90px_-48px_rgba(24,24,27,0.38)]"
      style={{ animationDelay: `${index * 120}ms` }}
    >
      <IconBadge icon={item.icon} />
      <div className="mt-8">
        <div className="text-xs font-medium uppercase tracking-[0.3em] text-zinc-500">
          0{index + 1}
        </div>
        <h3 className="mt-4 text-2xl font-semibold tracking-tight text-zinc-950">{item.title}</h3>
        <p className="mt-4 text-base leading-8 text-zinc-600">{item.description}</p>
      </div>
    </article>
  );
}
