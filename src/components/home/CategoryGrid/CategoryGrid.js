import { Link } from 'react-router-dom';

const CategoryGrid = ({ title, items }) => {
  const isSale = title.toLowerCase().includes('sale');

  return (
    <section className="py-16 px-[clamp(1rem,4vw,2rem)] max-w-site mx-auto">
      <div className="text-center mb-10">
        <h2 className="font-heading text-2xl font-normal tracking-widest uppercase text-text leading-tight">
          {title}
        </h2>
      </div>
      <div className="section-grid-4 gap-4">
        {items.map(item => (
          <div key={item.label} className="flex flex-col gap-2">
            <Link
              to={item.href}
              className="relative block overflow-hidden bg-surface"
              style={{ aspectRatio: '4/5' }}
            >
              <img
                src={item.image}
                alt={item.label}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-[400ms] ease block hover:scale-[1.04]"
              />
              {isSale && (
                <div
                  className="absolute inset-0 flex items-end justify-center pb-5"
                  style={{ background: 'linear-gradient(to top, rgba(196,30,58,0.72) 0%, transparent 60%)' }}
                >
                  <span className="text-white text-[0.8125rem] font-medium tracking-widest uppercase">
                    {item.label}
                  </span>
                </div>
              )}
            </Link>
            {!isSale && (
              <span className="font-body text-xs tracking-widest uppercase text-center text-text">
                {item.label}
              </span>
            )}
            {isSale && (
              <Link
                to={item.href}
                className="font-body text-xs tracking-widest uppercase text-center text-text"
              >
                SHOP {item.label}
              </Link>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default CategoryGrid;
