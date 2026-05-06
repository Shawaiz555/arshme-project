import { Link } from 'react-router-dom';
import ProductSlider from '../../product/ProductSlider/ProductSlider';

const ProductSection = ({ title, products, viewAllHref }) => (
  <section className="py-16 w-full">
    <div className="max-w-site mx-auto px-[clamp(1rem,4vw,2rem)]">
      <div className="flex flex-col items-center gap-2 mb-10">
        <h2 className="font-heading text-2xl font-normal tracking-widest uppercase text-center leading-tight text-text">
          {title}
        </h2>
        {viewAllHref && (
          <Link
            to={viewAllHref}
            className="font-body text-xs tracking-widest uppercase text-text-mid underline underline-offset-[2px]"
          >
            View all
          </Link>
        )}
      </div>
    </div>
    <div className="w-full pb-4">
      <ProductSlider products={products} />
    </div>
  </section>
);

export default ProductSection;
