import { Link } from 'react-router-dom';

const LookbookBanner = () => {
  return (
    <section className="relative w-full h-[600px] overflow-hidden">
      <div className="lookbook-img-wrap absolute inset-0 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1600&q=85"
          alt="ARSHMÉ Lookbook"
          className="lookbook-img w-full h-full object-cover transition-transform duration-[8000ms] ease"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-black/38" />
      </div>

      <div className="absolute inset-0 flex flex-col items-center justify-center text-center z-[1] px-4 gap-5">
        <p className="font-body text-xs tracking-widest uppercase text-white/80">
          The Edit
        </p>
        <h2
          className="font-heading font-light text-white leading-tight"
          style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)' }}
        >
          Spring Lookbook 2025
        </h2>
        <p className="text-white/85 max-w-[420px] leading-relaxed text-base">
          Discover our curated selection of modest pieces, styled for the modern woman.
        </p>
        <Link
          to="/lookbook"
          className="mt-2 font-body text-[0.8125rem] tracking-widest uppercase text-white border border-white px-8 py-3 transition-[background,color] duration-[250ms] ease hover:bg-white hover:text-black"
        >
          Explore the Lookbook
        </Link>
      </div>
    </section>
  );
};

export default LookbookBanner;
