import { useState } from 'react';
import { Link } from 'react-router-dom';

const MegaMenu = ({ columns, featured, onClose }) => (
  <div className="megamenu-panel absolute top-full left-0 right-0 bg-white border-t border-border shadow-lg z-[100]">
    <div className="max-w-site mx-auto px-[clamp(1rem,4vw,2rem)] py-10 flex gap-12 items-start">

      {/* Link columns */}
      <div className="flex gap-12">
        {columns.map(col => (
          <div key={col.title} className="min-w-[130px]">
            <p className="font-body text-[11px] font-bold tracking-widest uppercase text-text mb-4">
              {col.title}
            </p>
            <ul className="flex flex-col gap-3">
              {col.links.map(link => (
                <li key={link.label}>
                  <MegaLink to={link.href} onClick={onClose}>
                    {link.label}
                  </MegaLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Featured images */}
      {featured && featured.length > 0 && (
        <div className="flex gap-6 ml-auto">
          {featured.map((item, idx) => (
            <FeaturedItem key={idx} item={item} onClose={onClose} />
          ))}
        </div>
      )}
    </div>
  </div>
);

const MegaLink = ({ to, onClick, children }) => (
  <Link
    to={to}
    onClick={onClick}
    className="font-body text-sm text-text-mid tracking-wide block transition-colors duration-200 hover:text-text"
  >
    {children}
  </Link>
);

const FeaturedItem = ({ item, onClose }) => {
  const [hovered, setHovered] = useState(false);
  return (
    <Link
      to={item.href}
      onClick={onClose}
      className="relative w-[240px] shrink-0 overflow-hidden block"
      style={{ aspectRatio: '3/4' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <img
        src={item.image}
        alt=""
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-[400ms] ease"
        style={{ transform: hovered ? 'scale(1.05)' : 'scale(1)' }}
      />
      <div className="absolute inset-0 flex flex-col justify-end p-5 gap-1"
        style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.65) 0%, transparent 55%)' }}
      >
        <h3
          className="font-heading text-lg font-light text-white leading-tight"
          dangerouslySetInnerHTML={{ __html: item.title }}
        />
        <span className="font-body text-[0.7rem] tracking-wider text-white/90 underline underline-offset-2">
          {item.cta}
        </span>
      </div>
    </Link>
  );
};

export default MegaMenu;
