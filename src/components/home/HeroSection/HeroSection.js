import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';

const slides = [
  {
    id: 1,
    image: '/assets/images/Hero2.jpg',
    title: 'Two Piece Abaya',
    subtitle: 'Our most wanted abaya set for versatile day-to-night elegance',
    href: '/products',
    cta: 'SHOP NOW',
  },
  {
    id: 2,
    image: '/assets/images/Hero1.jpg',
    title: 'The New Collection',
    subtitle: 'Timeless modesty redefined for the modern woman',
    href: '/products',
    cta: 'SHOP NOW',
  },
  {
    id: 3,
    image: '/assets/images/Hero3.jpg',
    title: 'Luxury Hijabs',
    subtitle: 'Premium fabrics in a kaleidoscope of seasonal shades',
    href: '/products',
    cta: 'SHOP NOW',
  },
];

const HeroSection = () => {
  const swiperRef = useRef(null);

  return (
    <section className="relative w-full overflow-hidden mt-10" style={{ height: '100vh', minHeight: '600px', maxHeight: '1000px' }}>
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
            <div className="relative w-full h-full">
              <img
                src={slide.image}
                alt=""
                className="absolute inset-0 w-full h-full object-cover"
                style={{ objectPosition: 'top center' }}
                loading={i === 0 ? 'eager' : 'lazy'}
              />
              {/* Dark overlay */}
              <div
                className="absolute inset-0"
                style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0.15) 40%, rgba(0,0,0,0.55) 100%)' }}
              />
              {/* Content */}
              <div
                className="absolute inset-0 flex items-center justify-center"
                style={{ paddingTop: 'calc(var(--announcement-h) + var(--navbar-h))' }}
              >
                <div className="hero-content-animate flex flex-col items-center text-center gap-5 px-4">
                  <h2
                    className="font-heading font-light text-white tracking-[0.08em] leading-tight"
                    style={{
                      fontSize: 'clamp(3rem, 9vw, 6.5rem)',
                      textShadow: '0 2px 20px rgba(0,0,0,0.3)',
                    }}
                  >
                    {slide.title}
                  </h2>
                  {slide.subtitle && (
                    <p
                      className="text-white/90 tracking-wide max-w-[480px]"
                      style={{
                        fontSize: 'clamp(1rem, 2vw, 1.25rem)',
                        textShadow: '0 1px 8px rgba(0,0,0,0.3)',
                      }}
                    >
                      {slide.subtitle}
                    </p>
                  )}
                  <Link
                    to={slide.href}
                    className="text-white text-xs tracking-widest uppercase underline underline-offset-4 mt-2 transition-opacity duration-[250ms] hover:opacity-70"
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
    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-10">
      {Array.from({ length: count }).map((_, i) => (
        <button
          key={i}
          onClick={() => swiperRef.current?.slideToLoop(i)}
          aria-label={`Go to slide ${i + 1}`}
          className="rounded-full border-none cursor-pointer p-0 transition-all duration-[250ms] ease"
          style={{
            width: i === activeIndex ? '20px' : '6px',
            height: '6px',
            background: i === activeIndex ? '#fff' : 'rgba(255,255,255,0.5)',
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
