import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  FiHeart, FiMaximize2, FiLayers,
  FiTruck, FiRefreshCcw, FiPhone, FiTag, FiMinus, FiPlus
} from 'react-icons/fi';
import { getProductBySlug, products } from '../../data/products';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useUI } from '../../context/UIContext';
import ProductGrid from '../../components/product/ProductGrid';
import SizeGuideModal from '../../components/ui/SizeGuideModal';

const Accordion = ({ title, children, defaultOpen = false }) => {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-border">
      <button
        onClick={() => setOpen(p => !p)}
        className="flex items-center justify-between w-full py-4 font-body text-xs tracking-widest uppercase font-medium text-text bg-none border-none cursor-pointer transition-opacity duration-200 hover:opacity-60"
      >
        <span>{title}</span>
        {open ? <FiMinus size={14} strokeWidth={1.5} /> : <FiPlus size={14} strokeWidth={1.5} />}
      </button>
      {open && (
        <div className="pb-5 font-body text-sm text-text-mid leading-relaxed">
          {children}
        </div>
      )}
    </div>
  );
};

const ProductDetailPage = () => {
  const { slug } = useParams();
  const product = getProductBySlug(slug);
  const { addItem } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { openSizeGuide, openCart } = useUI();

  const [selectedSize, setSize] = useState(null);
  const [sizeError, setSizeError] = useState(false);
  const wishlisted = product ? isInWishlist(product.id) : false;

  if (!product) {
    return (
      <div
        className="flex flex-col items-center justify-center min-h-[60vh] gap-4"
        style={{ paddingTop: 'calc(var(--announcement-h) + var(--navbar-h))' }}
      >
        <h1 className="font-heading text-xl font-light text-text">Product not found</h1>
        <Link
          to="/"
          className="font-body text-xs tracking-widest uppercase text-text underline underline-offset-[3px]"
        >
          Return to Home
        </Link>
      </div>
    );
  }

  const handleAdd = () => {
    if (!selectedSize) { setSizeError(true); return; }
    setSizeError(false);
    addItem(product, selectedSize);
    openCart();
  };

  const related = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <>
      <SizeGuideModal />
      <div
        className="w-full mx-auto px-[clamp(1rem,4vw,2rem)] pb-20"
        style={{ paddingTop: 'calc(var(--announcement-h) + var(--navbar-h) + 2rem)' }}
      >

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 font-body text-xs tracking-wider uppercase text-text-muted mb-8">
          <Link
            to="/"
            className="text-text-muted transition-colors duration-200 hover:text-text"
          >Home</Link>
          <span>/</span>
          <Link
            to={`/${product.category}`}
            className="text-text-muted transition-colors duration-200 hover:text-text capitalize"
          >{product.category}</Link>
          <span>/</span>
          <span className="text-text">{product.name}</span>
        </nav>

        {/* Layout: gallery + info */}
        <div className="grid gap-8 md:gap-12 items-start" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))' }}>

          {/* Gallery */}
          <div className="flex flex-col gap-2">
            {/* Main image */}
            <div className="relative bg-surface overflow-hidden" style={{ aspectRatio: '3/4' }}>
              <img
                src={(product.images || [])[0]}
                alt={`${product.name} main view`}
                className="w-full h-full object-cover block"
              />
              {product.badge === 'Sale' && (
                <span className="absolute top-4 left-4 bg-black text-white font-body text-[0.625rem] tracking-widest uppercase px-3 py-1">
                  REDUCED FURTHER
                </span>
              )}
            </div>
            {/* Thumbnail grid */}
            {(product.images || []).length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {(product.images || []).slice(1).map((img, i) => (
                  <div key={i} className="bg-surface overflow-hidden" style={{ aspectRatio: '3/4' }}>
                    <img
                      src={img}
                      alt={`${product.name} view ${i + 2}`}
                      className="w-full h-full object-cover block"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Sticky info panel */}
          <div className="md:sticky" style={{ top: 'calc(var(--announcement-h) + var(--navbar-h) + 2rem)' }}>
            <div className="flex flex-col gap-5">

              {/* Heading */}
              <div className="flex flex-col gap-2">
                <span className="font-body text-[0.6875rem] tracking-widest uppercase text-text-muted">
                  {product.category}
                </span>
                <h1 className="font-heading text-[2.25rem] font-light tracking-[0.1em] uppercase leading-[1.15] text-text">
                  {product.name}
                </h1>
                <div className="flex items-baseline gap-3">
                  <span className="font-body text-md font-medium text-sale">
                    £{product.price.toFixed(2)}
                  </span>
                  {product.originalPrice && (
                    <s className="font-body text-sm text-text-muted">
                      £{product.originalPrice.toFixed(2)}
                    </s>
                  )}
                </div>
              </div>

              <p className="font-body text-sm text-text-mid leading-relaxed">
                The {product.name} offers a relaxed fit, though we suggest selecting your usual size.
                It showcases a timeless silhouette complemented by wide sleeves
                and a drawstring waist that lets you adjust the fit to your preference.
              </p>

              {/* Feature icons */}
              <div className="grid grid-cols-3 gap-2 py-4 border-t border-b border-border">
                {[
                  { Icon: FiMaximize2, label: 'Size & Length Options' },
                  { Icon: FiLayers, label: 'Fully Lined' },
                  { Icon: FiPlus, label: 'Pockets' },
                ].map(({ Icon, label }) => (
                  <div key={label} className="flex flex-col items-center gap-2 text-center">
                    <Icon size={22} strokeWidth={1} className="text-text" />
                    <span className="font-body text-[0.6875rem] tracking-wide text-text-mid leading-snug">
                      {label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Colour */}
              <div className="flex flex-col gap-2">
                <p className="font-body text-xs tracking-widest uppercase text-text">COLOUR: MULTICOLOUR</p>
                <div className="w-[42px] h-[42px] rounded-full border-2 border-border p-[3px] flex items-center justify-center">
                  <div
                    className="w-full h-full rounded-full"
                    style={{ background: 'linear-gradient(135deg, #f59e0b, #10b981)' }}
                  />
                </div>
              </div>

              {/* Size selector */}
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <p className="font-body text-xs tracking-widest uppercase text-text">SELECT SIZE</p>
                  <button
                    onClick={openSizeGuide}
                    className="font-body text-xs tracking-widest uppercase text-text bg-none border-none cursor-pointer underline underline-offset-[3px] transition-opacity duration-200 hover:opacity-60"
                  >SIZE GUIDE</button>
                </div>
                <div className="grid grid-cols-7 gap-[6px]">
                  {['XXS', 'XS', 'S', 'M', 'L', 'XL', 'XXL'].map(sz => (
                    <SizeBtn
                      key={sz} size={sz}
                      selected={selectedSize === sz}
                      onClick={() => { setSize(sz); setSizeError(false); }}
                    />
                  ))}
                </div>
                {sizeError && (
                  <p className="font-body text-xs text-sale tracking-wide">Please select a size</p>
                )}
              </div>

              {/* Actions */}
              <div className="flex flex-col gap-3">
                <AddToBagBtn onClick={handleAdd} />
                <WishlistBtn wishlisted={wishlisted} onClick={() => toggleWishlist(product)} />
              </div>

              {/* Accordions */}
              <div className="border-t border-border">
                <Accordion title="FABRIC & FIT" defaultOpen={true}>
                  <div className="flex flex-col gap-3">
                    <p className="font-body text-[0.6875rem] tracking-widest uppercase text-text-muted">FIT</p>
                    <div className="relative flex justify-between items-center py-4">
                      <div className="fit-track" />
                      {['Slim Fit', 'Regular Fit', 'Loose Fit'].map((label, i) => (
                        <div key={label} className="relative flex flex-col items-center gap-2 z-[1]">
                          <div
                            className={`w-3 h-3 rounded-full border-2 ${i === 2 ? 'border-text bg-text' : 'border-border bg-white'}`}
                          />
                          <span className="font-body text-[0.625rem] tracking-wide whitespace-nowrap text-text-muted">
                            {label}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </Accordion>
                <Accordion title="DESCRIPTION & DETAILS">
                  <p>Detailed breakdown of {product.name} including fabric weight and weave.</p>
                </Accordion>
                <Accordion title="MATERIALS & CARE ADVICE">
                  <p>100% Premium Crepe. Machine wash cold, hang dry.</p>
                </Accordion>
                <Accordion title="DELIVERY & RETURNS">
                  <p>Free standard delivery on orders over £120. 30-day return window.</p>
                </Accordion>
              </div>

              {/* Trust icons */}
              <div className="flex flex-col gap-3 pt-2">
                {[
                  { Icon: FiTruck, label: 'FREE DELIVERY ON ALL ORDERS OVER £120.00' },
                  { Icon: FiRefreshCcw, label: 'EASY PAPERLESS RETURNS & FREE EXCHANGES' },
                  { Icon: FiPhone, label: 'CONTACT OUR CUSTOMER CARE TEAM' },
                  { Icon: FiTag, label: 'DISCOVER MORE ABOUT THE BRAND' },
                ].map(({ Icon, label }) => (
                  <div key={label} className="flex items-center gap-3">
                    <Icon size={16} strokeWidth={1.5} className="text-text-muted shrink-0" />
                    <span className="font-body text-[0.6875rem] tracking-[0.12em] text-text-muted">
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Related products */}
        {related.length > 0 && (
          <div className="mt-20">
            <div className="flex gap-8 border-b border-border mb-8">
              <button className="font-body text-xs tracking-widest uppercase pb-3 font-medium text-text bg-none border-none border-b-2 border-b-text cursor-pointer">
                WEAR WITH
              </button>
              <button
                className="font-body text-xs tracking-widest uppercase pb-3 text-text-muted bg-none border-none cursor-pointer transition-colors duration-200 hover:text-text"
              >
                RECENTLY VIEWED
              </button>
            </div>
            <ProductGrid products={related} />
          </div>
        )}
      </div>
    </>
  );
};

const SizeBtn = ({ size, selected, onClick }) => {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`h-[42px] font-body text-xs tracking-wide cursor-pointer transition-all duration-150 ${
        selected
          ? 'border border-text bg-text text-white'
          : hovered
          ? 'border border-text bg-white text-text'
          : 'border border-border bg-white text-text'
      }`}
    >{size}</button>
  );
};

const AddToBagBtn = ({ onClick }) => {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`w-full h-[52px] text-white font-body text-xs tracking-widest uppercase border-none cursor-pointer transition-colors duration-200 ${hovered ? 'bg-[#333]' : 'bg-black'}`}
    >ADD TO BAG</button>
  );
};

const WishlistBtn = ({ wishlisted, onClick }) => {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`w-full h-[52px] flex items-center justify-center gap-2 font-body text-xs tracking-widest uppercase cursor-pointer transition-all duration-200 ${
        wishlisted
          ? 'bg-text text-white border border-text'
          : hovered
          ? 'bg-surface text-text border border-text'
          : 'bg-white text-text border border-border'
      }`}
    >
      <FiHeart size={16} fill={wishlisted ? 'currentColor' : 'none'} />
      {wishlisted ? 'IN WISHLIST' : 'ADD TO WISHLIST'}
    </button>
  );
};

export default ProductDetailPage;
