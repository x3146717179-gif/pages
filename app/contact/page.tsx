import { ContactForm } from "@/components/contact-form";
import { PageIntro } from "@/components/page-intro";

export default function ContactPage() {
  return (
    <main className="container-shell py-20">
      <PageIntro
        eyebrow="联系"
        title="聊聊你的下一版高品质官网。"
        description="告诉我们你的品牌现状、想解决的问题，以及你希望升级的方向，我们会尽快给出清晰的下一步建议。"
      />

      <section className="mt-16 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <ContactForm />

        <div className="card-surface animate-fade-up-delay p-8">
          <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">公司信息</h2>
          <div className="mt-8 grid gap-6 text-zinc-600">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-zinc-500">邮箱</p>
              <p className="mt-2 text-lg text-zinc-900">hello@aureline.studio</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-zinc-500">电话</p>
              <p className="mt-2 text-lg text-zinc-900">+1 (555) 014-0288</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-zinc-500">办公地点</p>
              <p className="mt-2 text-lg text-zinc-900">上海市静安区</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-zinc-500">工作时间</p>
              <p className="mt-2 text-lg text-zinc-900">周一至周五 9:00 - 18:00</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
