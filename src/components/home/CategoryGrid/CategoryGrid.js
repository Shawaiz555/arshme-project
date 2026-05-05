import { Link } from 'react-router-dom';

const CategoryGrid = ({ title, items }) => {
  const isSale = title.toLowerCase().includes('sale');

  return (
    <section style={{
      padding: '4rem clamp(1rem, 4vw, 2rem)',
      maxWidth: '1440px',
      margin: '0 auto',
    }}>
      <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
        <h2 style={{
          fontFamily: '"Cormorant Garamond", Georgia, serif',
          fontSize: '2rem',
          fontWeight: 400,
          letterSpacing: '0.22em',
          textTransform: 'uppercase',
          color: '#1a1a1a',
          lineHeight: 1.1,
        }}>
          {title}
        </h2>
      </div>
      <div className="section-grid-4" style={{ gap: '1rem' }}>
        {items.map(item => (
          <div key={item.label} style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <Link
              to={item.href}
              style={{
                position: 'relative',
                display: 'block',
                overflow: 'hidden',
                backgroundColor: '#f8f7f5',
                aspectRatio: '4/5',
              }}
            >
              <img
                src={item.image}
                alt={item.label}
                loading="lazy"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  transition: 'transform 0.4s ease',
                  display: 'block',
                }}
              />
              {isSale && (
                <div style={{
                  position: 'absolute',
                  inset: 0,
                  display: 'flex',
                  alignItems: 'flex-end',
                  justifyContent: 'center',
                  paddingBottom: '1.25rem',
                  background: 'linear-gradient(to top, rgba(196,30,58,0.72) 0%, transparent 60%)',
                }}>
                  <span style={{
                    color: '#fff',
                    fontSize: '0.8125rem',
                    fontWeight: 500,
                    letterSpacing: '0.22em',
                    textTransform: 'uppercase',
                  }}>
                    {item.label}
                  </span>
                </div>
              )}
            </Link>
            {!isSale && (
              <span style={{
                fontFamily: '"Jost", sans-serif',
                fontSize: '0.75rem',
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
                textAlign: 'center',
                color: '#1a1a1a',
              }}>
                {item.label}
              </span>
            )}
            {isSale && (
              <Link
                to={item.href}
                style={{
                  fontFamily: '"Jost", sans-serif',
                  fontSize: '0.75rem',
                  letterSpacing: '0.22em',
                  textTransform: 'uppercase',
                  textAlign: 'center',
                  color: '#1a1a1a',
                }}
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
