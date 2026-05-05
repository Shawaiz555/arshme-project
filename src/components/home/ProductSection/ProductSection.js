import { Link } from 'react-router-dom';
import ProductSlider from '../../product/ProductSlider/ProductSlider';

const ProductSection = ({ title, products, viewAllHref }) => (
  <section style={{ padding: '4rem 0', width: '100%' }}>
    <div style={{
      maxWidth: '1440px',
      margin: '0 auto',
      padding: '0 clamp(1rem, 4vw, 2rem)',
    }}>
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '0.5rem',
        marginBottom: '2.5rem',
      }}>
        <h2 style={{
          fontFamily: '"Cormorant Garamond", Georgia, serif',
          fontSize: '2rem',
          fontWeight: 400,
          letterSpacing: '0.22em',
          textTransform: 'uppercase',
          textAlign: 'center',
          lineHeight: 1.1,
          color: '#1a1a1a',
        }}>
          {title}
        </h2>
        {viewAllHref && (
          <Link
            to={viewAllHref}
            style={{
              fontFamily: '"Jost", sans-serif',
              fontSize: '0.75rem',
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              color: '#555555',
              textDecoration: 'underline',
              textUnderlineOffset: '2px',
            }}
          >
            View all
          </Link>
        )}
      </div>
    </div>
    <div style={{ width: '100%', paddingBottom: '1rem' }}>
      <ProductSlider products={products} />
    </div>
  </section>
);

export default ProductSection;
