import Image from "next/image";

type TeamMember = {
  name: string;
  role: string;
  bio: string;
  image: string;
};

type TeamCardProps = {
  member: TeamMember;
  index: number;
};

export function TeamCard({ member, index }: TeamCardProps) {
  return (
    <article
      className="card-surface animate-fade-up overflow-hidden p-6"
      style={{ animationDelay: `${index * 120}ms` }}
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-zinc-200 via-white to-stone-200">
        <Image
          src={member.image}
          alt={member.name}
          fill
          className="object-cover transition duration-500 hover:scale-105"
        />
      </div>
      <div className="mt-6">
        <h3 className="text-2xl font-semibold tracking-tight text-zinc-950">{member.name}</h3>
        <p className="mt-2 text-sm uppercase tracking-[0.25em] text-zinc-500">{member.role}</p>
        <p className="mt-4 text-base leading-8 text-zinc-600">{member.bio}</p>
      </div>
    </article>
  );
}
