import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-zinc-200/80">
      <div className="container-shell flex flex-col gap-6 py-10 text-sm text-zinc-500 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="font-semibold uppercase tracking-[0.3em] text-zinc-900">Aureline Studio</div>
          <p className="mt-2 max-w-md leading-7">
            为现代品牌打造简洁、克制且具有高级感的公司官网。
          </p>
        </div>
        <div className="flex gap-6">
          <Link href="/">首页</Link>
          <Link href="/about">关于我们</Link>
          <Link href="/services">服务</Link>
          <Link href="/contact">联系</Link>
        </div>
      </div>
    </footer>
  );
}
