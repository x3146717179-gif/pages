"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navigation = [
  { href: "/", label: "首页" },
  { href: "/about", label: "关于我们" },
  { href: "/services", label: "服务" },
  { href: "/contact", label: "联系" },
];

export function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-30 border-b border-zinc-200/70 bg-stone-50/80 backdrop-blur-xl">
      <div className="container-shell flex items-center justify-between py-5">
        <Link href="/" className="text-sm font-semibold uppercase tracking-[0.35em] text-zinc-950">
          Aureline Studio
        </Link>
        <nav className="flex flex-wrap items-center gap-2 rounded-full border border-zinc-200 bg-white/80 p-1">
          {navigation.map((item) => {
            const active = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-4 py-2 text-sm transition duration-300 ${
                  active
                    ? "bg-zinc-950 text-white"
                    : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
