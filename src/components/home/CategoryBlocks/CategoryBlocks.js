import { Link } from 'react-router-dom';
import { categories } from '../../../data/products';

const CategoryBlocks = () => {
  return (
    <section style={{ padding: '4rem clamp(1rem, 4vw, 2rem)' }}>
      <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
        <p style={{
          fontFamily: '"Jost", sans-serif',
          fontSize: '0.75rem',
          letterSpacing: '0.22em',
          textTransform: 'uppercase',
          color: '#888888',
          marginBottom: '0.5rem',
        }}>
          Shop by Category
        </p>
        <h2 style={{
          fontFamily: '"Cormorant Garamond", Georgia, serif',
          fontSize: '2rem',
          fontWeight: 400,
          letterSpacing: '0.22em',
          textTransform: 'uppercase',
          color: '#1a1a1a',
          lineHeight: 1.1,
        }}>
          Find Your Style
        </h2>
      </div>

      <div className="cat-blocks-grid" style={{ maxWidth: '1440px', margin: '0 auto' }}>
        {categories.map((cat, i) => (
          <Link
            key={cat.id}
            to={`/${cat.slug}`}
            className="cat-card"
            className={i === 0 ? 'featured' : ''}
            style={{
              position: 'relative',
              overflow: 'hidden',
              cursor: 'pointer',
              display: 'block',
            }}
          >
            <img
              src={cat.image}
              alt={cat.name}
              className="cat-img"
              loading="lazy"
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transition: 'transform 0.4s ease',
              }}
            />
            <div
              className="cat-overlay"
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.2) 60%, transparent 100%)',
                opacity: 0.6,
                transition: 'opacity 0.4s ease',
              }}
            />
            <div style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              padding: '1.5rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.25rem',
              zIndex: 1,
            }}>
              <h3 style={{
                fontFamily: '"Cormorant Garamond", Georgia, serif',
                fontSize: '1.25rem',
                fontWeight: 300,
                color: '#fff',
                letterSpacing: '0.08em',
              }}>
                {cat.name}
              </h3>
              <p style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.7)', letterSpacing: '0.15em' }}>
                {cat.count} styles
              </p>
              <span style={{
                fontSize: '0.7rem',
                color: '#fff',
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
                marginTop: '0.25rem',
                textDecoration: 'underline',
                textDecorationColor: 'transparent',
                transition: 'text-decoration-color 0.25s ease',
              }}>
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
