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
      className="modal-overlay fixed inset-0 bg-black/55 z-[9999] flex items-start justify-center"
      style={{ paddingTop: 'calc(var(--announcement-h) + var(--navbar-h))' }}
      onClick={closeSearch}
    >
      <div
        className="modal-slide-down w-full max-w-[640px] bg-white shadow-lg mx-[clamp(1rem,4vw,2rem)]"
        onClick={e => e.stopPropagation()}
      >
        {/* Input row */}
        <form
          onSubmit={handleSubmit}
          className="flex items-center border-b border-border px-5 h-[60px]"
        >
          <FiSearch size={18} strokeWidth={1.5} className="text-text-muted shrink-0" />
          <input
            ref={inputRef}
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search styles, categories…"
            className="flex-1 border-none outline-none font-body text-base text-text bg-none px-4"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="bg-none border-none cursor-pointer text-text-muted flex items-center p-1"
            >
              <FiX size={16} strokeWidth={1.5} />
            </button>
          )}
        </form>

        {/* Results */}
        {results.length > 0 && (
          <div className="max-h-[360px] overflow-y-auto">
            {results.map(p => (
              <button
                key={p.id}
                onClick={() => handleSelect(p.slug)}
                className="flex items-center gap-4 w-full px-5 py-3.5 bg-none border-none cursor-pointer border-b border-[#f0f0f0] text-left transition-colors duration-150 hover:bg-surface"
              >
                <div className="w-12 h-[60px] shrink-0 bg-surface-warm overflow-hidden">
                  <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover block" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-body text-sm font-medium text-text overflow-hidden text-ellipsis whitespace-nowrap">
                    {p.name}
                  </p>
                  <p className="font-body text-xs text-text-muted tracking-wide capitalize mt-1">
                    {p.category}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="font-body text-sm font-medium text-text">
                    £{p.price.toFixed(2)}
                  </span>
                  <FiArrowRight size={14} strokeWidth={1.5} className="text-text-muted" />
                </div>
              </button>
            ))}
          </div>
        )}

        {q.length >= 2 && results.length === 0 && (
          <div className="px-5 py-8 text-center font-body text-sm text-text-muted tracking-wide">
            No results for "{query}"
          </div>
        )}

        {q.length < 2 && (
          <div className="p-5 flex gap-3 flex-wrap">
            {['Abayas', 'Maxis', 'Occasion', 'New In', 'Sale'].map(tag => (
              <button
                key={tag}
                onClick={() => setQuery(tag.toLowerCase())}
                className="font-body text-[0.6875rem] tracking-wider uppercase px-3.5 py-1.5 border border-border bg-none cursor-pointer text-text-mid transition-[border-color,color] duration-200 hover:border-text hover:text-text"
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
