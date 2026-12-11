import { Building2, CheckCircle2, Clock, Globe, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { Button } from '@/components/common/Button';
import { useToast } from '@/context/ToastContext';
import { COMPANY_DETAILS } from '@/data/company';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { supportService } from '@/services/supportService';
import { isValidEmail } from '@/utils/validation';

export function ContactPage() {
  useDocumentTitle(
    'Contact Us & Customer Support',
    'Contact SHREE GOVIND PURCHASE customer support at madhur@shreegovindpurchase.uk or +44 7366 631464.',
  );
  const { showToast } = useToast();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Customer Support & Order Assistance');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !isValidEmail(email) || !message.trim()) {
      showToast('Please complete your name, a valid email, and your inquiry.', 'error');
      return;
    }
    setSubmitting(true);
    await supportService.submitInquiry({ name, email, subject, message });
    setSubmitting(false);
    setSubmitted(true);
    showToast('Your inquiry has been logged for our support team');
  };

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-8 lg:px-12 lg:py-14">
      <Breadcrumbs items={[{ label: 'Contact Us' }]} />

      <div className="mt-6 border-b border-[#DFD8CC] pb-8">
        <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#B89B6A]">
          Customer Support &amp; Client Concierge
        </p>
        <h1 className="mt-2 font-serif text-4xl font-normal text-[#141413] sm:text-5xl">
          Contact SHREE GOVIND PURCHASE
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#6B655E]">
          Our UK customer support team is available to assist with order inquiries, product
          guidance, bespoke gift collections, and returns.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
        {/* Support & Registered Business Info */}
        <div className="space-y-6 lg:col-span-5">
          <div className="space-y-6 border border-[#DFD8CC] bg-[#F1ECE4]/55 p-8">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#B89B6A]">
                Customer Support
              </p>
              <h2 className="mt-1 font-serif text-2xl text-[#141413]">Direct Support Channels</h2>
            </div>

            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#B89B6A]" />
                <div>
                  <p className="font-medium text-[#141413]">Contact Email</p>
                  <a
                    href={`mailto:${COMPANY_DETAILS.contactEmail}`}
                    className="text-[#6B655E] underline underline-offset-4 hover:text-[#141413]"
                  >
                    {COMPANY_DETAILS.contactEmail}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#B89B6A]" />
                <div>
                  <p className="font-medium text-[#141413]">Telephone</p>
                  <a
                    href={`tel:${COMPANY_DETAILS.telephone.replace(/\s+/g, '')}`}
                    className="text-[#6B655E] hover:text-[#141413]"
                  >
                    {COMPANY_DETAILS.telephone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Globe className="mt-0.5 h-4 w-4 shrink-0 text-[#B89B6A]" />
                <div>
                  <p className="font-medium text-[#141413]">Official Website</p>
                  <a
                    href={COMPANY_DETAILS.website}
                    className="text-[#6B655E] underline underline-offset-4 hover:text-[#141413]"
                  >
                    shreegovindpurchase.uk
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#B89B6A]" />
                <div>
                  <p className="font-medium text-[#141413]">Support Hours</p>
                  <p className="text-[#6B655E]">{COMPANY_DETAILS.supportHours}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4 border border-[#DFD8CC] bg-[#FAF8F5] p-8">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#B89B6A]">
                Legal &amp; Company Information
              </p>
              <h2 className="mt-1 font-serif text-2xl text-[#141413]">
                Registered Business Details
              </h2>
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-3">
                <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B89B6A]" />
                <div className="space-y-1">
                  <p className="font-medium text-[#141413]">{COMPANY_DETAILS.platformOperator}</p>
                  <p className="text-xs text-[#6B655E]">
                    Company Number: {COMPANY_DETAILS.companyNumber}
                  </p>
                  <p className="text-xs text-[#6B655E]">
                    Incorporated: {COMPANY_DETAILS.incorporatedDate}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B89B6A]" />
                <div>
                  <p className="font-medium text-[#141413]">Registered Office</p>
                  <p className="text-xs leading-relaxed text-[#6B655E]">
                    {COMPANY_DETAILS.registeredOffice}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-7">
          {submitted ? (
            <div className="border border-[#DFD8CC] bg-[#FAF8F5] p-10 text-center">
              <CheckCircle2 className="mx-auto h-7 w-7 text-[#B89B6A]" />
              <h2 className="mt-4 font-serif text-3xl text-[#141413]">Inquiry Logged</h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-[#6B655E]">
                Thank you, {name}. {COMPANY_DETAILS.supportNotice} Our team will reply to {email}{' '}
                shortly.
              </p>
              <Button
                variant="outline"
                className="mt-6"
                onClick={() => {
                  setSubmitted(false);
                  setMessage('');
                }}
              >
                Submit Another Inquiry
              </Button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="space-y-5 border border-[#DFD8CC] bg-[#FAF8F5] p-8 sm:p-10"
            >
              <div>
                <h2 className="font-serif text-2xl text-[#141413]">Send a Support Inquiry</h2>
                <p className="mt-1 text-xs text-[#6B655E]">
                  Direct assistance from {COMPANY_DETAILS.platformOperator}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-name"
                    className="block text-[10px] font-medium uppercase tracking-[0.18em] text-[#6B655E]"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full border border-[#DFD8CC] bg-[#FAF8F5] px-3.5 py-3 text-sm text-[#141413] focus:border-[#141413] focus:outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-email"
                    className="block text-[10px] font-medium uppercase tracking-[0.18em] text-[#6B655E]"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full border border-[#DFD8CC] bg-[#FAF8F5] px-3.5 py-3 text-sm text-[#141413] focus:border-[#141413] focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-subject"
                  className="block text-[10px] font-medium uppercase tracking-[0.18em] text-[#6B655E]"
                >
                  Topic
                </label>
                <select
                  id="contact-subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full border border-[#DFD8CC] bg-[#FAF8F5] px-3.5 py-3 text-sm text-[#141413] focus:border-[#141413] focus:outline-none"
                >
                  <option>Customer Support &amp; Order Assistance</option>
                  <option>Sizing &amp; Product Styling</option>
                  <option>Bespoke Gift Collections</option>
                  <option>Returns &amp; Exchanges</option>
                  <option>Corporate &amp; Press Inquiries</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-message"
                  className="block text-[10px] font-medium uppercase tracking-[0.18em] text-[#6B655E]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="How may our support team assist you?"
                  className="w-full border border-[#DFD8CC] bg-[#FAF8F5] px-3.5 py-3 text-sm text-[#141413] focus:border-[#141413] focus:outline-none"
                />
              </div>

              <div className="flex items-start gap-2.5 border border-[#DFD8CC] bg-[#F1ECE4]/60 px-4 py-3 text-xs text-[#6B655E]">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#B89B6A]" />
                <span>
                  {COMPANY_DETAILS.supportNotice} Direct email:{' '}
                  <a
                    href={`mailto:${COMPANY_DETAILS.contactEmail}`}
                    className="font-medium text-[#141413] underline underline-offset-4 hover:text-[#B89B6A]"
                  >
                    {COMPANY_DETAILS.contactEmail}
                  </a>
                </span>
              </div>

              <Button type="submit" size="lg" isLoading={submitting}>
                Send Inquiry
              </Button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
