import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] text-[#6B655E]">
      <Link to="/" className="transition-colors hover:text-[#141413]">
        Home
      </Link>
      {items.map((item, idx) => (
        <span key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5">
          <ChevronRight className="h-3 w-3 text-[#B89B6A]" />
          {item.to ? (
            <Link to={item.to} className="transition-colors hover:text-[#141413]">
              {item.label}
            </Link>
          ) : (
            <span className="text-[#141413]">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
