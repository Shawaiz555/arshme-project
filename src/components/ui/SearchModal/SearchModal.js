import { useState, useEffect, useRef } from 'react';
import { FiSearch, FiX, FiArrowRight } from 'react-icons/fi';
import { Link, useNavigate } from 'react-router-dom';
import { useUI } from '../../../context/UIContext';
import { products } from '../../../data/products';

const SearchModal = () => {
  const { isSearchOpen, closeSearch } = useUI();
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isSearchOpen) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 60);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isSearchOpen]);

  useEffect(() => {
    const fn = (e) => { if (e.key === 'Escape') closeSearch(); };
    window.addEventListener('keydown', fn);
    return () => window.removeEventListener('keydown', fn);
  }, [closeSearch]);

  if (!isSearchOpen) return null;

  const q = query.trim().toLowerCase();
  const results = q.length >= 2
    ? products.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      ).slice(0, 6)
    : [];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (results.length === 1) {
      closeSearch();
      navigate(`/products/${results[0].slug}`);
    }
  };

  return (
    <div
      className="modal-overlay"
      onClick={closeSearch}
      style={{
        position: 'fixed', inset: 0,
        background: 'rgba(0,0,0,0.5)',
        backdropFilter: 'blur(4px)',
        zIndex: 9999,
        display: 'flex', alignItems: 'flex-start', justifyContent: 'center',
        paddingTop: '10vh', paddingLeft: '1rem', paddingRight: '1rem',
      }}
    >
      <div
        className="modal-slide-down"
        onClick={e => e.stopPropagation()}
        style={{
          width: '100%', maxWidth: '640px',
          backgroundColor: '#fff',
          boxShadow: '0 8px 40px rgba(0,0,0,0.15)',
        }}
      >
        {/* Input row */}
        <form onSubmit={handleSubmit} style={{
          display: 'flex', alignItems: 'center', gap: '0.75rem',
          padding: '1rem 1.25rem',
          borderBottom: '1px solid #e5e5e5',
        }}>
          <FiSearch size={18} strokeWidth={1.5} style={{ color: '#888888', flexShrink: 0 }} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search for abayas, maxis, dresses…"
            style={{
              flex: 1, background: 'transparent', border: 'none', outline: 'none',
              fontFamily: '"Jost", sans-serif', fontSize: '0.9375rem',
              letterSpacing: '0.04em', color: '#1a1a1a',
            }}
          />
          <button
            type="button"
            onClick={closeSearch}
            aria-label="Close search"
            style={{
              background: 'none', border: 'none', cursor: 'pointer',
              display: 'flex', alignItems: 'center', padding: '0.25rem',
              color: '#1a1a1a', flexShrink: 0, transition: 'opacity 0.2s',
            }}
            onMouseEnter={e => e.currentTarget.style.opacity = '0.5'}
            onMouseLeave={e => e.currentTarget.style.opacity = '1'}
          >
            <FiX size={20} strokeWidth={1.5} />
          </button>
        </form>

        {/* Results */}
        {results.length > 0 && (
          <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
            {results.map(product => (
              <Link
                key={product.id}
                to={`/products/${product.slug}`}
                onClick={closeSearch}
                style={{
                  display: 'flex', alignItems: 'center', gap: '1rem',
                  padding: '0.75rem 1.25rem',
                  borderBottom: '1px solid #f0f0f0',
                  transition: 'background 0.15s ease',
                }}
                onMouseEnter={e => e.currentTarget.style.background = '#f8f7f5'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                <div style={{
                  width: '52px', height: '65px', flexShrink: 0,
                  backgroundColor: '#f4f1ee', overflow: 'hidden',
                }}>
                  <img
                    src={product.images?.[0]}
                    alt={product.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                </div>
                <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                  <p style={{
                    fontFamily: '"Jost", sans-serif', fontSize: '0.875rem',
                    fontWeight: 500, color: '#1a1a1a',
                    overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                  }}>{product.name}</p>
                  <p style={{
                    fontFamily: '"Jost", sans-serif', fontSize: '0.75rem',
                    color: '#888888', letterSpacing: '0.08em', textTransform: 'capitalize',
                  }}>{product.category}</p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexShrink: 0 }}>
                  <span style={{
                    fontFamily: '"Jost", sans-serif', fontSize: '0.875rem',
                    fontWeight: 500, color: '#1a1a1a',
                  }}>£{product.price.toFixed(2)}</span>
                  <FiArrowRight size={13} strokeWidth={1.5} style={{ color: '#888888' }} />
                </div>
              </Link>
            ))}
          </div>
        )}

        {q.length >= 2 && results.length === 0 && (
          <p style={{
            fontFamily: '"Jost", sans-serif', fontSize: '0.875rem',
            color: '#888888', letterSpacing: '0.08em',
            textAlign: 'center', padding: '2rem 1.25rem',
          }}>
            No results for &ldquo;{query}&rdquo;
          </p>
        )}

        {q.length < 2 && (
          <div style={{ padding: '1rem 1.25rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {['Abayas', 'Maxis', 'Occasion', 'New In', 'Sale'].map(tag => (
              <QuickTag key={tag} label={tag} onClick={() => setQuery(tag.toLowerCase())} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const QuickTag = ({ label, onClick }) => {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        fontFamily: '"Jost", sans-serif', fontSize: '0.6875rem',
        letterSpacing: '0.15em', textTransform: 'uppercase',
        padding: '0.375rem 0.875rem',
        border: `1px solid ${hovered ? '#1a1a1a' : '#e5e5e5'}`,
        color: hovered ? '#1a1a1a' : '#555555',
        background: 'none', cursor: 'pointer',
        transition: 'border-color 0.2s, color 0.2s',
      }}
    >{label}</button>
  );
};

export default SearchModal;
