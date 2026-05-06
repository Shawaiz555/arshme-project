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
      className="modal-overlay fixed inset-0 bg-black/50 backdrop-blur-sm z-[9999] flex items-start justify-center pt-[10vh] px-4"
      onClick={closeSearch}
    >
      <div
        className="modal-slide-down w-full max-w-[640px] bg-white shadow-lg"
        onClick={e => e.stopPropagation()}
      >
        {/* Input row */}
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-3 px-5 py-4 border-b border-border"
        >
          <FiSearch size={18} strokeWidth={1.5} className="text-text-muted shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search for abayas, maxis, dresses…"
            className="flex-1 bg-transparent border-none outline-none font-body text-base tracking-[0.04em] text-text"
          />
          <button
            type="button"
            onClick={closeSearch}
            aria-label="Close search"
            className="bg-none border-none cursor-pointer flex items-center p-1 text-text shrink-0 transition-opacity duration-200 hover:opacity-50"
          >
            <FiX size={20} strokeWidth={1.5} />
          </button>
        </form>

        {/* Results */}
        {results.length > 0 && (
          <div className="max-h-[400px] overflow-y-auto">
            {results.map(product => (
              <Link
                key={product.id}
                to={`/products/${product.slug}`}
                onClick={closeSearch}
                className="flex items-center gap-4 px-5 py-3 border-b border-[#f0f0f0] transition-colors duration-150 hover:bg-surface"
              >
                <div className="w-[52px] h-[65px] shrink-0 bg-surface-warm overflow-hidden">
                  <img
                    src={product.images?.[0]}
                    alt={product.name}
                    className="w-full h-full object-cover block"
                  />
                </div>
                <div className="flex-1 min-w-0 flex flex-col gap-1">
                  <p className="font-body text-sm font-medium text-text overflow-hidden text-ellipsis whitespace-nowrap">
                    {product.name}
                  </p>
                  <p className="font-body text-xs text-text-muted tracking-wide capitalize">
                    {product.category}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="font-body text-sm font-medium text-text">
                    £{product.price.toFixed(2)}
                  </span>
                  <FiArrowRight size={13} strokeWidth={1.5} className="text-text-muted" />
                </div>
              </Link>
            ))}
          </div>
        )}

        {q.length >= 2 && results.length === 0 && (
          <p className="font-body text-sm text-text-muted tracking-wide text-center px-5 py-8">
            No results for &ldquo;{query}&rdquo;
          </p>
        )}

        {q.length < 2 && (
          <div className="px-5 py-4 flex gap-2 flex-wrap">
            {['Abayas', 'Maxis', 'Occasion', 'New In', 'Sale'].map(tag => (
              <QuickTag key={tag} label={tag} onClick={() => setQuery(tag.toLowerCase())} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const QuickTag = ({ label, onClick }) => (
  <button
    onClick={onClick}
    className="font-body text-[0.6875rem] tracking-wider uppercase px-3.5 py-1.5 border border-border text-text-mid bg-none cursor-pointer transition-[border-color,color] duration-200 hover:border-text hover:text-text"
  >
    {label}
  </button>
);

export default SearchModal;
