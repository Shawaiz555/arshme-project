import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';

const slides = [
  {
    id: 1,
    image: '/assets/images/ClothingHero2.jpg',
    title: 'Two Piece Abaya',
    subtitle: 'Our most wanted abaya set for versatile day-to-night elegance',
    href: '/products',
    cta: 'SHOP NOW',
  },
  {
    id: 2,
    image: '/assets/images/ClothingHero1.jpg',
    title: 'The New Collection',
    subtitle: 'Timeless modesty redefined for the modern woman',
    href: '/products',
    cta: 'SHOP NOW',
  },
  {
    id: 3,
    image: '/assets/images/ClothingHero3.jpg',
    title: 'Luxury Hijabs',
    subtitle: 'Premium fabrics in a kaleidoscope of seasonal shades',
    href: '/products',
    cta: 'SHOP NOW',
  },
];

const HeroSection = () => {
  const swiperRef = useRef(null);

  return (
    /* Full viewport height, sits behind the fixed navbar. The navbar overlays on top via z-index */
    <section
      style={{
        position: 'relative',
        width: '100%',
        height: '100vh',
        minHeight: '600px',
        maxHeight: '1000px',
        overflow: 'hidden',
        marginTop: 0,
      }}
    >
      <Swiper
        modules={[Autoplay]}
        onSwiper={(swiper) => { swiperRef.current = swiper; }}
        slidesPerView={1}
        loop
        speed={800}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        className="swiper-hero"
      >
        {slides.map((slide, i) => (
          <SwiperSlide key={slide.id}>
            <div style={{ position: 'relative', width: '100%', height: '100%' }}>
              <img
                src={slide.image}
                alt=""
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                }}
                loading={i === 0 ? 'eager' : 'lazy'}
              />
              {/* Dark overlay */}
              <div style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(to bottom, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0.15) 40%, rgba(0,0,0,0.55) 100%)',
              }} />
              {/* Content — centred, pushed down to clear the navbar visually */}
              <div style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                paddingTop: 'calc(var(--announcement-h) + var(--navbar-h))',
              }}>
                <div className="hero-content-animate" style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  textAlign: 'center',
                  gap: '1.25rem',
                  padding: '0 1rem',
                }}>
                  <h2 style={{
                    fontFamily: '"Cormorant Garamond", Georgia, serif',
                    fontWeight: 300,
                    color: '#fff',
                    letterSpacing: '0.08em',
                    lineHeight: 1.1,
                    fontSize: 'clamp(3rem, 9vw, 6.5rem)',
                    textShadow: '0 2px 20px rgba(0,0,0,0.3)',
                  }}>
                    {slide.title}
                  </h2>
                  {slide.subtitle && (
                    <p style={{
                      color: 'rgba(255,255,255,0.9)',
                      letterSpacing: '0.08em',
                      maxWidth: '480px',
                      fontSize: 'clamp(1rem, 2vw, 1.25rem)',
                      textShadow: '0 1px 8px rgba(0,0,0,0.3)',
                    }}>
                      {slide.subtitle}
                    </p>
                  )}
                  <Link
                    to={slide.href}
                    style={{
                      color: '#fff',
                      fontSize: '0.75rem',
                      letterSpacing: '0.22em',
                      textTransform: 'uppercase',
                      textDecoration: 'underline',
                      textUnderlineOffset: '4px',
                      marginTop: '0.5rem',
                      opacity: 1,
                      transition: 'opacity 0.25s ease',
                    }}
                    onMouseEnter={e => e.currentTarget.style.opacity = '0.7'}
                    onMouseLeave={e => e.currentTarget.style.opacity = '1'}
                  >
                    {slide.cta}
                  </Link>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Dots */}
      <SwipeDots swiperRef={swiperRef} count={slides.length} />
    </section>
  );
};

const SwipeDots = ({ swiperRef, count }) => {
  const activeIndex = useActiveIndex(swiperRef);

  return (
    <div style={{
      position: 'absolute',
      bottom: '1.5rem',
      left: '50%',
      transform: 'translateX(-50%)',
      display: 'flex',
      gap: '0.5rem',
      zIndex: 10,
    }}>
      {Array.from({ length: count }).map((_, i) => (
        <button
          key={i}
          onClick={() => swiperRef.current?.slideToLoop(i)}
          aria-label={`Go to slide ${i + 1}`}
          style={{
            borderRadius: '9999px',
            border: 'none',
            cursor: 'pointer',
            transition: 'all 0.25s ease',
            width: i === activeIndex ? '20px' : '6px',
            height: '6px',
            background: i === activeIndex ? '#fff' : 'rgba(255,255,255,0.5)',
            padding: 0,
          }}
        />
      ))}
    </div>
  );
};

function useActiveIndex(swiperRef) {
  const { useState, useEffect } = require('react');
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      if (swiperRef.current) setIndex(swiperRef.current.realIndex ?? 0);
    }, 100);
    return () => clearInterval(interval);
  }, [swiperRef]);
  return index;
}

export default HeroSection;
