import { Link } from 'react-router-dom';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { Button } from '@/components/common/Button';
import { COMPANY_DETAILS } from '@/data/company';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

const PILLARS = [
  {
    number: '01',
    title: 'Architectural Simplicity',
    body: 'Every SHREE GOVIND PURCHASE silhouette is stripped of superfluous hardware and logos, letting proportion, stitch cadence, and natural hide grain define the piece.',
  },
  {
    number: '02',
    title: 'Curated Craftsmanship',
    body: 'We source full-grain calfskin, 18-momme mulberry silk, solid 18k gold vermeil, and Swiss-movement watches crafted for everyday longevity.',
  },
  {
    number: '03',
    title: 'The Art of Gifting',
    body: 'From archival ivory boxes to cotton-rag enclosure cards, every delivery is choreographed to turn unboxing into a quiet, memorable ritual.',
  },
];

export function AboutPage() {
  useDocumentTitle(
    'About Us',
    'The philosophy, craftsmanship, and UK company details behind SHREE GOVIND PURCHASE.',
  );

  return (
    <div>
      {/* Editorial Header */}
      <section className="mx-auto max-w-[1440px] px-4 py-10 sm:px-8 lg:px-12 lg:py-16">
        <Breadcrumbs items={[{ label: 'About Us' }]} />

        <div className="mt-8 grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
            <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#B89B6A]">
              Maison Manifesto
            </p>
            <h1 className="font-serif text-4xl font-normal leading-[1.1] text-[#141413] sm:text-5xl lg:text-6xl">
              Enduring Objects for the Considered Wardrobe
            </h1>
            <p className="text-sm leading-relaxed text-[#6B655E] sm:text-base">
              SHREE GOVIND PURCHASE was conceived as an antidote to fleeting seasonal excess. Our studio curates
              cohesive collections of structured calfskin bags, fine jewellery, timepieces,
              sunglasses, and luxury gift sets—each crafted to gather patina and meaning over years
              of wear.
            </p>
            <div className="pt-2">
              <Link to="/shop">
                <Button size="lg">Explore the Collection</Button>
              </Link>
            </div>
          </div>

          <div className="overflow-hidden bg-[#F1ECE4] lg:col-span-6">
            <img
              src="/images/brand-atelier.jpg"
              alt="SHREE GOVIND PURCHASE Craftsmanship"
              className="aspect-[4/5] w-full object-cover object-center"
            />
          </div>
        </div>
      </section>

      {/* Philosophy Pillars */}
      <section className="border-y border-[#DFD8CC] bg-[#F1ECE4]/60 py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <div className="max-w-xl">
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#B89B6A]">
              Our Pillars
            </p>
            <h2 className="mt-2 font-serif text-3xl text-[#141413] sm:text-4xl">
              Standards of the House
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {PILLARS.map((pillar) => (
              <div key={pillar.number} className="border-t border-[#141413]/30 pt-6">
                <span className="font-serif text-3xl text-[#B89B6A]">{pillar.number}</span>
                <h3 className="mt-3 font-serif text-2xl text-[#141413]">{pillar.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#6B655E]">{pillar.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Corporate & Customer Support Section */}
      <section className="mx-auto max-w-[1440px] px-4 py-16 sm:px-8 lg:px-12 lg:py-24">
        <div className="grid grid-cols-1 gap-8 border border-[#DFD8CC] bg-[#FAF8F5] p-8 sm:p-12 lg:grid-cols-2">
          <div className="space-y-4">
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#B89B6A]">
              Corporate &amp; Customer Support
            </p>
            <h2 className="font-serif text-3xl text-[#141413]">
              United Kingdom Registered Operations
            </h2>
            <p className="text-sm leading-relaxed text-[#6B655E]">
              SHREE GOVIND PURCHASE is operated in the United Kingdom by {COMPANY_DETAILS.platformOperator}.
              Our London-registered support desk assists clients with product advice, bespoke gift
              curation, and post-purchase care.
            </p>
          </div>
          <div className="flex flex-col justify-between gap-6 border-t border-[#DFD8CC] pt-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            <div className="space-y-1.5 text-sm text-[#141413]">
              <p className="font-medium">{COMPANY_DETAILS.platformOperator}</p>
              <p className="text-xs text-[#6B655E]">
                Company Number: {COMPANY_DETAILS.companyNumber} · Incorporated:{' '}
                {COMPANY_DETAILS.incorporatedDate}
              </p>
              <p className="text-xs text-[#6B655E]">
                Registered Office: {COMPANY_DETAILS.registeredOffice}
              </p>
              <p className="pt-1 text-xs text-[#6B655E]">
                Website:{' '}
                <a
                  href={COMPANY_DETAILS.website}
                  className="text-[#141413] underline underline-offset-4 hover:text-[#B89B6A]"
                >
                  shreegovindpurchase.uk
                </a>{' '}
                · Email:{' '}
                <a
                  href={`mailto:${COMPANY_DETAILS.contactEmail}`}
                  className="text-[#141413] underline underline-offset-4 hover:text-[#B89B6A]"
                >
                  {COMPANY_DETAILS.contactEmail}
                </a>{' '}
                · Tel:{' '}
                <a
                  href={`tel:${COMPANY_DETAILS.telephone.replace(/\s+/g, '')}`}
                  className="text-[#141413] hover:text-[#B89B6A]"
                >
                  {COMPANY_DETAILS.telephone}
                </a>
              </p>
            </div>
            <div>
              <Link to="/contact">
                <Button variant="outline">Contact Support Desk</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
