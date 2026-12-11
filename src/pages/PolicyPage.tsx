import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { COMPANY_DETAILS } from '@/data/company';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

export type PolicyType = 'shipping' | 'returns' | 'privacy' | 'terms';

interface PolicySection {
  heading: string;
  paragraphs: string[];
}

const POLICY_CONTENT: Record<
  PolicyType,
  { title: string; eyebrow: string; updated: string; sections: PolicySection[] }
> = {
  shipping: {
    title: 'Shipping Policy',
    eyebrow: 'Logistics & Dispatch',
    updated: 'Updated November 2026',
    sections: [
      {
        heading: 'Atelier Preparation & Dispatch',
        paragraphs: [
          'Every SHREE GOVIND PURCHASE order is inspected, wrapped in archival ivory tissue, and placed inside our signature keepsake presentation box prior to shipment. Orders received before 2:00 PM GMT Monday through Friday are dispatched the same working day.',
        ],
      },
      {
        heading: 'UK & International Rates',
        paragraphs: [
          'Complimentary UK Signature Tracked Delivery (2–4 working days) is extended automatically on all orders over £250. Orders below £250 incur an insured courier fee of £12.',
          'Next-Day Royal Mail Special / Air Express (1 working day) is available at £24, and London White-Glove Courier service is available at £45.',
        ],
      },
      {
        heading: 'Signature Requirement & Insurance',
        paragraphs: [
          'All shipments are fully insured against loss or transit damage until delivered. Direct recipient signature is required upon arrival for orders exceeding £400.',
          `For dispatch or courier assistance, please contact ${COMPANY_DETAILS.contactEmail}.`,
        ],
      },
    ],
  },
  returns: {
    title: 'Return & Refund Policy',
    eyebrow: 'Client Assurance',
    updated: 'Updated November 2026',
    sections: [
      {
        heading: '30-Day Complimentary Returns',
        paragraphs: [
          'You may return or exchange any eligible SHREE GOVIND PURCHASE creation within 30 days of delivery for a full refund to your original payment method or instant house credit, in accordance with UK consumer protection standards.',
        ],
      },
      {
        heading: 'Condition Requirements',
        paragraphs: [
          'Pieces must remain unworn, unaltered, and free of perfume or marks, with all original tags, protective hardware films, dust bags, and keepsake boxes intact.',
        ],
      },
      {
        heading: 'Refund Timeline',
        paragraphs: [
          'Once received and inspected by our quality team (typically within 2 working days of arrival), refunds are initiated immediately and post to your statement within 3–5 working days.',
          `To initiate a return or exchange, please write to ${COMPANY_DETAILS.contactEmail}.`,
        ],
      },
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    eyebrow: 'Data Stewardship',
    updated: 'Updated November 2026',
    sections: [
      {
        heading: 'Data Controller & Contact',
        paragraphs: [
          `This digital storefront is operated by ${COMPANY_DETAILS.platformOperator} (Company Number: ${COMPANY_DETAILS.companyNumber}), registered at ${COMPANY_DETAILS.registeredOffice}. For privacy inquiries, please contact ${COMPANY_DETAILS.contactEmail}.`,
        ],
      },
      {
        heading: 'Information We Collect',
        paragraphs: [
          'We collect only the information required to fulfill your acquisitions, personalize your client profile, and respond to logged customer support inquiries—including your name, shipping details, and email address.',
        ],
      },
      {
        heading: 'Local Browser Storage',
        paragraphs: [
          'In this storefront, your shopping bag, wishlist, and session preferences are stored locally in your browser storage for convenience. SHREE GOVIND PURCHASE never sells or rents client information to third parties.',
        ],
      },
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    eyebrow: 'House Governance',
    updated: 'Updated December 2026',
    sections: [
      {
        heading: 'Platform Operator',
        paragraphs: [
          `The SHREE GOVIND PURCHASE website (${COMPANY_DETAILS.website}) is operated by ${COMPANY_DETAILS.platformOperator}, a company incorporated in the United Kingdom on ${COMPANY_DETAILS.incorporatedDate} under Company Number ${COMPANY_DETAILS.companyNumber}, with its registered office at ${COMPANY_DETAILS.registeredOffice}.`,
        ],
      },
      {
        heading: 'Use of the SHREE GOVIND PURCHASE Digital Salon',
        paragraphs: [
          'By accessing or browsing the SHREE GOVIND PURCHASE website, you agree to comply with these Terms & Conditions. All product imagery, editorial copy, and designs remain the intellectual property of the operator.',
        ],
      },
      {
        heading: 'Pricing & Availability',
        paragraphs: [
          'Many SHREE GOVIND PURCHASE editions are produced in small numbered batches. Prices are displayed in GBP (£) and we reserve the right to limit quantities or adjust pricing prior to order confirmation.',
          `Legal and commercial inquiries may be directed to ${COMPANY_DETAILS.contactEmail}.`,
        ],
      },
    ],
  },
};

export function PolicyPage({ type }: { type: PolicyType }) {
  const doc = POLICY_CONTENT[type];
  useDocumentTitle(
    doc.title,
    `${doc.title} for ${COMPANY_DETAILS.brandName} (${COMPANY_DETAILS.website}).`,
  );

  const renderParagraphWithEmailLink = (text: string) => {
    const email = COMPANY_DETAILS.contactEmail;
    if (!text.includes(email)) return text;
    const parts = text.split(email);
    return (
      <>
        {parts[0]}
        <a
          href={`mailto:${email}`}
          className="font-medium text-[#141413] underline underline-offset-4 hover:text-[#B89B6A]"
        >
          {email}
        </a>
        {parts.slice(1).join(email)}
      </>
    );
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-8 lg:py-14">
      <Breadcrumbs items={[{ label: doc.title }]} />

      <div className="mt-6 border-b border-[#DFD8CC] pb-8">
        <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#B89B6A]">
          {doc.eyebrow}
        </p>
        <h1 className="mt-2 font-serif text-4xl font-normal text-[#141413] sm:text-5xl">
          {doc.title}
        </h1>
        <p className="mt-2 text-xs uppercase tracking-[0.14em] text-[#6B655E]">{doc.updated}</p>
      </div>

      <div className="mt-10 space-y-10">
        {doc.sections.map((section) => (
          <section key={section.heading} className="space-y-3">
            <h2 className="font-serif text-2xl text-[#141413]">{section.heading}</h2>
            {section.paragraphs.map((p, idx) => (
              <p key={idx} className="text-sm leading-relaxed text-[#6B655E]">
                {renderParagraphWithEmailLink(p)}
              </p>
            ))}
          </section>
        ))}

        {/* Legal / Company Information Section */}
        <section className="border border-[#DFD8CC] bg-[#F1ECE4]/60 p-6 sm:p-8">
          <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#B89B6A]">
            Legal &amp; Company Information
          </p>
          <h2 className="mt-1 font-serif text-2xl text-[#141413]">
            Registered Business Details
          </h2>
          <dl className="mt-4 grid grid-cols-1 gap-3 text-xs sm:grid-cols-2">
            <div>
              <dt className="uppercase tracking-[0.14em] text-[#6B655E]">Brand Name</dt>
              <dd className="mt-0.5 font-medium text-[#141413]">{COMPANY_DETAILS.brandName}</dd>
            </div>
            <div>
              <dt className="uppercase tracking-[0.14em] text-[#6B655E]">Official Website</dt>
              <dd className="mt-0.5 font-medium text-[#141413]">
                <a
                  href={COMPANY_DETAILS.website}
                  className="underline underline-offset-4 hover:text-[#B89B6A]"
                >
                  shreegovindpurchase.uk
                </a>
              </dd>
            </div>
            <div>
              <dt className="uppercase tracking-[0.14em] text-[#6B655E]">Platform Operator</dt>
              <dd className="mt-0.5 font-medium text-[#141413]">
                {COMPANY_DETAILS.platformOperator}
              </dd>
            </div>
            <div>
              <dt className="uppercase tracking-[0.14em] text-[#6B655E]">Company Number</dt>
              <dd className="mt-0.5 font-medium text-[#141413]">{COMPANY_DETAILS.companyNumber}</dd>
            </div>
            <div>
              <dt className="uppercase tracking-[0.14em] text-[#6B655E]">Incorporated</dt>
              <dd className="mt-0.5 font-medium text-[#141413]">
                {COMPANY_DETAILS.incorporatedDate}
              </dd>
            </div>
            <div>
              <dt className="uppercase tracking-[0.14em] text-[#6B655E]">Contact Support</dt>
              <dd className="mt-0.5 font-medium text-[#141413]">
                <a
                  href={`mailto:${COMPANY_DETAILS.contactEmail}`}
                  className="underline underline-offset-4 hover:text-[#B89B6A]"
                >
                  {COMPANY_DETAILS.contactEmail}
                </a>{' '}
                · {COMPANY_DETAILS.telephone}
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="uppercase tracking-[0.14em] text-[#6B655E]">Registered Office</dt>
              <dd className="mt-0.5 font-medium text-[#141413]">
                {COMPANY_DETAILS.registeredOffice}
              </dd>
            </div>
          </dl>
        </section>
      </div>
    </div>
  );
}
