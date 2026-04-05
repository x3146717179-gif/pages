type Testimonial = {
  quote: string;
  name: string;
  role: string;
};

type TestimonialCardProps = {
  testimonial: Testimonial;
  index: number;
};

export function TestimonialCard({ testimonial, index }: TestimonialCardProps) {
  return (
    <article
      className="card-surface animate-fade-up p-8"
      style={{ animationDelay: `${index * 120}ms` }}
    >
      <p className="text-lg leading-8 text-zinc-700">“{testimonial.quote}”</p>
      <div className="mt-8">
        <div className="font-semibold text-zinc-950">{testimonial.name}</div>
        <div className="mt-1 text-sm text-zinc-500">{testimonial.role}</div>
      </div>
    </article>
  );
}
