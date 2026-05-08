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

const ALL_SIZES = ['XXS', 'XS', 'S', 'M', 'L', 'XL', 'XXL', 'One Size'];

// Derived from actual product data so the filter only shows colours that exist
const ALL_COLOURS = [...new Set(products.flatMap(p => p.colors ?? []))].sort();

const COLOUR_HEX = {
  'Black': '#1a1a1a',
  'Navy': '#1b2a4a',
  'Taupe': '#b5a898',
  'Black/Brown': '#2e1f15',
  'Blush': '#e8b4b8',
  'White': '#f5f5f5',
  'Sage': '#8faa8b',
  'Emerald': '#2d6a4f',
  'Plum': '#7b2d5e',
  'Midnight': '#191970',
  'Sand': '#c4a882',
  'Stone': '#928374',
  'Camel': '#c19a6b',
  'Rose': '#e8a0a0',
  'Midnight Blue': '#1b2a5e',
  'Rust': '#b7410e',
  'Forest': '#2d5a27',
  'Charcoal': '#4a4a4a',
  'Pink/White': '#f2c4ce',
  'Blue/White': '#add8e6',
  'Ivory': '#fffff0',
  'Champagne': '#f7e7ce',
};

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

    if (filterInStock)        list = list.filter(p => p.inStock !== false);
    if (filterSizes.length)   list = list.filter(p => filterSizes.some(s => p.sizes?.includes(s)));
    if (filterColours.length) list = list.filter(p => filterColours.some(c => p.colors?.some(pc => pc.toLowerCase() === c.toLowerCase())));
    if (filterPrices.length) {
      list = list.filter(p =>
        filterPrices.some(label => {
          const range = PRICE_RANGES.find(r => r.label === label);
          return range && p.price >= range.min && p.price <= range.max;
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
    <div
      className="max-w-site mx-auto px-[clamp(1rem,4vw,2rem)] pb-20"
      style={{ paddingTop: 'calc(var(--announcement-h) + var(--navbar-h) + 2rem)' }}
    >

      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 font-body text-xs tracking-wider uppercase text-text-muted pb-6">
        <span
          onClick={() => navigate('/')}
          className="cursor-pointer text-text-muted transition-colors duration-200 hover:text-text"
        >Home</span>
        <span>/</span>
        <span className="text-text">{pageTitle}</span>
      </nav>

      {/* Page header */}
      <div className="text-center mb-10">
        <h1
          className="font-heading font-light tracking-widest uppercase text-text mb-2"
          style={{ fontSize: 'clamp(2rem, 4vw, 2.75rem)' }}
        >{pageTitle}</h1>
        {pageDesc && (
          <p className="font-body text-sm text-text-mid max-w-[600px] mx-auto leading-relaxed">{pageDesc}</p>
        )}
        <p className="font-body text-xs tracking-[0.12em] text-text-muted mt-2">
          {filtered.length} product{filtered.length !== 1 ? 's' : ''}
        </p>
      </div>

      {/* Toolbar */}
      <div className="pb-8 border-b border-border">
        {/* Row 1: Filter toggle + Sort */}
        <div className="flex items-center justify-between gap-4 mb-3.5">
          <FilterToggleBtn
            active={showFilters}
            count={activeFiltersCount}
            onClick={() => setShowFilters(p => !p)}
          />
          {/* Sort */}
          <div className="flex items-center gap-2">
            <span className="font-body text-xs tracking-[0.12em] text-text-muted">Sort by</span>
            <div className="relative">
              <select
                value={sort}
                onChange={e => setSort(e.target.value)}
                className="custom-select font-body text-xs tracking-wide text-text border border-border bg-white pl-3 pr-8 py-2 outline-none cursor-pointer"
              >
                {sortOptions.map(o => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
              <FiChevronDown
                size={13}
                strokeWidth={1.5}
                className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-text-muted"
              />
            </div>
          </div>
        </div>

        {/* Row 2: Category tabs */}
        <div
          className="flex items-center gap-2 overflow-x-auto pb-0.5"
          style={{ msOverflowStyle: 'none', scrollbarWidth: 'none' }}
        >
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
      <div className="flex gap-10 pt-8 items-start">

        {/* Sidebar filters */}
        {showFilters && (
          <aside
            className="w-[220px] shrink-0 flex flex-col gap-6"
            style={{ position: 'sticky', top: 'calc(var(--announcement-h) + var(--navbar-h) + 1rem)' }}
          >
            {activeFiltersCount > 0 && (
              <button
                onClick={clearFilters}
                className="flex items-center gap-1.5 font-body text-xs tracking-[0.12em] text-text-muted bg-none border-none cursor-pointer transition-colors duration-200 hover:text-text"
              >
                <FiX size={12} />
                Clear all filters
              </button>
            )}

            {/* Availability */}
            <FilterSection title="Availability">
              <label className="flex items-center gap-2.5 cursor-pointer group">
                <span
                  className={`w-3.5 h-3.5 border flex items-center justify-center flex-shrink-0 transition-colors duration-150 ${filterInStock ? 'bg-text border-text' : 'border-border bg-white'}`}
                >
                  {filterInStock && (
                    <svg width="8" height="6" viewBox="0 0 8 6" fill="none">
                      <path d="M1 3l2 2 4-4" stroke="white" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </span>
                <input type="checkbox" checked={filterInStock} onChange={e => setFilterInStock(e.target.checked)} className="sr-only" />
                <span className="font-body text-sm text-text-mid group-hover:text-text transition-colors duration-150">In Stock</span>
              </label>
            </FilterSection>

            {/* Size */}
            <FilterSection title="Size">
              <div className="flex flex-wrap gap-1.5">
                {ALL_SIZES.map(s => (
                  <button
                    key={s}
                    onClick={() => toggleItem(filterSizes, setFilterSizes, s)}
                    className={`font-body text-[0.7rem] tracking-wide px-2.5 py-1 border transition-all duration-150 cursor-pointer ${
                      filterSizes.includes(s)
                        ? 'bg-text text-white border-text'
                        : 'bg-white text-text-mid border-border hover:border-text hover:text-text'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </FilterSection>

            {/* Colour */}
            <FilterSection title="Colour">
              <div className="flex flex-col gap-2">
                {ALL_COLOURS.map(c => {
                  const hex = COLOUR_HEX[c];
                  const active = filterColours.includes(c);
                  return (
                    <label key={c} className="flex items-center gap-2.5 cursor-pointer group">
                      <span
                        onClick={() => toggleItem(filterColours, setFilterColours, c)}
                        className={`w-4 h-4 rounded-full border-[1.5px] flex-shrink-0 transition-all duration-150 ${active ? 'ring-1 ring-offset-1 ring-text' : 'ring-0'}`}
                        style={{ background: hex || '#ccc', borderColor: hex ? 'transparent' : '#e5e5e5' }}
                      />
                      <input type="checkbox" checked={active} onChange={() => toggleItem(filterColours, setFilterColours, c)} className="sr-only" />
                      <span className={`font-body text-sm transition-colors duration-150 ${active ? 'text-text font-medium' : 'text-text-mid group-hover:text-text'}`}>{c}</span>
                    </label>
                  );
                })}
              </div>
            </FilterSection>

            {/* Price */}
            <FilterSection title="Price">
              {PRICE_RANGES.map(r => (
                <label key={r.label} className="flex items-center gap-2.5 cursor-pointer group">
                  <span
                    className={`w-3.5 h-3.5 border flex items-center justify-center flex-shrink-0 transition-colors duration-150 ${filterPrices.includes(r.label) ? 'bg-text border-text' : 'border-border bg-white'}`}
                  >
                    {filterPrices.includes(r.label) && (
                      <svg width="8" height="6" viewBox="0 0 8 6" fill="none">
                        <path d="M1 3l2 2 4-4" stroke="white" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </span>
                  <input type="checkbox" checked={filterPrices.includes(r.label)} onChange={() => toggleItem(filterPrices, setFilterPrices, r.label)} className="sr-only" />
                  <span className={`font-body text-sm transition-colors duration-150 ${filterPrices.includes(r.label) ? 'text-text font-medium' : 'text-text-mid group-hover:text-text'}`}>{r.label}</span>
                </label>
              ))}
            </FilterSection>
          </aside>
        )}

        {/* Grid */}
        <div className="flex-1 min-w-0">
          {filtered.length > 0 ? (
            <ProductGrid products={filtered} />
          ) : (
            <div className="flex flex-col items-center gap-4 pt-20 pb-20 text-center">
              <p className="font-body text-sm text-text-muted tracking-wide">No products match your filters.</p>
              {activeFiltersCount > 0 && (
                <button
                  onClick={clearFilters}
                  className="font-body text-xs tracking-widest uppercase text-text bg-none border-none cursor-pointer underline underline-offset-[3px] transition-opacity duration-200 hover:opacity-60"
                >Clear filters</button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const FilterSection = ({ title, children }) => (
  <div className="flex flex-col gap-3 border-b border-border pb-5">
    <h3 className="font-body text-[0.6875rem] font-semibold tracking-widest uppercase text-text">
      {title}
    </h3>
    <div className="flex flex-col gap-2">{children}</div>
  </div>
);

const FilterToggleBtn = ({ active, count, onClick }) => {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`flex items-center gap-2 font-body text-xs tracking-widest uppercase bg-none border-none cursor-pointer transition-colors duration-200 ${active || hovered ? 'text-text font-medium' : 'text-text-muted font-normal'}`}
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
      className={`px-4 py-1.5 font-body text-xs tracking-widest uppercase whitespace-nowrap border cursor-pointer transition-all duration-200 ${
        active
          ? 'bg-text text-white border-text'
          : hovered
          ? 'bg-transparent text-text border-border'
          : 'bg-transparent text-text-muted border-border'
      }`}
    >{label}</button>
  );
};

export default ProductListingPage;
