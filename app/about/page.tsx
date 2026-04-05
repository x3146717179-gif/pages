import { PageIntro } from "@/components/page-intro";
import { TeamCard } from "@/components/team-card";
import { teamMembers } from "@/lib/site-data";

export default function AboutPage() {
  return (
    <main className="container-shell py-20">
      <PageIntro
        eyebrow="关于我们"
        title="我们专注于打造克制、现代且具有高级感的数字品牌体验。"
        description="Aureline Studio 是一支小而专注的团队，服务于希望提升品牌形象与官网质量的现代企业。我们相信，真正高级的体验来自清晰、秩序与细节。"
      />

      <section className="mt-16 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="card-surface animate-fade-up p-8">
          <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">公司介绍</h2>
          <p className="mt-5 text-lg leading-8 text-zinc-600">
            我们帮助创始人与团队把品牌愿景转化为更具质感的线上门面，让网站不仅更好看，
            也更容易建立信任、传达价值并支持业务增长。
          </p>
          <p className="mt-5 text-lg leading-8 text-zinc-600">
            受到 Apple 风格启发，我们强调留白、比例、排版与节奏，用更克制的设计方式，
            让真正重要的信息被用户更轻松地看见与理解。
          </p>
        </div>

        <div className="card-surface animate-fade-up-delay p-8">
          <div className="grid gap-8">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-zinc-500">我们的理念</p>
              <h3 className="mt-4 text-2xl font-semibold tracking-tight text-zinc-950">清晰，胜过堆砌。</h3>
            </div>
            <div className="grid gap-4 text-zinc-600">
              <p>用合理的信息结构，让内容更容易被浏览与吸收。</p>
              <p>让不同设备上的界面都保持一致的精致与高级感。</p>
              <p>用顺滑而克制的动画提升体验，而不是制造干扰。</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-20">
        <div className="max-w-2xl animate-fade-up">
          <p className="text-xs font-medium uppercase tracking-[0.35em] text-zinc-500">团队成员</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl">
            小团队，也能把细节做到很深。
          </h2>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {teamMembers.map((member, index) => (
            <TeamCard key={member.name} member={member} index={index} />
          ))}
        </div>
      </section>
    </main>
  );
}
