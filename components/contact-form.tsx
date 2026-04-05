export function ContactForm() {
  return (
    <form className="card-surface animate-fade-up p-8">
      <div className="grid gap-6">
        <label className="grid gap-2">
          <span className="text-sm font-medium text-zinc-700">姓名</span>
          <input
            type="text"
            placeholder="请输入你的姓名"
            className="rounded-2xl border border-zinc-200 bg-white px-4 py-3 outline-none transition focus:border-zinc-400"
          />
        </label>
        <label className="grid gap-2">
          <span className="text-sm font-medium text-zinc-700">邮箱</span>
          <input
            type="email"
            placeholder="name@company.com"
            className="rounded-2xl border border-zinc-200 bg-white px-4 py-3 outline-none transition focus:border-zinc-400"
          />
        </label>
        <label className="grid gap-2">
          <span className="text-sm font-medium text-zinc-700">留言内容</span>
          <textarea
            placeholder="请简单介绍你的项目需求"
            rows={6}
            className="rounded-2xl border border-zinc-200 bg-white px-4 py-3 outline-none transition focus:border-zinc-400"
          />
        </label>
      </div>
      <button
        type="submit"
        className="mt-8 inline-flex items-center justify-center rounded-full bg-zinc-950 px-6 py-3 text-sm font-medium text-white transition duration-300 hover:-translate-y-0.5 hover:bg-zinc-800"
      >
        提交咨询
      </button>
    </form>
  );
}
