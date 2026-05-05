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
    <div style={{ borderBottom: '1px solid #e5e5e5' }}>
      <button
        onClick={() => setOpen(p => !p)}
        style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          width: '100%', padding: '1rem 0',
          fontFamily: '"Jost", sans-serif', fontSize: '0.75rem',
          letterSpacing: '0.22em', textTransform: 'uppercase',
          fontWeight: 500, color: '#1a1a1a',
          background: 'none', border: 'none', cursor: 'pointer',
          transition: 'opacity 0.2s',
        }}
        onMouseEnter={e => e.currentTarget.style.opacity = '0.6'}
        onMouseLeave={e => e.currentTarget.style.opacity = '1'}
      >
        <span>{title}</span>
        {open ? <FiMinus size={14} strokeWidth={1.5} /> : <FiPlus size={14} strokeWidth={1.5} />}
      </button>
      {open && (
        <div style={{
          paddingBottom: '1.25rem',
          fontFamily: '"Jost", sans-serif', fontSize: '0.875rem',
          color: '#555555', lineHeight: 1.7,
        }}>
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
      <div style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        justifyContent: 'center', minHeight: '60vh', gap: '1rem',
        paddingTop: 'calc(var(--announcement-h) + var(--navbar-h))',
      }}>
        <h1 style={{
          fontFamily: '"Cormorant Garamond", Georgia, serif',
          fontSize: '1.5rem', fontWeight: 300, color: '#1a1a1a',
        }}>Product not found</h1>
        <Link to="/" style={{
          fontFamily: '"Jost", sans-serif', fontSize: '0.75rem',
          letterSpacing: '0.22em', textTransform: 'uppercase',
          color: '#1a1a1a', textDecoration: 'underline', textUnderlineOffset: '3px',
        }}>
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
      <div style={{
        maxWidth: '100%', margin: '0 auto',
        padding: 'calc(var(--announcement-h) + var(--navbar-h) + 2rem) clamp(1rem, 4vw, 2rem) 5rem',
      }}>

        {/* Breadcrumb */}
        <nav style={{
          display: 'flex', alignItems: 'center', gap: '0.5rem',
          fontFamily: '"Jost", sans-serif', fontSize: '0.75rem',
          letterSpacing: '0.15em', textTransform: 'uppercase',
          color: '#888888', marginBottom: '2rem',
        }}>
          <Link to="/"
            style={{ color: '#888888', transition: 'color 0.2s' }}
            onMouseEnter={e => e.currentTarget.style.color = '#1a1a1a'}
            onMouseLeave={e => e.currentTarget.style.color = '#888888'}
          >Home</Link>
          <span>/</span>
          <Link to={`/${product.category}`}
            style={{ color: '#888888', transition: 'color 0.2s', textTransform: 'capitalize' }}
            onMouseEnter={e => e.currentTarget.style.color = '#1a1a1a'}
            onMouseLeave={e => e.currentTarget.style.color = '#888888'}
          >{product.category}</Link>
          <span>/</span>
          <span style={{ color: '#1a1a1a' }}>{product.name}</span>
        </nav>

        {/* Layout: gallery + info */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1.1fr 0.9fr',
          gap: '3rem', alignItems: 'start',
        }}>

          {/* Gallery */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {/* Main image */}
            <div style={{
              position: 'relative', backgroundColor: '#f8f7f5',
              overflow: 'hidden', height: '620px',
            }}>
              <img
                src={(product.images || [])[0]}
                alt={`${product.name} main view`}
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
              {product.badge === 'Sale' && (
                <span style={{
                  position: 'absolute', top: '1rem', left: '1rem',
                  backgroundColor: '#000', color: '#fff',
                  fontFamily: '"Jost", sans-serif', fontSize: '0.625rem',
                  letterSpacing: '0.22em', textTransform: 'uppercase',
                  padding: '0.25rem 0.75rem',
                }}>
                  REDUCED FURTHER
                </span>
              )}
            </div>
            {/* Thumbnail grid */}
            {(product.images || []).length > 1 && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.5rem' }}>
                {(product.images || []).slice(1).map((img, i) => (
                  <div
                    key={i}
                    style={{
                      backgroundColor: '#f8f7f5', overflow: 'hidden',
                      height: '280px',
                    }}
                  >
                    <img
                      src={img}
                      alt={`${product.name} view ${i + 2}`}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Sticky info panel */}
          <div style={{
            position: 'sticky',
            top: 'calc(var(--announcement-h) + var(--navbar-h) + 2rem)',
          }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>

              {/* Heading */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <span style={{
                  fontFamily: '"Jost", sans-serif', fontSize: '0.6875rem',
                  letterSpacing: '0.22em', textTransform: 'uppercase', color: '#888888',
                }}>{product.category}</span>
                <h1 style={{
                  fontFamily: '"Cormorant Garamond", Georgia, serif',
                  fontSize: '2.25rem', fontWeight: 300,
                  letterSpacing: '0.1em', textTransform: 'uppercase',
                  lineHeight: 1.15, color: '#1a1a1a',
                }}>{product.name}</h1>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.75rem' }}>
                  <span style={{
                    fontFamily: '"Jost", sans-serif', fontSize: '1.125rem',
                    fontWeight: 500, color: '#c41e3a',
                  }}>£{product.price.toFixed(2)}</span>
                  {product.originalPrice && (
                    <s style={{
                      fontFamily: '"Jost", sans-serif', fontSize: '0.875rem', color: '#888888',
                    }}>£{product.originalPrice.toFixed(2)}</s>
                  )}
                </div>
              </div>

              <p style={{
                fontFamily: '"Jost", sans-serif', fontSize: '0.875rem',
                color: '#555555', lineHeight: 1.7,
              }}>
                The {product.name} offers a relaxed fit, though we suggest selecting your usual size.
                It showcases a timeless silhouette complemented by wide sleeves
                and a drawstring waist that lets you adjust the fit to your preference.
              </p>

              {/* Feature icons */}
              <div style={{
                display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '0.5rem', padding: '1rem 0',
                borderTop: '1px solid #e5e5e5', borderBottom: '1px solid #e5e5e5',
              }}>
                {[
                  { Icon: FiMaximize2, label: 'Size & Length Options' },
                  { Icon: FiLayers, label: 'Fully Lined' },
                  { Icon: FiPlus, label: 'Pockets' },
                ].map(({ Icon, label }) => (
                  <div key={label} style={{
                    display: 'flex', flexDirection: 'column',
                    alignItems: 'center', gap: '0.5rem', textAlign: 'center',
                  }}>
                    <Icon size={22} strokeWidth={1} style={{ color: '#1a1a1a' }} />
                    <span style={{
                      fontFamily: '"Jost", sans-serif', fontSize: '0.6875rem',
                      letterSpacing: '0.08em', color: '#555555', lineHeight: 1.3,
                    }}>{label}</span>
                  </div>
                ))}
              </div>

              {/* Colour */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <p style={{
                  fontFamily: '"Jost", sans-serif', fontSize: '0.75rem',
                  letterSpacing: '0.22em', textTransform: 'uppercase', color: '#1a1a1a',
                }}>COLOUR: MULTICOLOUR</p>
                <div style={{
                  width: '42px', height: '42px', borderRadius: '50%',
                  border: '2px solid #e5e5e5', padding: '3px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <div style={{
                    width: '100%', height: '100%', borderRadius: '50%',
                    background: 'linear-gradient(135deg, #f59e0b, #10b981)',
                  }} />
                </div>
              </div>

              {/* Size selector */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <p style={{
                    fontFamily: '"Jost", sans-serif', fontSize: '0.75rem',
                    letterSpacing: '0.22em', textTransform: 'uppercase', color: '#1a1a1a',
                  }}>SELECT SIZE</p>
                  <button
                    onClick={openSizeGuide}
                    style={{
                      fontFamily: '"Jost", sans-serif', fontSize: '0.75rem',
                      letterSpacing: '0.22em', textTransform: 'uppercase',
                      color: '#1a1a1a', background: 'none', border: 'none',
                      cursor: 'pointer', textDecoration: 'underline',
                      textUnderlineOffset: '3px', transition: 'opacity 0.2s',
                    }}
                    onMouseEnter={e => e.currentTarget.style.opacity = '0.6'}
                    onMouseLeave={e => e.currentTarget.style.opacity = '1'}
                  >SIZE GUIDE</button>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '6px' }}>
                  {['XXS', 'XS', 'S', 'M', 'L', 'XL', 'XXL'].map(sz => (
                    <SizeBtn
                      key={sz} size={sz}
                      selected={selectedSize === sz}
                      onClick={() => { setSize(sz); setSizeError(false); }}
                    />
                  ))}
                </div>
                {sizeError && (
                  <p style={{
                    fontFamily: '"Jost", sans-serif', fontSize: '0.75rem',
                    color: '#c41e3a', letterSpacing: '0.08em',
                  }}>Please select a size</p>
                )}
              </div>

              {/* Actions */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <AddToBagBtn onClick={handleAdd} />
                <WishlistBtn wishlisted={wishlisted} onClick={() => toggleWishlist(product)} />
              </div>

              {/* Accordions */}
              <div style={{ borderTop: '1px solid #e5e5e5' }}>
                <Accordion title="FABRIC & FIT" defaultOpen={true}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    <p style={{
                      fontFamily: '"Jost", sans-serif', fontSize: '0.6875rem',
                      letterSpacing: '0.22em', textTransform: 'uppercase', color: '#888888',
                    }}>FIT</p>
                    <div style={{ position: 'relative', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 0' }}>
                      <div className="fit-track" />
                      {['Slim Fit', 'Regular Fit', 'Loose Fit'].map((label, i) => (
                        <div key={label} style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', zIndex: 1 }}>
                          <div style={{
                            width: '12px', height: '12px', borderRadius: '50%',
                            border: `2px solid ${i === 2 ? '#1a1a1a' : '#e5e5e5'}`,
                            backgroundColor: i === 2 ? '#1a1a1a' : '#fff',
                          }} />
                          <span style={{
                            fontFamily: '"Jost", sans-serif', fontSize: '0.625rem',
                            letterSpacing: '0.08em', whiteSpace: 'nowrap', color: '#888888',
                          }}>{label}</span>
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
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', paddingTop: '0.5rem' }}>
                {[
                  { Icon: FiTruck, label: 'FREE DELIVERY ON ALL ORDERS OVER £120.00' },
                  { Icon: FiRefreshCcw, label: 'EASY PAPERLESS RETURNS & FREE EXCHANGES' },
                  { Icon: FiPhone, label: 'CONTACT OUR CUSTOMER CARE TEAM' },
                  { Icon: FiTag, label: 'DISCOVER MORE ABOUT THE BRAND' },
                ].map(({ Icon, label }) => (
                  <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <Icon size={16} strokeWidth={1.5} style={{ color: '#888888', flexShrink: 0 }} />
                    <span style={{
                      fontFamily: '"Jost", sans-serif', fontSize: '0.6875rem',
                      letterSpacing: '0.12em', color: '#888888',
                    }}>{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Related products */}
        {related.length > 0 && (
          <div style={{ marginTop: '5rem' }}>
            <div style={{
              display: 'flex', gap: '2rem',
              borderBottom: '1px solid #e5e5e5', marginBottom: '2rem',
            }}>
              <button style={{
                fontFamily: '"Jost", sans-serif', fontSize: '0.75rem',
                letterSpacing: '0.22em', textTransform: 'uppercase',
                paddingBottom: '0.75rem', fontWeight: 500, color: '#1a1a1a',
                background: 'none', border: 'none',
                borderBottom: '2px solid #1a1a1a', cursor: 'pointer',
              }}>WEAR WITH</button>
              <button
                style={{
                  fontFamily: '"Jost", sans-serif', fontSize: '0.75rem',
                  letterSpacing: '0.22em', textTransform: 'uppercase',
                  paddingBottom: '0.75rem', color: '#888888',
                  background: 'none', border: 'none', cursor: 'pointer',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={e => e.currentTarget.style.color = '#1a1a1a'}
                onMouseLeave={e => e.currentTarget.style.color = '#888888'}
              >RECENTLY VIEWED</button>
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
      style={{
        height: '42px',
        fontFamily: '"Jost", sans-serif', fontSize: '0.75rem',
        letterSpacing: '0.08em',
        border: `1px solid ${selected ? '#1a1a1a' : hovered ? '#1a1a1a' : '#e5e5e5'}`,
        backgroundColor: selected ? '#1a1a1a' : '#fff',
        color: selected ? '#fff' : '#1a1a1a',
        cursor: 'pointer', transition: 'all 0.15s ease',
      }}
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
      style={{
        width: '100%', height: '52px',
        backgroundColor: hovered ? '#333' : '#000',
        color: '#fff',
        fontFamily: '"Jost", sans-serif', fontSize: '0.75rem',
        letterSpacing: '0.22em', textTransform: 'uppercase',
        border: 'none', cursor: 'pointer',
        transition: 'background-color 0.2s ease',
      }}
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
      style={{
        width: '100%', height: '52px',
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
        backgroundColor: wishlisted ? '#1a1a1a' : hovered ? '#f8f7f5' : '#fff',
        color: wishlisted ? '#fff' : '#1a1a1a',
        border: `1px solid ${wishlisted ? '#1a1a1a' : hovered ? '#1a1a1a' : '#e5e5e5'}`,
        fontFamily: '"Jost", sans-serif', fontSize: '0.75rem',
        letterSpacing: '0.22em', textTransform: 'uppercase',
        cursor: 'pointer', transition: 'all 0.2s ease',
      }}
    >
      <FiHeart size={16} fill={wishlisted ? 'currentColor' : 'none'} />
      {wishlisted ? 'IN WISHLIST' : 'ADD TO WISHLIST'}
    </button>
  );
};

export default ProductDetailPage;
