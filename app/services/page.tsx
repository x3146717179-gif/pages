import { FeatureCard } from "@/components/feature-card";
import { PageIntro } from "@/components/page-intro";
import { serviceItems } from "@/lib/site-data";

export default function ServicesPage() {
  return (
    <main className="container-shell py-20">
      <PageIntro
        eyebrow="服务"
        title="让企业官网更清晰、更现代、更具高级感的服务组合。"
        description="你可以选择单项服务，也可以组合成完整官网升级方案。所有页面都会兼顾响应式、可维护性与视觉质感。"
      />

      <section className="mt-16 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {serviceItems.map((item, index) => (
          <FeatureCard key={item.title} item={item} index={index} />
        ))}
      </section>
    </main>
  );
}
