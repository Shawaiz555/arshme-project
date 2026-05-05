import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiSearch, FiX, FiArrowRight } from 'react-icons/fi';
import { createPortal } from 'react-dom';
import { useUI } from '../../../context/UIContext';
import { products } from '../../../data/products';

const SearchOverlay = () => {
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

  const handleSelect = (slug) => {
    closeSearch();
    navigate(`/products/${slug}`);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (results.length === 1) handleSelect(results[0].slug);
    else if (q) { closeSearch(); navigate(`/products?q=${encodeURIComponent(q)}`); }
  };

  const overlay = (
    <div
      className="modal-overlay"
      onClick={closeSearch}
      style={{
        position: 'fixed', inset: 0,
        background: 'rgba(0,0,0,0.55)',
        zIndex: 9999,
        display: 'flex', alignItems: 'flex-start', justifyContent: 'center',
        paddingTop: 'calc(var(--announcement-h) + var(--navbar-h))',
      }}
    >
      <div
        className="modal-slide-down"
        onClick={e => e.stopPropagation()}
        style={{
          width: '100%', maxWidth: '640px',
          backgroundColor: '#fff',
          boxShadow: '0 8px 40px rgba(0,0,0,0.15)',
          margin: '0 clamp(1rem, 4vw, 2rem)',
        }}
      >
        {/* Input row */}
        <form onSubmit={handleSubmit} style={{
          display: 'flex', alignItems: 'center',
          borderBottom: '1px solid #e5e5e5',
          padding: '0 1.25rem',
          height: '60px',
        }}>
          <FiSearch size={18} strokeWidth={1.5} style={{ color: '#888', flexShrink: 0 }} />
          <input
            ref={inputRef}
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search styles, categories…"
            style={{
              flex: 1, border: 'none', outline: 'none',
              fontFamily: '"Jost", sans-serif', fontSize: '0.9375rem',
              color: '#1a1a1a', background: 'none',
              padding: '0 1rem',
            }}
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#888', display: 'flex', alignItems: 'center', padding: '0.25rem' }}
            >
              <FiX size={16} strokeWidth={1.5} />
            </button>
          )}
        </form>

        {/* Results */}
        {results.length > 0 && (
          <div style={{ maxHeight: '360px', overflowY: 'auto' }}>
            {results.map(p => (
              <button
                key={p.id}
                onClick={() => handleSelect(p.slug)}
                style={{
                  display: 'flex', alignItems: 'center', gap: '1rem',
                  width: '100%', padding: '0.875rem 1.25rem',
                  background: 'none', border: 'none', cursor: 'pointer',
                  borderBottom: '1px solid #f0f0f0',
                  textAlign: 'left',
                  transition: 'background 0.15s ease',
                }}
                onMouseEnter={e => e.currentTarget.style.background = '#f8f7f5'}
                onMouseLeave={e => e.currentTarget.style.background = 'none'}
              >
                <div style={{
                  width: '48px', height: '60px', flexShrink: 0,
                  backgroundColor: '#f4f1ee', overflow: 'hidden',
                }}>
                  <img src={p.images[0]} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{
                    fontFamily: '"Jost", sans-serif', fontSize: '0.875rem',
                    fontWeight: 500, color: '#1a1a1a',
                    overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                  }}>{p.name}</p>
                  <p style={{
                    fontFamily: '"Jost", sans-serif', fontSize: '0.75rem',
                    color: '#888888', letterSpacing: '0.08em', textTransform: 'capitalize',
                    marginTop: '0.25rem',
                  }}>{p.category}</p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexShrink: 0 }}>
                  <span style={{ fontFamily: '"Jost", sans-serif', fontSize: '0.875rem', fontWeight: 500, color: '#1a1a1a' }}>
                    £{p.price.toFixed(2)}
                  </span>
                  <FiArrowRight size={14} strokeWidth={1.5} style={{ color: '#888' }} />
                </div>
              </button>
            ))}
          </div>
        )}

        {q.length >= 2 && results.length === 0 && (
          <div style={{
            padding: '2rem 1.25rem', textAlign: 'center',
            fontFamily: '"Jost", sans-serif', fontSize: '0.875rem',
            color: '#888888', letterSpacing: '0.08em',
          }}>
            No results for "{query}"
          </div>
        )}

        {q.length < 2 && (
          <div style={{ padding: '1.25rem', display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            {['Abayas', 'Maxis', 'Occasion', 'New In', 'Sale'].map(tag => (
              <button
                key={tag}
                onClick={() => setQuery(tag.toLowerCase())}
                style={{
                  fontFamily: '"Jost", sans-serif', fontSize: '0.6875rem',
                  letterSpacing: '0.15em', textTransform: 'uppercase',
                  padding: '0.375rem 0.875rem',
                  border: '1px solid #e5e5e5',
                  background: 'none', cursor: 'pointer', color: '#555',
                  transition: 'border-color 0.2s, color 0.2s',
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = '#1a1a1a'; e.currentTarget.style.color = '#1a1a1a'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = '#e5e5e5'; e.currentTarget.style.color = '#555'; }}
              >
                {tag}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  return createPortal(overlay, document.body);
};

export default SearchOverlay;
