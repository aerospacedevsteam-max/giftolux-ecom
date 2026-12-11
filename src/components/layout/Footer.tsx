import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BrandLogo } from '@/components/common/BrandLogo';
import { useToast } from '@/context/ToastContext';
import { COMPANY_DETAILS } from '@/data/company';
import { FOOTER_NAVIGATION } from '@/data/navigation';
import { newsletterService } from '@/services/newsletterService';
import { isValidEmail } from '@/utils/validation';

export function Footer() {
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { showToast } = useToast();

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidEmail(email)) {
      showToast('Please enter a valid email address.', 'error');
      return;
    }
    setSubmitting(true);
    const res = await newsletterService.subscribe(email);
    setSubmitting(false);
    setEmail('');
    showToast(res.message, 'success');
  };

  return (
    <footer className="border-t border-[#DFD8CC] bg-[#141413] text-[#FAF8F5]">
      <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="space-y-5 lg:col-span-4">
            <div>
              <Link to="/" aria-label="SHREE GOVIND PURCHASE Home" className="inline-block">
                <BrandLogo variant="footer" tone="light" />
              </Link>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[#FAF8F5]/70">
              Architectural leather goods, fine jewellery, timepieces, and curated gift sets
              designed for timeless elegance and delivered across the United Kingdom.
            </p>

            <form onSubmit={handleSubscribe} className="max-w-sm pt-2">
              <label
                htmlFor="footer-newsletter"
                className="block text-[10px] font-medium uppercase tracking-[0.2em] text-[#B89B6A]"
              >
                The Private Journal
              </label>
              <div className="mt-2.5 flex border-b border-[#FAF8F5]/30 pb-2 focus-within:border-[#B89B6A]">
                <input
                  id="footer-newsletter"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full bg-transparent text-sm text-[#FAF8F5] placeholder:text-[#FAF8F5]/45 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={submitting}
                  aria-label="Subscribe to newsletter"
                  className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.18em] text-[#FAF8F5] transition-colors hover:text-[#B89B6A]"
                >
                  <span>Join</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
              <p className="mt-2 text-[11px] text-[#FAF8F5]/55">
                Dispatched from {COMPANY_DETAILS.brandName}. Questions?{' '}
                <a
                  href={`mailto:${COMPANY_DETAILS.contactEmail}`}
                  className="underline underline-offset-2 hover:text-[#B89B6A]"
                >
                  {COMPANY_DETAILS.contactEmail}
                </a>
              </p>
            </form>
          </div>

          {/* Link Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8 lg:pl-12">
            <div className="space-y-4">
              <h3 className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#B89B6A]">
                Collections
              </h3>
              <ul className="space-y-2.5">
                {FOOTER_NAVIGATION.shop.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-sm text-[#FAF8F5]/75 transition-colors hover:text-[#FAF8F5]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#B89B6A]">
                Customer Support
              </h3>
              <ul className="space-y-2.5">
                {FOOTER_NAVIGATION.house.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-sm text-[#FAF8F5]/75 transition-colors hover:text-[#FAF8F5]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="space-y-1.5 border-t border-[#FAF8F5]/15 pt-3 text-xs text-[#FAF8F5]/75">
                <a
                  href={`mailto:${COMPANY_DETAILS.contactEmail}`}
                  className="block transition-colors hover:text-[#B89B6A]"
                >
                  {COMPANY_DETAILS.contactEmail}
                </a>
                <a
                  href={`tel:${COMPANY_DETAILS.telephone.replace(/\s+/g, '')}`}
                  className="block transition-colors hover:text-[#B89B6A]"
                >
                  {COMPANY_DETAILS.telephone}
                </a>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#B89B6A]">
                Legal &amp; Policies
              </h3>
              <ul className="space-y-2.5">
                {FOOTER_NAVIGATION.policies.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-sm text-[#FAF8F5]/75 transition-colors hover:text-[#FAF8F5]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Registered Business & Platform Operator Bar */}
        <div className="mt-14 border-t border-[#FAF8F5]/15 pt-8">
          <div className="grid grid-cols-1 gap-4 text-xs text-[#FAF8F5]/65 md:grid-cols-2 lg:items-center">
            <div className="space-y-1">
              <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#B89B6A]">
                Registered Company Information
              </p>
              <p className="text-[#FAF8F5]/85">
                Platform Operator: <span className="font-medium">{COMPANY_DETAILS.platformOperator}</span>
              </p>
              <p>
                Company Number: {COMPANY_DETAILS.companyNumber} · Incorporated:{' '}
                {COMPANY_DETAILS.incorporatedDate}
              </p>
              <p>Registered Office: {COMPANY_DETAILS.registeredOffice}</p>
            </div>

            <div className="space-y-1 md:text-right">
              <p>
                Official Website:{' '}
                <a
                  href={COMPANY_DETAILS.website}
                  className="text-[#FAF8F5]/90 underline underline-offset-4 hover:text-[#B89B6A]"
                >
                  shreegovindpurchase.uk
                </a>{' '}
                · Support:{' '}
                <a
                  href={`mailto:${COMPANY_DETAILS.contactEmail}`}
                  className="text-[#FAF8F5]/90 underline underline-offset-4 hover:text-[#B89B6A]"
                >
                  {COMPANY_DETAILS.contactEmail}
                </a>{' '}
                · Tel:{' '}
                <a
                  href={`tel:${COMPANY_DETAILS.telephone.replace(/\s+/g, '')}`}
                  className="text-[#FAF8F5]/90 hover:text-[#B89B6A]"
                >
                  {COMPANY_DETAILS.telephone}
                </a>
              </p>
              <p>
                &copy; {new Date().getFullYear()} {COMPANY_DETAILS.brandName}. Operated by{' '}
                {COMPANY_DETAILS.platformOperator}
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
