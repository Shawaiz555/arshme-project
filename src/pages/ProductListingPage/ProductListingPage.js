import { useState, useMemo } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { FiSliders, FiChevronDown, FiX } from 'react-icons/fi';
import ProductGrid from '../../components/product/ProductGrid';
import { products, categories } from '../../data/products';

const sortOptions = [
  { value: 'featured',   label: 'Bestsellers' },
  { value: 'new',        label: 'New Arrivals' },
  { value: 'price-asc',  label: 'Price — Low to High' },
  { value: 'price-desc', label: 'Price — High to Low' },
];

const categoryDescriptions = {
  abayas:   'Explore our stunning abaya collection, where timeless elegance meets contemporary design.',
  maxis:    'Effortlessly modest maxi dresses and skirts for every occasion.',
  occasion: 'Beautifully crafted occasion dresses designed to make you shine.',
};

const ALL_SIZES   = ['XXS', 'XS', 'S', 'M', 'L', 'XL', 'XXL', 'One Size'];
const ALL_COLOURS = ['Black', 'White', 'Navy', 'Camel', 'Grey', 'Blush', 'Green', 'Burgundy', 'Ivory', 'Sand'];
const PRICE_RANGES = [
  { label: 'Under £25',   min: 0,   max: 25  },
  { label: '£25 – £50',  min: 25,  max: 50  },
  { label: '£50 – £100', min: 50,  max: 100 },
  { label: 'Over £100',  min: 100, max: Infinity },
];

const ProductListingPage = () => {
  const { category }  = useParams();
  const navigate      = useNavigate();
  const location      = useLocation();
  const isAllProducts = location.pathname === '/products';

  const [sort, setSort]                   = useState('featured');
  const [showFilters, setShowFilters]     = useState(false);
  const [filterSizes, setFilterSizes]     = useState([]);
  const [filterColours, setFilterColours] = useState([]);
  const [filterPrices, setFilterPrices]   = useState([]);
  const [filterInStock, setFilterInStock] = useState(false);

  const catInfo  = categories.find(c => c.slug === category);
  const pageTitle = isAllProducts ? 'All Products' : (catInfo?.name || 'All Products');
  const pageDesc  = isAllProducts ? '' : (categoryDescriptions[category] || '');

  const activeFiltersCount =
    filterSizes.length + filterColours.length + filterPrices.length + (filterInStock ? 1 : 0);

  const filtered = useMemo(() => {
    let list = (isAllProducts || !category)
      ? [...products]
      : products.filter(p => p.category === category);

    if (filterInStock)        list = list.filter(p => p.sizes?.length > 0);
    if (filterSizes.length)   list = list.filter(p => filterSizes.some(s => p.sizes?.includes(s)));
    if (filterColours.length) list = list.filter(p => filterColours.some(c => p.colors?.some(pc => pc.toLowerCase().includes(c.toLowerCase()))));
    if (filterPrices.length) {
      list = list.filter(p =>
        filterPrices.some(label => {
          const range = PRICE_RANGES.find(r => r.label === label);
          return range && p.price >= range.min && p.price < range.max;
        })
      );
    }

    if (sort === 'price-asc')  list = [...list].sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
    if (sort === 'new')        list = [...list].sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    if (sort === 'featured')   list = [...list].sort((a, b) => (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0));

    return list;
  }, [category, isAllProducts, sort, filterSizes, filterColours, filterPrices, filterInStock]);

  const toggleItem = (list, setList, value) =>
    setList(prev => prev.includes(value) ? prev.filter(v => v !== value) : [...prev, value]);

  const clearFilters = () => {
    setFilterSizes([]);
    setFilterColours([]);
    setFilterPrices([]);
    setFilterInStock(false);
  };

  const goToCategory = (slug) => {
    if (!slug) navigate('/products');
    else navigate(`/${slug}`);
  };

  const currentSlug = isAllProducts ? null : category;

  return (
    <div style={{
      maxWidth: '1440px', margin: '0 auto',
      padding: 'calc(var(--announcement-h) + var(--navbar-h) + 2rem) clamp(1rem, 4vw, 2rem) 5rem',
    }}>

      {/* Breadcrumb */}
      <nav style={{
        display: 'flex', alignItems: 'center', gap: '0.5rem',
        fontFamily: '"Jost", sans-serif', fontSize: '0.75rem',
        letterSpacing: '0.15em', textTransform: 'uppercase',
        color: '#888888', paddingBottom: '1.5rem',
      }}>
        <span
          onClick={() => navigate('/')}
          style={{ cursor: 'pointer', color: '#888888', transition: 'color 0.2s' }}
          onMouseEnter={e => e.currentTarget.style.color = '#1a1a1a'}
          onMouseLeave={e => e.currentTarget.style.color = '#888888'}
        >Home</span>
        <span>/</span>
        <span style={{ color: '#1a1a1a' }}>{pageTitle}</span>
      </nav>

      {/* Page header */}
      <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
        <h1 style={{
          fontFamily: '"Cormorant Garamond", Georgia, serif',
          fontSize: 'clamp(2rem, 4vw, 2.75rem)',
          fontWeight: 300, letterSpacing: '0.22em',
          textTransform: 'uppercase', color: '#1a1a1a',
          marginBottom: '0.5rem',
        }}>{pageTitle}</h1>
        {pageDesc && (
          <p style={{
            fontFamily: '"Jost", sans-serif', fontSize: '0.875rem',
            color: '#555555', maxWidth: '600px', margin: '0 auto', lineHeight: 1.7,
          }}>{pageDesc}</p>
        )}
        <p style={{
          fontFamily: '"Jost", sans-serif', fontSize: '0.75rem',
          letterSpacing: '0.12em', color: '#888888', marginTop: '0.5rem',
        }}>
          {filtered.length} product{filtered.length !== 1 ? 's' : ''}
        </p>
      </div>

      {/* Toolbar */}
      <div style={{ paddingBottom: '2rem', borderBottom: '1px solid #e5e5e5' }}>
        {/* Row 1: Filter toggle + Sort */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          gap: '1rem', marginBottom: '0.875rem',
        }}>
          <FilterToggleBtn
            active={showFilters}
            count={activeFiltersCount}
            onClick={() => setShowFilters(p => !p)}
          />
          {/* Sort */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{
              fontFamily: '"Jost", sans-serif', fontSize: '0.75rem',
              letterSpacing: '0.12em', color: '#888888',
            }}>Sort by</span>
            <div style={{ position: 'relative' }}>
              <select
                value={sort}
                onChange={e => setSort(e.target.value)}
                className="custom-select"
                style={{
                  fontFamily: '"Jost", sans-serif', fontSize: '0.75rem',
                  letterSpacing: '0.08em', color: '#1a1a1a',
                  border: '1px solid #e5e5e5', backgroundColor: '#fff',
                  paddingLeft: '0.75rem', paddingRight: '2rem',
                  paddingTop: '0.5rem', paddingBottom: '0.5rem',
                  outline: 'none', cursor: 'pointer',
                }}
              >
                {sortOptions.map(o => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
              <FiChevronDown size={13} strokeWidth={1.5} style={{
                position: 'absolute', right: '8px', top: '50%',
                transform: 'translateY(-50%)', pointerEvents: 'none', color: '#888888',
              }} />
            </div>
          </div>
        </div>

        {/* Row 2: Category tabs — scrollable on small screens */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: '0.5rem',
          overflowX: 'auto', paddingBottom: '2px',
          msOverflowStyle: 'none', scrollbarWidth: 'none',
        }}>
          <CategoryTab
            label="All"
            active={!currentSlug}
            onClick={() => goToCategory(null)}
          />
          {categories.map(cat => (
            <CategoryTab
              key={cat.slug}
              label={cat.name}
              active={currentSlug === cat.slug}
              onClick={() => goToCategory(cat.slug)}
            />
          ))}
        </div>
      </div>

      {/* Body */}
      <div style={{ display: 'flex', gap: '2.5rem', paddingTop: '2rem', alignItems: 'flex-start' }}>

        {/* Sidebar filters */}
        {showFilters && (
          <aside style={{
            width: '220px', flexShrink: 0,
            position: 'sticky',
            top: 'calc(var(--announcement-h) + var(--navbar-h) + 1rem)',
            display: 'flex', flexDirection: 'column', gap: '1.5rem',
          }}>
            {activeFiltersCount > 0 && (
              <button
                onClick={clearFilters}
                style={{
                  display: 'flex', alignItems: 'center', gap: '0.375rem',
                  fontFamily: '"Jost", sans-serif', fontSize: '0.75rem',
                  letterSpacing: '0.12em', color: '#888888',
                  background: 'none', border: 'none', cursor: 'pointer',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={e => e.currentTarget.style.color = '#1a1a1a'}
                onMouseLeave={e => e.currentTarget.style.color = '#888888'}
              >
                <FiX size={12} />
                Clear all filters
              </button>
            )}

            {[
              {
                title: 'Availability',
                content: (
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                    <input
                      type="checkbox"
                      checked={filterInStock}
                      onChange={e => setFilterInStock(e.target.checked)}
                      style={{ width: '14px', height: '14px', accentColor: '#1a1a1a', cursor: 'pointer' }}
                    />
                    <span style={{ fontFamily: '"Jost", sans-serif', fontSize: '0.875rem', color: '#555555' }}>In Stock</span>
                  </label>
                ),
              },
              {
                title: 'Size',
                content: ALL_SIZES.map(s => (
                  <label key={s} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                    <input
                      type="checkbox"
                      checked={filterSizes.includes(s)}
                      onChange={() => toggleItem(filterSizes, setFilterSizes, s)}
                      style={{ width: '14px', height: '14px', accentColor: '#1a1a1a', cursor: 'pointer' }}
                    />
                    <span style={{ fontFamily: '"Jost", sans-serif', fontSize: '0.875rem', color: '#555555' }}>{s}</span>
                  </label>
                )),
              },
              {
                title: 'Colour',
                content: ALL_COLOURS.map(c => (
                  <label key={c} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                    <input
                      type="checkbox"
                      checked={filterColours.includes(c)}
                      onChange={() => toggleItem(filterColours, setFilterColours, c)}
                      style={{ width: '14px', height: '14px', accentColor: '#1a1a1a', cursor: 'pointer' }}
                    />
                    <span style={{ fontFamily: '"Jost", sans-serif', fontSize: '0.875rem', color: '#555555' }}>{c}</span>
                  </label>
                )),
              },
              {
                title: 'Price',
                content: PRICE_RANGES.map(r => (
                  <label key={r.label} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                    <input
                      type="checkbox"
                      checked={filterPrices.includes(r.label)}
                      onChange={() => toggleItem(filterPrices, setFilterPrices, r.label)}
                      style={{ width: '14px', height: '14px', accentColor: '#1a1a1a', cursor: 'pointer' }}
                    />
                    <span style={{ fontFamily: '"Jost", sans-serif', fontSize: '0.875rem', color: '#555555' }}>{r.label}</span>
                  </label>
                )),
              },
            ].map(({ title, content }) => (
              <div key={title} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <h3 style={{
                  fontFamily: '"Jost", sans-serif', fontSize: '0.6875rem',
                  fontWeight: 700, letterSpacing: '0.22em', textTransform: 'uppercase',
                  color: '#1a1a1a', borderBottom: '1px solid #e5e5e5', paddingBottom: '0.5rem',
                }}>{title}</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>{content}</div>
              </div>
            ))}
          </aside>
        )}

        {/* Grid */}
        <div style={{ flex: 1, minWidth: 0 }}>
          {filtered.length > 0 ? (
            <ProductGrid products={filtered} />
          ) : (
            <div style={{
              display: 'flex', flexDirection: 'column',
              alignItems: 'center', gap: '1rem',
              paddingTop: '5rem', paddingBottom: '5rem', textAlign: 'center',
            }}>
              <p style={{
                fontFamily: '"Jost", sans-serif', fontSize: '0.875rem',
                color: '#888888', letterSpacing: '0.08em',
              }}>No products match your filters.</p>
              {activeFiltersCount > 0 && (
                <button
                  onClick={clearFilters}
                  style={{
                    fontFamily: '"Jost", sans-serif', fontSize: '0.75rem',
                    letterSpacing: '0.22em', textTransform: 'uppercase',
                    color: '#1a1a1a', background: 'none', border: 'none',
                    cursor: 'pointer', textDecoration: 'underline',
                    textUnderlineOffset: '3px', transition: 'opacity 0.2s',
                  }}
                  onMouseEnter={e => e.currentTarget.style.opacity = '0.6'}
                  onMouseLeave={e => e.currentTarget.style.opacity = '1'}
                >Clear filters</button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const FilterToggleBtn = ({ active, count, onClick }) => {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex', alignItems: 'center', gap: '0.5rem',
        fontFamily: '"Jost", sans-serif', fontSize: '0.75rem',
        letterSpacing: '0.22em', textTransform: 'uppercase',
        color: active || hovered ? '#1a1a1a' : '#888888',
        fontWeight: active ? 500 : 400,
        background: 'none', border: 'none', cursor: 'pointer',
        transition: 'color 0.2s',
      }}
    >
      <FiSliders size={14} strokeWidth={1.5} />
      <span>Filter{count > 0 ? ` (${count})` : ''}</span>
    </button>
  );
};

const CategoryTab = ({ label, active, onClick }) => {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        padding: '0.375rem 1rem',
        fontFamily: '"Jost", sans-serif', fontSize: '0.75rem',
        letterSpacing: '0.22em', textTransform: 'uppercase',
        whiteSpace: 'nowrap',
        backgroundColor: active ? '#1a1a1a' : 'transparent',
        color: active ? '#fff' : hovered ? '#1a1a1a' : '#888888',
        border: `1px solid ${active ? '#1a1a1a' : '#e5e5e5'}`,
        cursor: 'pointer', transition: 'all 0.2s ease',
      }}
    >{label}</button>
  );
};

export default ProductListingPage;
