import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiHeart, FiShoppingBag } from 'react-icons/fi';
import { useCart } from '../../../context/CartContext';
import { useWishlist } from '../../../context/WishlistContext';

const ProductCard = ({ product }) => {
  const [hovered, setHovered] = useState(false);
  const { addItem } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  if (!product) return null;

  const wishlisted = isInWishlist(product.id);
  const images = product.images || [];
  const hasAlt = images.length > 1;
  const productPrice = product.price || 0;
  const originalPrice = product.originalPrice || null;

  const discount = originalPrice
    ? Math.round(((originalPrice - productPrice) / originalPrice) * 100)
    : null;

  const handleQuickAdd = e => {
    e.preventDefault();
    e.stopPropagation();
    const size = product.sizes?.length > 0 ? product.sizes[0] : 'OS';
    addItem(product, size);
  };

  const handleWishlist = e => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  return (
    <article style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      <Link
        to={`/products/${product.slug}`}
        style={{
          position: 'relative',
          display: 'block',
          aspectRatio: '3/4',
          backgroundColor: '#f8f7f5',
          overflow: 'hidden',
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <img
          src={images[0]}
          alt={product.name}
          className={`img-primary${hovered && hasAlt ? ' hide' : ''}`}
          loading="lazy"
        />
        {hasAlt && (
          <img
            src={images[1]}
            alt=""
            className={`img-alt${hovered ? ' show' : ''}`}
            loading="lazy"
          />
        )}

        {/* Sale badge */}
        {product.badge === 'Sale' && discount && (
          <div style={{
            position: 'absolute',
            top: '0.75rem',
            left: '0.75rem',
            width: '54px',
            height: '54px',
            borderRadius: '50%',
            background: '#000',
            color: '#fff',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1,
          }}>
            <span style={{ fontSize: '11px', fontWeight: 700, lineHeight: 1 }}>{discount}%</span>
            <span style={{ fontSize: '9px', letterSpacing: '0.1em', lineHeight: 1 }}>OFF</span>
          </div>
        )}

        {/* Wishlist */}
        <button
          onClick={handleWishlist}
          aria-label="Add to wishlist"
          style={{
            position: 'absolute',
            top: '0.75rem',
            right: '0.75rem',
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            background: wishlisted ? '#c41e3a' : '#fff',
            color: wishlisted ? '#fff' : '#1a1a1a',
            border: 'none',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 1px 4px rgba(0,0,0,0.1)',
            transition: 'transform 0.2s ease',
            zIndex: 1,
          }}
          onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.12)'}
          onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
        >
          <FiHeart size={16} fill={wishlisted ? 'currentColor' : 'none'} />
        </button>

        {/* Quick add */}
        <button
          onClick={handleQuickAdd}
          aria-label="Quick add to bag"
          style={{
            position: 'absolute',
            bottom: '0.75rem',
            left: '0.75rem',
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            background: '#fff',
            color: '#1a1a1a',
            border: 'none',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 1px 4px rgba(0,0,0,0.1)',
            transition: 'transform 0.2s ease',
            zIndex: 1,
          }}
          onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.12)'}
          onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
        >
          <FiShoppingBag size={16} />
        </button>
      </Link>

      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.375rem' }}>
        <Link
          to={`/products/${product.slug}`}
          style={{
            fontFamily: '"Cormorant Garamond", Georgia, serif',
            fontSize: '15px',
            fontWeight: 400,
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            textAlign: 'center',
            color: '#1a1a1a',
            transition: 'opacity 0.2s',
          }}
          onMouseEnter={e => e.currentTarget.style.opacity = '0.6'}
          onMouseLeave={e => e.currentTarget.style.opacity = '1'}
        >
          {product.name}
        </Link>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          {originalPrice ? (
            <>
              <span style={{ fontSize: '0.875rem', color: '#c41e3a', fontWeight: 500 }}>
                £{productPrice.toFixed(2)}
              </span>
              <s style={{ fontSize: '0.875rem', color: '#888888' }}>
                £{originalPrice.toFixed(2)}
              </s>
            </>
          ) : (
            <span style={{ fontSize: '0.875rem', color: '#1a1a1a' }}>
              £{productPrice.toFixed(2)}
            </span>
          )}
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
