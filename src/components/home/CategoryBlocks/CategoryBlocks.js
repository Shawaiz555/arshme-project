import { Link } from 'react-router-dom';
import { categories } from '../../../data/products';

const CategoryBlocks = () => {
  return (
    <section className="py-16 px-[clamp(1rem,4vw,2rem)]">
      <div className="text-center mb-10">
        <p className="font-body text-xs tracking-widest uppercase text-text-muted mb-2">
          Shop by Category
        </p>
        <h2 className="font-heading text-2xl font-normal tracking-widest uppercase text-text leading-tight">
          Find Your Style
        </h2>
      </div>

      <div className="cat-blocks-grid max-w-site mx-auto">
        {categories.map((cat, i) => (
          <Link
            key={cat.id}
            to={`/${cat.slug}`}
            className={`cat-card relative overflow-hidden cursor-pointer block${i === 0 ? ' featured' : ''}`}
          >
            <img
              src={cat.image}
              alt={cat.name}
              className="cat-img absolute inset-0 w-full h-full object-cover transition-transform duration-[400ms] ease"
              loading="lazy"
            />
            <div
              className="cat-overlay absolute inset-0 opacity-60 transition-opacity duration-[400ms] ease"
              style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.2) 60%, transparent 100%)' }}
            />
            <div className="absolute bottom-0 left-0 p-6 flex flex-col gap-1 z-[1]">
              <h3 className="font-heading text-lg font-light text-white tracking-[0.08em]">
                {cat.name}
              </h3>
              <p className="text-[0.7rem] text-white/70 tracking-wider">
                {cat.count} styles
              </p>
              <span className="text-[0.7rem] text-white tracking-widest uppercase mt-1 underline decoration-transparent transition-[text-decoration-color] duration-[250ms] ease">
                Shop Now
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default CategoryBlocks;
