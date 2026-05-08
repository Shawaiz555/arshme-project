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

  const isOutOfStock = product.inStock === false && !product.isPreOrder;
  const isPreOrder   = product.isPreOrder === true;

  const handleQuickAdd = e => {
    e.preventDefault();
    e.stopPropagation();
    if (isOutOfStock) return;
    const size = product.sizes?.length > 0 ? product.sizes[0] : 'OS';
    addItem(product, size);
  };

  const handleWishlist = e => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  return (
    <article className="flex flex-col gap-3">
      <Link
        to={`/products/${product.slug}`}
        className="relative block bg-surface overflow-hidden"
        style={{ aspectRatio: '3/4' }}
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

        {/* Out of stock overlay */}
        {isOutOfStock && (
          <div className="absolute inset-0 bg-white/50 z-[2] pointer-events-none" />
        )}

        {/* Badge priority: Out of Stock > Pre-Order > Sale > New In */}
        {isOutOfStock ? (
          <div className="absolute top-3 left-3 h-[26px] px-3 bg-[#888888] text-white flex items-center justify-center z-[3]">
            <span className="font-body text-[9px] tracking-[0.18em] uppercase leading-none">Out of Stock</span>
          </div>
        ) : isPreOrder ? (
          <div className="absolute top-3 left-3 h-[26px] px-3 bg-[#7c6e5b] text-white flex items-center justify-center z-[1]">
            <span className="font-body text-[9px] tracking-[0.18em] uppercase leading-none">Pre-Order</span>
          </div>
        ) : product.badge === 'Sale' && discount ? (
          <div className="absolute top-3 left-3 w-[72px] h-[30px] rounded-lg bg-black text-white flex flex-row gap-2 items-center justify-center z-[1]">
            <span className="text-[11px] font-bold leading-none">{discount}%</span>
            <span className="text-[9px] tracking-[0.1em] leading-none">OFF</span>
          </div>
        ) : product.badge === 'New In' ? (
          <div className="absolute top-3 left-3 h-[26px] px-3 bg-black text-white flex items-center justify-center z-[1]">
            <span className="font-body text-[9px] tracking-[0.18em] uppercase leading-none">New In</span>
          </div>
        ) : null}

        {/* Wishlist */}
        <button
          onClick={handleWishlist}
          aria-label="Add to wishlist"
          className={`absolute top-3 right-3 w-9 h-9 rounded-full border-none cursor-pointer flex items-center justify-center shadow-[0_1px_4px_rgba(0,0,0,0.1)] transition-transform duration-200 z-[3] hover:scale-110 ${wishlisted ? 'bg-sale text-white' : 'bg-white text-text'}`}
        >
          <FiHeart size={16} fill={wishlisted ? 'currentColor' : 'none'} />
        </button>

        {/* Quick add — pre-order shows bag icon, out-of-stock hidden */}
        {!isOutOfStock && (
          <button
            onClick={handleQuickAdd}
            aria-label={isPreOrder ? 'Quick pre-order' : 'Quick add to bag'}
            className="absolute bottom-3 left-3 w-9 h-9 rounded-full bg-white text-text border-none cursor-pointer flex items-center justify-center shadow-[0_1px_4px_rgba(0,0,0,0.1)] transition-transform duration-200 z-[1] hover:scale-110"
          >
            <FiShoppingBag size={16} />
          </button>
        )}
      </Link>

      <div className="flex flex-col items-center gap-1.5">
        <Link
          to={`/products/${product.slug}`}
          className="font-heading text-[15px] font-normal tracking-[0.15em] uppercase text-center text-text transition-opacity duration-200 hover:opacity-60"
        >
          {product.name}
        </Link>
        <div className="flex items-center gap-3">
          {originalPrice ? (
            <>
              <span className="text-sm text-sale font-medium">
                £{productPrice.toFixed(2)}
              </span>
              <s className="text-sm text-text-muted">
                £{originalPrice.toFixed(2)}
              </s>
            </>
          ) : (
            <span className="text-sm text-text">
              £{productPrice.toFixed(2)}
            </span>
          )}
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
