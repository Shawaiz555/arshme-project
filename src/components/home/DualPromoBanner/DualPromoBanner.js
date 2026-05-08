import { Link } from 'react-router-dom';

const DualPromoBanner = ({ left, right }) => (
  <section className="dual-promo-grid w-full">
    {[left, right].map((panel, i) => (
      <div
        key={i}
        className="dual-promo-panel mx-1"
        style={{
          backgroundImage: `url(${panel.image})`,
          backgroundSize: 'cover',
          backgroundPosition: panel.bgPosition || 'top center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        {/* Gradient overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to bottom, rgba(0,0,0,0.18) 0%, rgba(0,0,0,0.62) 60%, rgba(0,0,0,0.75) 100%)',
          }}
        />

        {/* Thin top accent line */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2"
          style={{ width: '1px', height: '48px', background: 'rgba(255,255,255,0.35)' }}
        />

        {/* Content */}
        <div className="relative h-full flex flex-col items-center justify-center text-center px-8 gap-4">
          {panel.tag && (
            <span
              className="font-body uppercase tracking-[0.25em] text-white/70"
              style={{ fontSize: '0.68rem' }}
            >
              {panel.tag}
            </span>
          )}

          <h2
            className="font-heading font-light text-white leading-tight"
            style={{
              fontSize: 'clamp(2rem, 3.8vw, 3.4rem)',
              textShadow: '0 2px 24px rgba(0,0,0,0.35)',
            }}
          >
            {panel.title}
          </h2>

          {panel.subtitle && (
            <p
              className="text-white/80 font-body font-light max-w-[340px]"
              style={{
                fontSize: 'clamp(0.82rem, 1.2vw, 1rem)',
                lineHeight: 1.7,
                textShadow: '0 1px 8px rgba(0,0,0,0.3)',
              }}
            >
              {panel.subtitle}
            </p>
          )}

          {/* Decorative divider */}
          <div className="flex items-center gap-3 my-1">
            <span style={{ display: 'block', width: '32px', height: '1px', background: 'rgba(255,255,255,0.5)' }} />
            <span
              className="font-heading text-white/60"
              style={{ fontSize: '1.1rem', lineHeight: 1 }}
            >
              ✦
            </span>
            <span style={{ display: 'block', width: '32px', height: '1px', background: 'rgba(255,255,255,0.5)' }} />
          </div>

          <Link
            to={panel.ctaLink || '/products'}
            className="
              inline-block font-body uppercase tracking-widest text-white
              border border-white/50 hover:border-white hover:bg-white hover:text-[#1a1a1a]
              transition-all duration-300 ease-out
            "
            style={{
              fontSize: '0.68rem',
              letterSpacing: '0.2em',
              padding: '0.7rem 1.8rem',
            }}
          >
            {panel.ctaText || 'Shop Now'}
          </Link>
        </div>

        {/* Bottom corner label */}
        <div
          className="absolute bottom-5 left-1/2 -translate-x-1/2 font-body font-light text-white/40 uppercase tracking-[0.3em]"
          style={{ fontSize: '0.6rem', whiteSpace: 'nowrap' }}
        >
          {panel.label || ''}
        </div>
      </div>
    ))}
  </section>
);

export default DualPromoBanner;
