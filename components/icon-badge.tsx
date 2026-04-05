type IconBadgeProps = {
  icon: string;
};

export function IconBadge({ icon }: IconBadgeProps) {
  return (
    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-zinc-200 bg-white text-xl shadow-sm">
      {icon}
    </div>
  );
}
