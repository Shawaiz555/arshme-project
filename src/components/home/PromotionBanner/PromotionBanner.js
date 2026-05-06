import { Link } from 'react-router-dom';

const JUSTIFY = {
  left:   'flex-start',
  center: 'center',
  right:  'flex-end',
};

const TEXT_ALIGN = {
  left:   'left',
  center: 'center',
  right:  'right',
};

const PromotionBanner = ({
  title,
  subtitle,
  image,
  ctaText = 'SHOP NOW',
  ctaLink = '/',
  contentPosition = 'left',
  layout,
}) => {
  const justify = JUSTIFY[contentPosition] || 'flex-start';
  const textAlign = TEXT_ALIGN[contentPosition] || 'left';

  return (
    <section
      className={layout ? `promo-${layout}` : undefined}
      style={{
        position: 'relative',
        width: '100%',
        height: 'clamp(500px, 80vh, 900px)',
        backgroundImage: `url(${image})`,
        backgroundSize: 'cover',
        backgroundPosition: 'top center',
        backgroundRepeat: 'no-repeat',
        overflow: 'hidden',
      }}
    >
      {/* Overlay */}
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.42) 0%, rgba(0,0,0,0.72) 100%)' }}
      />

      {/* Content container */}
      <div
        className="relative h-full max-w-site mx-auto px-[clamp(1rem,4vw,2rem)] flex items-center"
        style={{ justifyContent: justify }}
      >
        <div
          className="promo-content flex flex-col gap-5 max-w-[600px]"
          style={{
            textShadow: '0 1px 8px rgba(0,0,0,0.3)',
            textAlign,
            alignItems: contentPosition === 'center' ? 'center' : 'flex-start',
          }}
        >
          <h2
            className="font-heading font-light text-white leading-tight"
            style={{ fontSize: 'clamp(2.75rem, 5.5vw, 5rem)' }}
          >
            {title}
          </h2>
          <p
            className="text-white/90 overflow-hidden"
            style={{
              fontSize: 'clamp(0.95rem, 1.5vw, 1.15rem)',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
            }}
          >
            {subtitle}
          </p>
          <Link
            to={ctaLink}
            className="text-white text-xs tracking-widest uppercase underline underline-offset-4 transition-opacity duration-[250ms] hover:opacity-70"
          >
            {ctaText}
          </Link>
        </div>
      </div>
    </section>
  );
};

export default PromotionBanner;
