import Link from "next/link";
import { FeatureCard } from "@/components/feature-card";
import { PageIntro } from "@/components/page-intro";
import { SectionHeading } from "@/components/section-heading";
import { TestimonialCard } from "@/components/testimonial-card";
import { serviceItems, testimonialItems } from "@/lib/site-data";

export default function HomePage() {
  return (
    <main>
      <section className="container-shell flex min-h-[calc(100vh-88px)] items-center py-20">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="animate-fade-up">
            <p className="text-xs font-medium uppercase tracking-[0.35em] text-zinc-500">
              高端数字品牌工作室
            </p>
            <h1 className="mt-6 max-w-4xl text-5xl font-semibold tracking-tight text-zinc-950 sm:text-6xl lg:text-7xl">
              用克制设计与现代体验，打造有质感的公司官网。
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-600">
              Aureline Studio 专注于为成长型企业与现代品牌构建简洁、留白充足、
              兼具高级感与商业表达力的官网，让品牌在第一眼就建立信任感。
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full bg-zinc-950 px-6 py-3 text-sm font-medium text-white transition duration-300 hover:-translate-y-0.5 hover:bg-zinc-800"
              >
                开始咨询
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center justify-center rounded-full border border-zinc-300 bg-white/80 px-6 py-3 text-sm font-medium text-zinc-900 transition duration-300 hover:-translate-y-0.5 hover:border-zinc-400"
              >
                查看服务
              </Link>
            </div>
          </div>

          <div className="animate-fade-up-delay">
            <div className="rounded-[2rem] border border-zinc-200 bg-white/70 p-8 shadow-[0_30px_80px_-40px_rgba(24,24,27,0.35)] backdrop-blur">
              <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.3em] text-zinc-500">
                <span>品牌概览</span>
                <span>2026</span>
              </div>
              <div className="mt-12 h-px w-full bg-zinc-200" />
              <p className="mt-8 text-2xl font-medium tracking-tight text-zinc-950">
                让官网成为品牌气质与商业价值同时被看见的入口。
              </p>
              <p className="mt-6 text-base leading-8 text-zinc-600">
                我们通过结构清晰的内容、精致排版和顺滑交互，帮助企业呈现更成熟、
                更可信、也更具记忆点的线上形象。
              </p>
              <div className="mt-10 grid gap-4 sm:grid-cols-3">
                {[
                  { value: "30+", label: "项目上线经验" },
                  { value: "92%", label: "长期合作比例" },
                  { value: "4 周", label: "典型交付周期" },
                ].map((stat) => (
                  <div key={stat.label} className="rounded-2xl border border-zinc-200 bg-white/80 p-4">
                    <div className="text-2xl font-semibold text-zinc-950">{stat.value}</div>
                    <div className="mt-2 text-sm text-zinc-500">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container-shell py-20">
        <SectionHeading
          eyebrow="服务"
          title="为高品质品牌官网提供完整支持。"
          description="从品牌表达、页面结构到交互动效，我们让官网在视觉与体验上都更具分量感。"
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {serviceItems.slice(0, 3).map((service, index) => (
            <FeatureCard key={service.title} item={service} index={index} />
          ))}
        </div>
      </section>

      <section className="container-shell py-20">
        <SectionHeading
          eyebrow="客户评价"
          title="受到重视细节与品牌气质的团队信赖。"
          description="我们与咨询公司、科技品牌和成长型团队合作，让官网在克制中传达专业与信任。"
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {testimonialItems.map((testimonial, index) => (
            <TestimonialCard key={testimonial.name} testimonial={testimonial} index={index} />
          ))}
        </div>
      </section>

      <section className="container-shell pb-24 pt-4">
        <div className="animate-fade-up rounded-[2rem] border border-zinc-200 bg-zinc-950 px-8 py-12 text-white shadow-[0_30px_80px_-40px_rgba(24,24,27,0.65)] sm:px-12">
          <PageIntro
            eyebrow="开始合作"
            title="让你的官网拥有与品牌一致的高级感。"
            description="我们可以一起打造一个简洁、现代、适配移动端，并且真正服务商业目标的公司官网。"
            dark
          />
          <div className="mt-8">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-medium text-zinc-950 transition duration-300 hover:-translate-y-0.5 hover:bg-zinc-100"
            >
              联系我们
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
