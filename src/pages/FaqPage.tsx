import { ChevronDown, Mail, Phone } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { Button } from '@/components/common/Button';
import { COMPANY_DETAILS } from '@/data/company';
import { FAQ_ITEMS } from '@/data/content';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { cn } from '@/utils/format';

export function FaqPage() {
  useDocumentTitle('Client Care & FAQ');
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', ...Array.from(new Set(FAQ_ITEMS.map((item) => item.category)))];
  const visibleItems =
    selectedCategory === 'All'
      ? FAQ_ITEMS
      : FAQ_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-8 lg:py-14">
      <Breadcrumbs items={[{ label: 'Client Care & FAQ' }]} />

      <div className="mt-6 border-b border-[#DFD8CC] pb-8">
        <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#B89B6A]">
          Customer Support
        </p>
        <h1 className="mt-2 font-serif text-4xl font-normal text-[#141413] sm:text-5xl">
          Frequently Asked Questions
        </h1>
        <p className="mt-2 text-sm text-[#6B655E]">
          Guidance on bespoke packaging, UK courier timelines, material care, and returns.
        </p>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={cn(
              'border px-3.5 py-2 text-[11px] uppercase tracking-[0.16em] transition-colors',
              selectedCategory === cat
                ? 'border-[#141413] bg-[#141413] text-[#FAF8F5]'
                : 'border-[#DFD8CC] text-[#141413] hover:border-[#141413]',
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="mt-8 divide-y divide-[#DFD8CC] border-y border-[#DFD8CC]">
        {visibleItems.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div key={item.id}>
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="flex w-full items-center justify-between gap-4 py-5 text-left"
              >
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.18em] text-[#B89B6A]">
                    {item.category}
                  </span>
                  <span className="mt-1 block font-serif text-xl text-[#141413]">
                    {item.question}
                  </span>
                </div>
                <ChevronDown
                  className={cn(
                    'h-4 w-4 shrink-0 text-[#6B655E] transition-transform duration-300',
                    isOpen && 'rotate-180 text-[#141413]',
                  )}
                />
              </button>
              {isOpen && (
                <p className="pb-6 text-sm leading-relaxed text-[#6B655E]">{item.answer}</p>
              )}
            </div>
          );
        })}
      </div>

      {/* Customer Support Section */}
      <div className="mt-12 border border-[#DFD8CC] bg-[#F1ECE4]/60 p-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div className="space-y-2">
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#B89B6A]">
              Customer Support Desk
            </p>
            <h2 className="font-serif text-2xl text-[#141413]">Still require assistance?</h2>
            <p className="max-w-lg text-xs leading-relaxed text-[#6B655E]">
              {COMPANY_DETAILS.supportNotice}
            </p>
            <div className="flex flex-wrap gap-5 pt-2 text-xs text-[#141413]">
              <a
                href={`mailto:${COMPANY_DETAILS.contactEmail}`}
                className="inline-flex items-center gap-1.5 hover:text-[#B89B6A]"
              >
                <Mail className="h-3.5 w-3.5 text-[#B89B6A]" />
                {COMPANY_DETAILS.contactEmail}
              </a>
              <a
                href={`tel:${COMPANY_DETAILS.telephone.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-1.5 hover:text-[#B89B6A]"
              >
                <Phone className="h-3.5 w-3.5 text-[#B89B6A]" />
                {COMPANY_DETAILS.telephone}
              </a>
            </div>
          </div>
          <Link to="/contact" className="shrink-0">
            <Button variant="outline">Contact Support</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
