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
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        overflow: 'hidden',
      }}
    >
      {/* Overlay */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(to bottom, rgba(0,0,0,0.42) 0%, rgba(0,0,0,0.72) 100%)',
      }} />

      {/* Content container */}
      <div style={{
        position: 'relative',
        height: '100%',
        maxWidth: '1440px',
        margin: '0 auto',
        padding: '0 clamp(1rem, 4vw, 2rem)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: justify,
      }}>
        <div
          className="promo-content"
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '1.25rem',
            maxWidth: '600px',
            textShadow: '0 1px 8px rgba(0,0,0,0.3)',
            textAlign,
            alignItems: contentPosition === 'center' ? 'center' : 'flex-start',
          }}
        >
          <h2 style={{
            fontFamily: '"Cormorant Garamond", Georgia, serif',
            fontWeight: 300,
            color: '#fff',
            lineHeight: 1.1,
            fontSize: 'clamp(2.75rem, 5.5vw, 5rem)',
          }}>
            {title}
          </h2>
          <p style={{
            color: 'rgba(255,255,255,0.9)',
            fontSize: 'clamp(0.95rem, 1.5vw, 1.15rem)',
            overflow: 'hidden',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
          }}>
            {subtitle}
          </p>
          <Link
            to={ctaLink}
            style={{
              color: '#fff',
              fontSize: '0.75rem',
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              textDecoration: 'underline',
              textUnderlineOffset: '4px',
              transition: 'opacity 0.25s ease',
            }}
            onMouseEnter={e => e.currentTarget.style.opacity = '0.7'}
            onMouseLeave={e => e.currentTarget.style.opacity = '1'}
          >
            {ctaText}
          </Link>
        </div>
      </div>
    </section>
  );
};

export default PromotionBanner;
