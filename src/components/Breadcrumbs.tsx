import Link from "next/link";
import { breadcrumbLd, type Crumb } from "@/lib/seo";
import { JsonLd } from "./JsonLd";

export function Breadcrumbs({ items, className = "" }: { items: Crumb[]; className?: string }) {
  const all = [{ name: "Home", path: "/" }, ...items];
  return (
    <nav aria-label="Kruimelpad" className={`text-[0.95rem] ${className}`}>
      <JsonLd data={breadcrumbLd(all)} />
      <ol className="flex flex-wrap gap-x-3 gap-y-1">
        {all.map((c, i) => (
          <li key={c.path} className="flex items-center gap-3">
            {i > 0 && <span aria-hidden className="h-px w-4 bg-current opacity-40" />}
            {i === all.length - 1 ? <span aria-current="page">{c.name}</span> : <Link href={c.path} className="opacity-75 hover:opacity-100 hover:underline underline-offset-4">{c.name}</Link>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
