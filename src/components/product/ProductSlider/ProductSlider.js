import { Swiper, SwiperSlide } from 'swiper/react';
import { Mousewheel } from 'swiper/modules';
import ProductCard from '../ProductCard';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const ProductSlider = ({ products }) => {
  return (
    <div className="relative w-full">
      <Swiper
        modules={[Mousewheel]}
        spaceBetween={16}
        slidesPerView={1.2}
        mousewheel={{ forceToAxis: true }}
        loop={products.length > 4}
        breakpoints={{
          480:  { slidesPerView: 2.2, spaceBetween: 16 },
          768:  { slidesPerView: 3.2, spaceBetween: 20 },
          1024: { slidesPerView: 3.2, spaceBetween: 24 },
          1440: { slidesPerView: 4.2, spaceBetween: 32 },
        }}
        className="pb-12"
      >
        {products.map((product) => (
          <SwiperSlide key={product.id}>
            <ProductCard product={product} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default ProductSlider;
