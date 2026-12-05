import Link from "next/link";

export default function Crumbs({ items }: { items: { href?: string; label: string }[] }) {
  return (
    <nav className="no-scrollbar mb-3 flex items-center gap-1.5 overflow-x-auto whitespace-nowrap text-[13px] text-muted" aria-label="Breadcrumb">
      {items.map((it, i) => (
        <span key={i} className="flex items-center gap-1.5">
          {i > 0 && <span>›</span>}
          {it.href ? (
            <Link href={it.href} className="hover:text-primary">
              {it.label}
            </Link>
          ) : (
            <span className="text-ink">{it.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
