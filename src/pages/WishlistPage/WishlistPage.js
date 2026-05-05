import { useWishlist } from '../../context/WishlistContext';
import ProductGrid from '../../components/product/ProductGrid';
import { Link } from 'react-router-dom';
import { FiHeart } from 'react-icons/fi';

const WishlistPage = () => {
  const { wishlist } = useWishlist();

  return (
    <div style={{
      minHeight: '80vh',
      paddingTop: 'calc(var(--announcement-h) + var(--navbar-h) + 2rem)',
      paddingBottom: '5rem',
      paddingLeft: 'clamp(1rem, 4vw, 2rem)',
      paddingRight: 'clamp(1rem, 4vw, 2rem)',
    }}>
      <div style={{ maxWidth: '1440px', margin: '0 auto' }}>

        {/* Breadcrumb */}
        <nav style={{
          display: 'flex', alignItems: 'center', gap: '0.5rem',
          paddingTop: '1.5rem', paddingBottom: '1.5rem',
          fontFamily: '"Jost", sans-serif', fontSize: '0.75rem',
          letterSpacing: '0.15em', textTransform: 'uppercase',
          color: '#888888',
        }}>
          <Link
            to="/"
            style={{ color: '#888888', transition: 'color 0.2s ease' }}
            onMouseEnter={e => e.currentTarget.style.color = '#1a1a1a'}
            onMouseLeave={e => e.currentTarget.style.color = '#888888'}
          >
            Home
          </Link>
          <span>/</span>
          <span style={{ color: '#1a1a1a' }}>Wishlist</span>
        </nav>

        {/* Header */}
        <header style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h1 style={{
            fontFamily: '"Cormorant Garamond", Georgia, serif',
            fontSize: 'clamp(2rem, 4vw, 2.75rem)',
            fontWeight: 300,
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            color: '#1a1a1a',
            marginBottom: '0.5rem',
          }}>
            Your Wishlist
          </h1>
          <p style={{
            fontFamily: '"Jost", sans-serif',
            fontSize: '0.75rem',
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            color: '#888888',
          }}>
            {wishlist.length} {wishlist.length === 1 ? 'item' : 'items'}
          </p>
        </header>

        {wishlist.length > 0 ? (
          <ProductGrid products={wishlist} />
        ) : (
          <div style={{
            display: 'flex', flexDirection: 'column',
            alignItems: 'center', gap: '1.5rem',
            paddingTop: '4rem', paddingBottom: '4rem',
            textAlign: 'center',
          }}>
            <FiHeart size={48} strokeWidth={1} style={{ color: '#cccccc' }} />
            <p style={{
              fontFamily: '"Jost", sans-serif',
              fontSize: '0.875rem',
              letterSpacing: '0.08em',
              color: '#888888',
            }}>
              Your wishlist is currently empty.
            </p>
            <Link
              to="/abayas"
              style={{
                display: 'inline-block',
                backgroundColor: '#000',
                color: '#fff',
                fontFamily: '"Jost", sans-serif',
                fontSize: '0.75rem',
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
                padding: '1rem 2.5rem',
                transition: 'background-color 0.2s ease',
              }}
              onMouseEnter={e => e.currentTarget.style.backgroundColor = '#333'}
              onMouseLeave={e => e.currentTarget.style.backgroundColor = '#000'}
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
