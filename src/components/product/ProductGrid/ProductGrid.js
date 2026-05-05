import ProductCard from '../ProductCard';

const ProductGrid = ({ products }) => (
  <div className="product-grid">
    {products.map(p => (
      <ProductCard key={p.id} product={p} />
    ))}
  </div>
);

export default ProductGrid;
