import { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useParams, Link } from 'react-router-dom';
import {
  FiHeart, FiMaximize2, FiLayers,
  FiTruck, FiRefreshCcw, FiPhone, FiTag, FiMinus, FiPlus,
  FiBell, FiCheck, FiX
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
  const [notifyOpen, setNotifyOpen] = useState(false);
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

  const isPreOrder = product.isPreOrder === true;
  const isOutOfStock = product.inStock === false && !isPreOrder;

  const handleAdd = () => {
    if (isOutOfStock) return;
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
              {isOutOfStock ? (
                <span className="absolute top-4 left-4 bg-[#888888] text-white font-body text-[0.625rem] tracking-widest uppercase px-3 py-1">
                  OUT OF STOCK
                </span>
              ) : isPreOrder ? (
                <span className="absolute top-4 left-4 bg-[#7c6e5b] text-white font-body text-[0.625rem] tracking-widest uppercase px-3 py-1">
                  PRE-ORDER
                </span>
              ) : product.badge === 'Sale' ? (
                <span className="absolute top-4 left-4 bg-black text-white font-body text-[0.625rem] tracking-widest uppercase px-3 py-1">
                  REDUCED FURTHER
                </span>
              ) : product.badge === 'New In' ? (
                <span className="absolute top-4 left-4 bg-black text-white font-body text-[0.625rem] tracking-widest uppercase px-3 py-1">
                  NEW IN
                </span>
              ) : null}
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
                  <p className={`font-body text-xs tracking-widest uppercase ${isOutOfStock ? 'text-text-muted' : 'text-text'}`}>SELECT SIZE</p>
                  {!isOutOfStock && (
                    <button
                      onClick={openSizeGuide}
                      className="font-body text-xs tracking-widest uppercase text-text bg-none border-none cursor-pointer underline underline-offset-[3px] transition-opacity duration-200 hover:opacity-60"
                    >SIZE GUIDE</button>
                  )}
                </div>
                <div className="grid grid-cols-7 gap-[6px]">
                  {['XXS', 'XS', 'S', 'M', 'L', 'XL', 'XXL'].map(sz => (
                    <SizeBtn
                      key={sz} size={sz}
                      selected={selectedSize === sz}
                      disabled={isOutOfStock}
                      onClick={() => { if (!isOutOfStock) { setSize(sz); setSizeError(false); } }}
                    />
                  ))}
                </div>
                {sizeError && (
                  <p className="font-body text-xs text-sale tracking-wide">Please select a size</p>
                )}
              </div>

              {/* Pre-order info block */}
              {isPreOrder && (
                <div
                  className="flex flex-col gap-3 p-4"
                  style={{ background: '#f8f5f0', borderLeft: '2px solid #7c6e5b' }}
                >
                  <div className="flex items-center gap-2">
                    <span
                      className="font-body text-[9px] tracking-[0.2em] uppercase text-white px-2 py-0.5"
                      style={{ background: '#7c6e5b' }}
                    >
                      Pre-Order
                    </span>
                    {product.preOrderDate && (
                      <span className="font-body text-xs text-[#7c6e5b] tracking-wide">
                        Estimated dispatch: {product.preOrderDate}
                      </span>
                    )}
                  </div>
                  <p className="font-body text-sm text-text-mid leading-relaxed">
                    Reserve your size now and we&apos;ll dispatch as soon as stock arrives. You will not be charged until your order ships.
                  </p>
                  <ul className="flex flex-col gap-1">
                    {[
                      'Guaranteed allocation — your size is reserved',
                      'Free cancellation before dispatch',
                      'Same free delivery and returns policy',
                    ].map(point => (
                      <li key={point} className="flex items-start gap-2 font-body text-xs text-text-mid">
                        <span className="text-[#7c6e5b] mt-px leading-none">✦</span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Out of stock notice */}
              {isOutOfStock && (
                <div className="flex flex-col gap-2 py-4 border-t border-b border-border">
                  <p className="font-body text-xs tracking-widest uppercase text-text-muted">
                    Currently Unavailable
                  </p>
                  <p className="font-body text-sm text-text-mid leading-relaxed">
                    This product is currently out of stock. Leave your email and we&apos;ll notify you the moment it&apos;s back.
                  </p>
                </div>
              )}

              {/* Actions */}
              <div className="flex flex-col gap-3">
                {isPreOrder ? (
                  <div className="flex gap-2">
                    <AddToBagBtn onClick={handleAdd} disabled={false} isPreOrder={true} />
                    <NotifyMeBtn open={notifyOpen} onClick={() => setNotifyOpen(true)} />
                  </div>
                ) : isOutOfStock ? (
                  <NotifyMeBtn open={false} onClick={() => setNotifyOpen(true)} fullWidth />
                ) : (
                  <AddToBagBtn onClick={handleAdd} disabled={false} isPreOrder={false} />
                )}
                <WishlistBtn wishlisted={wishlisted} onClick={() => toggleWishlist(product)} />
              </div>

              {/* Notify Me modal — rendered via portal outside the stacking context */}
              {(isPreOrder || isOutOfStock) && notifyOpen && (
                <NotifyMeModal
                  onClose={() => setNotifyOpen(false)}
                  productName={product.name}
                  productId={product.id}
                  isOutOfStock={isOutOfStock}
                />
              )}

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

const SizeBtn = ({ size, selected, disabled, onClick }) => {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => !disabled && setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      disabled={disabled}
      className={`h-[42px] font-body text-xs tracking-wide transition-all duration-150 ${disabled
        ? 'border border-border bg-[#f8f8f8] text-text-muted cursor-not-allowed opacity-50'
        : selected
          ? 'border border-text bg-text text-white cursor-pointer'
          : hovered
            ? 'border border-text bg-white text-text cursor-pointer'
            : 'border border-border bg-white text-text cursor-pointer'
        }`}
    >{size}</button>
  );
};

const AddToBagBtn = ({ onClick, disabled, isPreOrder }) => {
  const [hovered, setHovered] = useState(false);
  const label = disabled ? 'OUT OF STOCK' : isPreOrder ? 'PRE-ORDER NOW' : 'ADD TO BAG';
  const bgBase = isPreOrder ? '#7c6e5b' : '#1a1a1a';
  const bgHover = isPreOrder ? '#6a5e4b' : '#333333';
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => !disabled && setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      disabled={disabled}
      style={!disabled ? { background: hovered ? bgHover : bgBase } : {}}
      className={`flex-1 h-[52px] font-body text-xs tracking-widest uppercase border-none transition-colors duration-200 ${disabled ? 'bg-[#cccccc] text-white cursor-not-allowed' : 'text-white cursor-pointer'
        }`}
    >
      {label}
    </button>
  );
};

const NotifyMeBtn = ({ open, onClick, fullWidth }) => {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`flex items-center justify-center gap-2 border transition-all duration-200 cursor-pointer font-body text-xs tracking-widest uppercase ${fullWidth ? 'w-full h-[52px]' : 'flex-shrink-0 w-[52px] h-[52px]'
        } ${hovered
          ? 'border-[#7c6e5b] bg-[#7c6e5b] text-white'
          : 'border-[#7c6e5b] bg-[#7c6e5b] text-white'
        }`}
    >
      <FiBell size={15} strokeWidth={1.5} />
      {fullWidth && <span>Notify Me</span>}
    </button>
  );
};

const NotifyMeModal = ({ onClose, productName, productId, isOutOfStock }) => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [status, setStatus] = useState('idle'); // idle | loading | success
  const inputRef = useRef(null);

  // Focus input on open, trap Escape key
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    setTimeout(() => inputRef.current?.focus(), 60);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  // Prevent body scroll while open
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, []);

  const validate = (val) => {
    if (!val.trim()) return 'Please enter your email address.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) return 'Please enter a valid email address.';
    return '';
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const err = validate(email);
    if (err) { setError(err); return; }
    setError('');
    setStatus('loading');
    // Replace setTimeout body with real API call when backend is ready
    setTimeout(() => {
      const key = `notify_${productId}`;
      const existing = JSON.parse(localStorage.getItem(key) || '[]');
      if (!existing.includes(email.toLowerCase().trim())) {
        localStorage.setItem(key, JSON.stringify([...existing, email.toLowerCase().trim()]));
      }
      setStatus('success');
    }, 900);
  };

  return createPortal(
    <div
      className="modal-overlay fixed inset-0 z-[1100] flex items-center justify-center px-4"
      style={{ background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(3px)' }}
      onClick={onClose}
    >
      <div
        className="modal-scale relative w-full max-w-[550px] bg-white flex flex-col shadow-[0_24px_64px_rgba(0,0,0,0.18)]"
        onClick={e => e.stopPropagation()}
      >
        {/* Top accent bar */}
        <div className="h-[3px] w-full" style={{ background: '#7c6e5b' }} />

        {/* Header */}
        <div className="flex items-start justify-between gap-4 px-7 pt-6 pb-4">
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center gap-2">
              <FiBell size={14} strokeWidth={1.5} style={{ color: '#7c6e5b' }} />
              <p className="font-body text-[0.6875rem] tracking-widest uppercase" style={{ color: '#7c6e5b' }}>
                {isOutOfStock ? 'Back in Stock Alert' : 'Pre-Order Notification'}
              </p>
            </div>
            <h2
              className="font-heading font-light text-text leading-snug"
              style={{ fontSize: 'clamp(1.3rem, 2.5vw, 1.6rem)' }}
            >
              {isOutOfStock ? 'Be the First to Know' : 'Notify Me When Ready'}
            </h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="shrink-0 mt-0.5 text-text-muted hover:text-text transition-colors duration-150 border-none bg-none cursor-pointer"
          >
            <FiX size={18} strokeWidth={1.5} />
          </button>
        </div>

        {/* Product name row */}
        <div className="mx-7 mb-5 px-4 py-3" style={{ background: '#f8f5f0' }}>
          <p className="font-body text-xs text-text-muted tracking-wide uppercase mb-0.5">Product</p>
          <p className="font-heading font-light text-text" style={{ fontSize: '1rem' }}>
            {productName}
          </p>
        </div>

        {/* Body */}
        <div className="px-7 pb-7 flex flex-col gap-5">
          {status === 'success' ? (
            <div className="flex flex-col items-center gap-4 py-4 text-center">
              <span
                className="w-14 h-14 rounded-full flex items-center justify-center"
                style={{ background: '#7c6e5b' }}
              >
                <FiCheck size={24} strokeWidth={2} className="text-white" />
              </span>
              <div className="flex flex-col gap-2">
                <p className="font-heading font-light text-text" style={{ fontSize: '1.2rem' }}>
                  You&apos;re on the list
                </p>
                <p className="font-body text-sm text-text-mid leading-relaxed">
                  We&apos;ll send an email to{' '}
                  <span className="font-medium text-text">{email}</span>{' '}
                  as soon as {productName} is {isOutOfStock ? 'back in stock' : 'ready to ship'}.
                </p>
              </div>
              <button
                onClick={onClose}
                className="mt-2 w-full h-[48px] font-body text-xs tracking-widest uppercase text-white border-none cursor-pointer transition-colors duration-150"
                style={{ background: '#1a1a1a' }}
              >
                Continue Shopping
              </button>
              <button
                onClick={() => { setEmail(''); setError(''); setStatus('idle'); }}
                className="font-body text-xs tracking-widest uppercase text-text-muted underline underline-offset-[3px] hover:text-text transition-colors duration-150 bg-none border-none cursor-pointer"
              >
                Use a different email
              </button>
            </div>
          ) : (
            <>
              <p className="font-body text-sm text-text-mid leading-relaxed">
                {isOutOfStock
                  ? `${productName} is currently out of stock. Enter your email and we'll notify you the moment it's available again.`
                  : `Enter your email and we'll send you a notification as soon as ${productName} is dispatched and ready to order.`}
              </p>

              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-3">
                <div className="flex flex-col gap-1.5">
                  <label className="font-body text-[0.6875rem] tracking-widest uppercase text-text">
                    Email Address
                  </label>
                  <input
                    ref={inputRef}
                    type="email"
                    value={email}
                    onChange={e => { setEmail(e.target.value); if (error) setError(''); }}
                    placeholder="you@example.com"
                    className={`w-full h-[48px] px-4 font-body text-sm text-text bg-white border outline-none transition-colors duration-150 placeholder:text-text-muted ${error ? 'border-sale' : 'border-border focus:border-text'
                      }`}
                  />
                  {error && (
                    <p className="font-body text-[11px] text-sale tracking-wide">{error}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full h-[52px] flex items-center justify-center gap-2.5 font-body text-xs tracking-widest uppercase text-white border-none transition-colors duration-150 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                  style={{ background: '#7c6e5b' }}
                >
                  {status === 'loading' ? (
                    <>
                      <span className="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Sending…</span>
                    </>
                  ) : (
                    <>
                      <FiBell size={14} strokeWidth={1.5} />
                      <span>Notify Me</span>
                    </>
                  )}
                </button>
              </form>

              <p className="font-body text-[10px] text-text-muted leading-relaxed text-center">
                One email only — no marketing, no spam. Unsubscribe anytime.
              </p>
            </>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
};

const WishlistBtn = ({ wishlisted, onClick }) => {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`w-full h-[52px] flex items-center justify-center gap-2 font-body text-xs tracking-widest uppercase cursor-pointer transition-all duration-200 ${wishlisted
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
