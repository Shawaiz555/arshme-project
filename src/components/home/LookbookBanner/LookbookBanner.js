import { Link } from 'react-router-dom';

const LookbookBanner = () => {
  return (
    <section style={{
      position: 'relative',
      width: '100%',
      height: '600px',
      overflow: 'hidden',
    }}>
      <div
        className="lookbook-img-wrap"
        style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}
      >
        <img
          src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1600&q=85"
          alt="ARSHMÉ Lookbook"
          className="lookbook-img"
          loading="lazy"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 8s ease',
          }}
        />
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'rgba(0,0,0,0.38)',
        }} />
      </div>

      <div style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        zIndex: 1,
        padding: '0 1rem',
        gap: '1.25rem',
      }}>
        <p style={{
          fontFamily: '"Jost", sans-serif',
          fontSize: '0.75rem',
          letterSpacing: '0.22em',
          textTransform: 'uppercase',
          color: 'rgba(255,255,255,0.8)',
        }}>
          The Edit
        </p>
        <h2 style={{
          fontFamily: '"Cormorant Garamond", Georgia, serif',
          fontWeight: 300,
          color: '#fff',
          lineHeight: 1.1,
          fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
        }}>
          Spring Lookbook 2025
        </h2>
        <p style={{
          color: 'rgba(255,255,255,0.85)',
          maxWidth: '420px',
          lineHeight: 1.7,
          fontSize: '0.9375rem',
        }}>
          Discover our curated selection of modest pieces, styled for the modern woman.
        </p>
        <Link
          to="/lookbook"
          style={{
            marginTop: '0.5rem',
            fontFamily: '"Jost", sans-serif',
            fontSize: '0.8125rem',
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            color: '#fff',
            border: '1px solid #fff',
            padding: '0.75rem 2rem',
            transition: 'background 0.25s ease, color 0.25s ease',
          }}
          onMouseEnter={e => { e.currentTarget.style.background = '#fff'; e.currentTarget.style.color = '#000'; }}
          onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#fff'; }}
        >
          Explore the Lookbook
        </Link>
      </div>
    </section>
  );
};

export default LookbookBanner;
