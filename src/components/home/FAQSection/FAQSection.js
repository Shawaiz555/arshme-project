import { useState } from 'react';

const FAQS = [
  {
    q: 'What sizes do you offer?',
    a: 'We carry sizes XS through 3XL across all collections. Each product page includes a detailed size guide with measurements to help you find your perfect fit. If you are between sizes, we generally recommend sizing up for a more relaxed, modest silhouette.',
  },
  {
    q: 'How long does delivery take?',
    a: 'Standard delivery takes 5–7 business days within the UK. Express 2-day delivery is available at checkout. International orders typically arrive within 10–14 business days. All orders are dispatched with full tracking.',
  },
  {
    q: 'What is your returns policy?',
    a: 'We offer free returns within 30 days of delivery. Items must be unworn, unwashed, and in their original packaging. Simply use the prepaid returns label included in your parcel — no questions asked.',
  },
  {
    q: 'What fabrics do you use?',
    a: 'Our collections are crafted from premium materials including chiffon, crepe, and linen blends. We source fabrics that are breathable, fluid, and designed to retain their shape wash after wash. Full fabric composition is listed on every product page.',
  },
  {
    q: 'Can I amend or cancel my order?',
    a: 'Orders can be amended or cancelled within 1 hour of placing, before they are dispatched from our warehouse. Please contact our customer care team immediately via email and we will do our best to accommodate your request.',
  },
  {
    q: 'Do you restock sold-out items?',
    a: 'Popular styles are restocked based on demand. Use the "Notify Me" button on any sold-out product to be the first to know when it returns. You can also follow us on social media for restock announcements.',
  },
];

const FAQItem = ({ q, a, isOpen, onToggle }) => (
  <div
    className="faq-item border-b border-[#e5e5e5] last:border-b-0"
    style={{ transition: 'background 0.2s' }}
  >
    <button
      className="w-full flex items-center justify-between gap-6 text-left py-6 group"
      onClick={onToggle}
      aria-expanded={isOpen}
    >
      <span
        className="font-heading font-light text-[#1a1a1a] group-hover:opacity-60 transition-opacity duration-200"
        style={{ fontSize: 'clamp(1rem, 1.6vw, 1.2rem)' }}
      >
        {q}
      </span>
      <span
        className="flex-shrink-0 w-7 h-7 flex items-center justify-center border border-[#1a1a1a]/20 rounded-full transition-transform duration-300"
        style={{ transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)' }}
        aria-hidden
      >
        <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
          <line x1="5.5" y1="0" x2="5.5" y2="11" stroke="#1a1a1a" strokeWidth="1.2" />
          <line x1="0" y1="5.5" x2="11" y2="5.5" stroke="#1a1a1a" strokeWidth="1.2" />
        </svg>
      </span>
    </button>

    <div
      className="overflow-hidden transition-all duration-300 ease-in-out"
      style={{ maxHeight: isOpen ? '300px' : '0px', opacity: isOpen ? 1 : 0 }}
    >
      <p
        className="font-body font-light text-[#555555] pb-6 leading-relaxed max-w-[720px]"
        style={{ fontSize: 'clamp(0.88rem, 1.2vw, 1rem)' }}
      >
        {a}
      </p>
    </div>
  </div>
);

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (i) => setOpenIndex(openIndex === i ? null : i);

  return (
    <section className="w-full bg-[#f4efe7]" style={{ padding: 'clamp(4rem,7vw,7rem) 0' }}>
      <div className="max-w-site mx-auto px-[clamp(1rem,4vw,2rem)]">

        {/* Header */}
        <div className="flex flex-col items-center text-center mb-14 gap-4">
          <span
            className="font-body uppercase tracking-[0.28em] text-[#888888]"
            style={{ fontSize: '0.68rem' }}
          >
            Customer Care
          </span>

          <h2
            className="font-heading font-light text-[#1a1a1a] leading-tight"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)' }}
          >
            Frequently Asked Questions
          </h2>

          <div className="flex items-center gap-3">
            <span style={{ display: 'block', width: '40px', height: '1px', background: '#1a1a1a' }} />
            <span className="font-heading text-[#1a1a1a]/30" style={{ fontSize: '1rem' }}>✦</span>
            <span style={{ display: 'block', width: '40px', height: '1px', background: '#1a1a1a' }} />
          </div>

          <p
            className="font-body font-light text-[#555555] max-w-[520px]"
            style={{ fontSize: 'clamp(0.88rem, 1.2vw, 1rem)', lineHeight: 1.75 }}
          >
            Everything you need to know about shopping with Arshmé. Can&apos;t find an answer? Reach out to our team anytime.
          </p>
        </div>

        {/* Two-column layout on desktop */}
        <div className="faq-grid">
          <div className="faq-col">
            {FAQS.slice(0, 3).map((item, i) => (
              <FAQItem
                key={i}
                q={item.q}
                a={item.a}
                isOpen={openIndex === i}
                onToggle={() => toggle(i)}
              />
            ))}
          </div>
          <div className="faq-col">
            {FAQS.slice(3).map((item, i) => (
              <FAQItem
                key={i + 3}
                q={item.q}
                a={item.a}
                isOpen={openIndex === i + 3}
                onToggle={() => toggle(i + 3)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
