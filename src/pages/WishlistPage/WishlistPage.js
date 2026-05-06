import { useWishlist } from '../../context/WishlistContext';
import ProductGrid from '../../components/product/ProductGrid';
import { Link } from 'react-router-dom';
import { FiHeart } from 'react-icons/fi';

const WishlistPage = () => {
  const { wishlist } = useWishlist();

  return (
    <div
      className="min-h-[80vh] pb-20 px-[clamp(1rem,4vw,2rem)]"
      style={{ paddingTop: 'calc(var(--announcement-h) + var(--navbar-h) + 2rem)' }}
    >
      <div className="max-w-site mx-auto">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 pt-6 pb-6 font-body text-xs tracking-wider uppercase text-text-muted">
          <Link
            to="/"
            className="text-text-muted transition-colors duration-200 ease hover:text-text"
          >
            Home
          </Link>
          <span>/</span>
          <span className="text-text">Wishlist</span>
        </nav>

        {/* Header */}
        <header className="text-center mb-12">
          <h1
            className="font-heading font-light tracking-widest uppercase text-text mb-2"
            style={{ fontSize: 'clamp(2rem, 4vw, 2.75rem)' }}
          >
            Your Wishlist
          </h1>
          <p className="font-body text-xs tracking-widest uppercase text-text-muted">
            {wishlist.length} {wishlist.length === 1 ? 'item' : 'items'}
          </p>
        </header>

        {wishlist.length > 0 ? (
          <ProductGrid products={wishlist} />
        ) : (
          <div className="flex flex-col items-center gap-6 pt-16 pb-16 text-center">
            <FiHeart size={48} strokeWidth={1} className="text-[#cccccc]" />
            <p className="font-body text-sm tracking-wide text-text-muted">
              Your wishlist is currently empty.
            </p>
            <Link
              to="/abayas"
              className="inline-block bg-black text-white font-body text-xs tracking-widest uppercase px-10 py-4 transition-colors duration-200 hover:bg-[#333]"
            >
              Explore our collections
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default WishlistPage;
