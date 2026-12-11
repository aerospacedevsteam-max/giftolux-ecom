import { ArrowRight, CheckCircle2, ShieldCheck, Sparkles, Star, Truck } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/common/Button';
import { SectionHeader } from '@/components/common/SectionHeader';
import { ProductGrid } from '@/components/products/ProductGrid';
import { useToast } from '@/context/ToastContext';
import { COMPANY_DETAILS } from '@/data/company';
import { TESTIMONIALS } from '@/data/content';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { newsletterService } from '@/services/newsletterService';
import { productService } from '@/services/productService';
import type { Category, Collection, Product } from '@/types';
import { isValidEmail } from '@/utils/validation';

export function HomePage() {
  useDocumentTitle(
    'Luxury Fashion & Fine Accessories',
    'Discover SHREE GOVIND PURCHASE: UK luxury fashion accessories, fine jewellery, Swiss timepieces, leather bags, and curated gift collections.',
  );

  const { showToast } = useToast();
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribedMessage, setSubscribedMessage] = useState<string | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [collections, setCollections] = useState<Collection[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    Promise.all([
      productService.getCategories(),
      productService.getCollections(),
      productService.getProducts(),
    ]).then(([cats, cols, prods]) => {
      if (!active) return;
      setCategories(cats);
      setCollections(cols);
      setProducts(prods);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  const featuredCategories = categories.filter((c) => c.featured).slice(0, 6);
  const featuredCollections = collections;
  const trendingProducts = products.filter((p) => p.featured).slice(0, 8);
  const newArrivals = [...products]
    .filter((p) => p.newArrival)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 8);
  const bestSellers = products.filter((p) => p.bestSeller).slice(0, 4);

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidEmail(newsletterEmail)) {
      showToast('Please enter a valid email address.', 'error');
      return;
    }
    const res = await newsletterService.subscribe(newsletterEmail);
    setSubscribedMessage(res.message);
    setNewsletterEmail('');
    showToast('Subscribed to the SHREE GOVIND PURCHASE Private Journal');
  };

  return (
    <div>
      {/* 1. Hero Campaign Banner */}
      <section className="relative overflow-hidden bg-[#141413]">
        <div className="relative mx-auto min-h-[560px] max-w-[1440px] lg:min-h-[680px]">
          <img
            src="/images/hero-campaign.jpg"
            alt="SHREE GOVIND PURCHASE Autumn Winter Atelier Campaign"
            className="absolute inset-0 h-full w-full object-cover object-center opacity-85"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#141413]/80 via-[#141413]/40 to-transparent" />

          <div className="relative z-10 flex min-h-[560px] flex-col justify-end px-4 py-14 sm:px-8 lg:min-h-[680px] lg:justify-center lg:px-16">
            <div className="max-w-xl space-y-6 animate-fade-up">
              <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#B89B6A]">
                Autumn / Winter 2026 Atelier
              </p>
              <h1 className="font-serif text-4xl font-normal leading-[1.08] tracking-[-0.01em] text-[#FAF8F5] sm:text-5xl lg:text-6xl">
                Quiet Luxury, Sculpted for the Modern Wardrobe
              </h1>
              <p className="max-w-md text-sm leading-relaxed text-[#FAF8F5]/85 sm:text-base">
                Full-grain calfskin handbags, double-faced cashmere tailoring, fine jewellery, and
                Swiss timepieces—curated in small editions.
              </p>
              <div className="flex flex-wrap gap-3.5 pt-2">
                <Link to="/shop">
                  <Button variant="gold" size="lg">
                    Explore Collection
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Button>
                </Link>
                <Link to="/new-arrivals">
                  <Button
                    variant="outline"
                    size="lg"
                    className="border-[#FAF8F5]/70 text-[#FAF8F5] hover:border-[#FAF8F5] hover:bg-[#FAF8F5] hover:text-[#141413]"
                  >
                    New Arrivals
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Subtle House Pillars Strip */}
      <section className="border-b border-[#DFD8CC] bg-[#F1ECE4]/60">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 divide-y divide-[#DFD8CC] px-4 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-8 lg:px-12">
          <div className="flex items-center justify-center gap-3 py-4 text-xs tracking-wide text-[#141413]">
            <Truck className="h-4 w-4 text-[#B89B6A]" />
            <span>Complimentary UK Express Delivery Over £250</span>
          </div>
          <div className="flex items-center justify-center gap-3 py-4 text-xs tracking-wide text-[#141413]">
            <Sparkles className="h-4 w-4 text-[#B89B6A]" />
            <span>Signature Ivory Keepsake Gift Packaging</span>
          </div>
          <div className="flex items-center justify-center gap-3 py-4 text-xs tracking-wide text-[#141413]">
            <ShieldCheck className="h-4 w-4 text-[#B89B6A]" />
            <span>30-Day Complimentary UK Returns &amp; Exchanges</span>
          </div>
        </div>
      </section>

      {/* 2. Featured Categories */}
      <section className="mx-auto max-w-[1440px] px-4 py-16 sm:px-8 lg:px-12 lg:py-24">
        <SectionHeader
          eyebrow="Curated Departments"
          title="Shop by Category"
          subtitle="Explore fine fashion accessories, leather goods, watches, jewellery, and gifting edits."
          actionLabel="View All Categories"
          actionTo="/shop"
        />

        <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
          {featuredCategories.map((category) => (
            <Link
              key={category.id}
              to={`/shop?category=${category.slug}`}
              className="group relative flex flex-col overflow-hidden bg-[#F1ECE4]"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={category.image}
                  alt={category.name}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="border-t border-[#DFD8CC] bg-[#FAF8F5] py-4 pr-2">
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-xl text-[#141413] transition-colors group-hover:text-[#B89B6A]">
                    {category.name}
                  </h3>
                  <ArrowRight className="h-4 w-4 text-[#6B655E] transition-transform duration-300 group-hover:translate-x-1 group-hover:text-[#B89B6A]" />
                </div>
                <p className="mt-1 line-clamp-1 text-xs text-[#6B655E]">{category.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. Trending / Featured Products */}
      <section className="border-t border-[#DFD8CC] bg-[#FAF8F5] py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <SectionHeader
            eyebrow="House Highlights"
            title="Trending Now"
            subtitle="Our most sought-after silhouettes in box calfskin, cashmere, and Como silk."
            actionLabel="Shop Featured"
            actionTo="/shop"
          />
          <div className="mt-10">
            <ProductGrid products={trendingProducts} isLoading={loading} />
          </div>
        </div>
      </section>

      {/* 4. Featured Collections */}
      <section className="mx-auto max-w-[1440px] px-4 py-12 sm:px-8 lg:px-12">
        <SectionHeader
          eyebrow="Seasonal Edits"
          title="Featured Collections"
          subtitle="Cohesive capsules curated for effortless daily styling and signature gifting."
          actionLabel="View All Collections"
          actionTo="/collections"
        />

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {featuredCollections.map((collection) => (
            <Link
              key={collection.id}
              to={`/collections/${collection.slug}`}
              className="group relative grid overflow-hidden border border-[#DFD8CC] bg-[#F1ECE4] sm:grid-cols-2"
            >
              <div className="aspect-[4/3] overflow-hidden sm:aspect-auto sm:min-h-[320px]">
                <img
                  src={collection.image}
                  alt={collection.name}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col justify-between p-7 sm:p-9">
                <div className="space-y-3">
                  <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#B89B6A]">
                    {collection.eyebrow}
                  </p>
                  <h3 className="font-serif text-2xl leading-snug text-[#141413] sm:text-3xl">
                    {collection.name}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#6B655E]">
                    {collection.description}
                  </p>
                </div>
                <div className="mt-8 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-[#141413] group-hover:text-[#B89B6A]">
                  <span>{collection.ctaLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 5. New Arrivals */}
      <section className="mx-auto max-w-[1440px] px-4 py-16 sm:px-8 lg:px-12 lg:py-24">
        <SectionHeader
          eyebrow="Just Arrived"
          title="New Arrivals"
          subtitle="Fresh additions across our bags, watches, jewellery, and accessory archives."
          actionLabel="Explore New Arrivals"
          actionTo="/new-arrivals"
        />
        <div className="mt-10">
          <ProductGrid products={newArrivals} isLoading={loading} />
        </div>
      </section>

      {/* 6. Brand Introduction / Atelier Manifesto */}
      <section className="border-y border-[#DFD8CC] bg-[#F1ECE4]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-10 px-4 py-16 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12 lg:py-24">
          <div className="overflow-hidden bg-[#E7E0D5] lg:col-span-6">
            <img
              src="/images/brand-atelier.jpg"
              alt="SHREE GOVIND PURCHASE Craftsmanship"
              loading="lazy"
              className="aspect-[4/5] w-full object-cover object-center"
            />
          </div>

          <div className="space-y-6 lg:col-span-6 lg:pl-4">
            <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#B89B6A]">
              The House of SHREE GOVIND PURCHASE
            </p>
            <h2 className="font-serif text-3xl font-normal leading-tight text-[#141413] sm:text-4xl lg:text-5xl">
              Crafted Without Excess. Designed to Endure.
            </h2>
            <p className="text-sm leading-relaxed text-[#6B655E] sm:text-base">
              Founded on the belief that true elegance whispers, SHREE GOVIND PURCHASE brings together
              architectural calfskin bags, 18k gold vermeil jewellery, Swiss-movement dress watches,
              and bespoke gift sets. Every piece arrives in archival keepsake packaging built to
              honor the ritual of gifting—to someone cherished, or to yourself.
            </p>

            <div className="grid grid-cols-3 gap-6 border-y border-[#DFD8CC] py-6">
              <div>
                <p className="font-serif text-2xl text-[#141413] sm:text-3xl">9</p>
                <p className="mt-1 text-[11px] uppercase tracking-[0.14em] text-[#6B655E]">
                  Curated Departments
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl text-[#141413] sm:text-3xl">London</p>
                <p className="mt-1 text-[11px] uppercase tracking-[0.14em] text-[#6B655E]">
                  UK Registered House
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl text-[#141413] sm:text-3xl">30-Day</p>
                <p className="mt-1 text-[11px] uppercase tracking-[0.14em] text-[#6B655E]">
                  Complimentary Returns
                </p>
              </div>
            </div>

            <Link to="/about" className="inline-block pt-1">
              <Button variant="outline">Discover Our Story</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Best Sellers */}
      <section className="mx-auto max-w-[1440px] px-4 py-16 sm:px-8 lg:px-12 lg:py-24">
        <SectionHeader
          eyebrow="Client Icons"
          title="Best Sellers"
          subtitle="Signature house classics consistently chosen by our UK and international clientele."
          actionLabel="View Best Sellers"
          actionTo="/best-sellers"
        />
        <div className="mt-10">
          <ProductGrid products={bestSellers} isLoading={loading} />
        </div>
      </section>

      {/* 8. Customer Testimonials */}
      <section className="border-t border-[#DFD8CC] bg-[#F1ECE4]/45 py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <SectionHeader
            eyebrow="Client Impressions"
            title="Words from Our Community"
            align="center"
          />

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((item) => (
              <blockquote
                key={item.id}
                className="flex flex-col justify-between border border-[#DFD8CC] bg-[#FAF8F5] p-7 sm:p-8"
              >
                <div className="space-y-4">
                  <div
                    className="flex gap-1 text-[#B89B6A]"
                    aria-label={`${item.rating} out of 5 stars`}
                  >
                    {Array.from({ length: item.rating }).map((_, idx) => (
                      <Star key={idx} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                  <p className="font-serif text-xl leading-relaxed text-[#141413]">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <footer className="mt-6 border-t border-[#DFD8CC] pt-4">
                  <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#141413]">
                    {item.author}
                  </p>
                  <p className="mt-0.5 text-xs text-[#6B655E]">
                    {item.location} · {item.productPurchased}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Newsletter Subscription */}
      <section className="border-t border-[#DFD8CC] bg-[#FAF8F5] py-16 lg:py-24">
        <div className="mx-auto max-w-2xl px-4 text-center sm:px-8">
          <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#B89B6A]">
            Private Invitations
          </p>
          <h2 className="mt-3 font-serif text-3xl font-normal text-[#141413] sm:text-4xl">
            Join the SHREE GOVIND PURCHASE Atelier Journal
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#6B655E]">
            Receive early access to numbered capsule drops, seasonal previews, and 10% off your
            first acquisition.
          </p>

          {subscribedMessage ? (
            <div className="mt-8 inline-flex items-center gap-2.5 border border-[#3A5A40]/30 bg-[#F1ECE4] px-6 py-4 text-sm text-[#141413]">
              <CheckCircle2 className="h-4 w-4 text-[#3A5A40]" />
              <span>{subscribedMessage}</span>
            </div>
          ) : (
            <form
              onSubmit={handleNewsletterSubmit}
              className="mt-8 flex flex-col gap-3 sm:flex-row"
            >
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Enter your email address"
                aria-label="Email address for newsletter"
                className="flex-1 border border-[#DFD8CC] bg-[#FAF8F5] px-4 py-3.5 text-sm text-[#141413] placeholder:text-[#6B655E] focus:border-[#141413] focus:outline-none"
              />
              <Button type="submit" size="lg">
                Subscribe
              </Button>
            </form>
          )}
          <p className="mt-4 text-xs text-[#6B655E]">
            Client inquiries:{' '}
            <a
              href={`mailto:${COMPANY_DETAILS.contactEmail}`}
              className="text-[#141413] underline underline-offset-4 hover:text-[#B89B6A]"
            >
              {COMPANY_DETAILS.contactEmail}
            </a>
          </p>
        </div>
      </section>
    </div>
  );
}
