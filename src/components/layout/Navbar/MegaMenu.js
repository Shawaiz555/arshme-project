import { useState } from 'react';
import { Link } from 'react-router-dom';

const MegaMenu = ({ columns, featured, onClose }) => (
  <div
    className="megamenu-panel"
    style={{
      position: 'absolute',
      top: '100%',
      left: 0,
      right: 0,
      backgroundColor: '#fff',
      borderTop: '1px solid #e5e5e5',
      boxShadow: '0 8px 40px rgba(0,0,0,0.10)',
      zIndex: 100,
    }}
  >
    <div style={{
      maxWidth: '1440px',
      margin: '0 auto',
      padding: '2.5rem clamp(1rem, 4vw, 2rem)',
      display: 'flex',
      gap: '3rem',
      alignItems: 'flex-start',
    }}>

      {/* Link columns */}
      <div style={{ display: 'flex', gap: '3rem' }}>
        {columns.map(col => (
          <div key={col.title} style={{ minWidth: '130px' }}>
            <p style={{
              fontFamily: '"Jost", sans-serif',
              fontSize: '11px',
              fontWeight: 700,
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              color: '#1a1a1a',
              marginBottom: '1rem',
            }}>
              {col.title}
            </p>
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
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
        <div style={{ display: 'flex', gap: '1.5rem', marginLeft: 'auto' }}>
          {featured.map((item, idx) => (
            <FeaturedItem key={idx} item={item} onClose={onClose} />
          ))}
        </div>
      )}
    </div>
  </div>
);

const MegaLink = ({ to, onClick, children }) => {
  const [hovered, setHovered] = useState(false);
  return (
    <Link
      to={to}
      onClick={onClick}
      style={{
        fontFamily: '"Jost", sans-serif',
        fontSize: '0.875rem',
        color: hovered ? '#1a1a1a' : '#555555',
        letterSpacing: '0.08em',
        transition: 'color 0.2s ease',
        display: 'block',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {children}
    </Link>
  );
};

const FeaturedItem = ({ item, onClose }) => {
  const [hovered, setHovered] = useState(false);
  return (
    <Link
      to={item.href}
      onClick={onClose}
      style={{
        position: 'relative',
        width: '240px',
        flexShrink: 0,
        overflow: 'hidden',
        display: 'block',
        aspectRatio: '3/4',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <img
        src={item.image}
        alt=""
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transition: 'transform 0.4s ease',
          transform: hovered ? 'scale(1.05)' : 'scale(1)',
        }}
      />
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(to top, rgba(0,0,0,0.65) 0%, transparent 55%)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        padding: '1.25rem',
        gap: '0.25rem',
      }}>
        <h3
          style={{
            fontFamily: '"Cormorant Garamond", Georgia, serif',
            fontSize: '1.25rem',
            fontWeight: 300,
            color: '#fff',
            lineHeight: 1.2,
          }}
          dangerouslySetInnerHTML={{ __html: item.title }}
        />
        <span style={{
          fontFamily: '"Jost", sans-serif',
          fontSize: '0.7rem',
          letterSpacing: '0.15em',
          color: 'rgba(255,255,255,0.9)',
          textDecoration: 'underline',
          textUnderlineOffset: '2px',
        }}>
          {item.cta}
        </span>
      </div>
    </Link>
  );
};

export default MegaMenu;
