import HeroSection from '../../components/home/HeroSection';
import BrandStatement from '../../components/home/BrandStatement';
import ProductSection from '../../components/home/ProductSection';
import PromotionBanner from '../../components/home/PromotionBanner';
import DualPromoBanner from '../../components/home/DualPromoBanner/DualPromoBanner';
import FAQSection from '../../components/home/FAQSection/FAQSection';
import CategoryGrid from '../../components/home/CategoryGrid';
import TrustBar from '../../components/home/TrustBar';
import { getSaleProducts, getNewProducts } from '../../data/products';
import { homepageSections } from '../../data/navigation';

const HomePage = () => (
  <>
    <HeroSection />
    <BrandStatement />

    <DualPromoBanner
      left={{
        image: '/assets/images/Hero2.jpg',
        bgPosition: 'center',
        tag: 'New Collection',
        title: 'Modest Luxury',
        subtitle: 'Elevated silhouettes for every occasion — crafted in premium fabrics.',
        ctaText: 'Shop Collection',
        ctaLink: '/products',
        label: 'Arshmé — Spring 2025',
      }}
      right={{
        image: '/assets/images/Hero1.jpg',
        bgPosition: 'top center',
        tag: 'Exclusive Offer',
        title: 'Up to 40% Off',
        subtitle: 'Our most-loved styles, now at an exceptional price. Limited time only.',
        ctaText: 'Shop The Sale',
        ctaLink: '/products',
        label: 'Sale — Ends Soon',
      }}
    />


    <ProductSection
      title="Sale Most Wanted"
      products={getSaleProducts()}
      viewAllHref="/products"
    />

    <PromotionBanner
      title="Spring Maxis"
      subtitle="Get ready for spring getaways with flowing silhouettes, breathable fabrics, and coverage you can rely on"
      image="/assets/images/Hero2.jpg"
      ctaLink="/products"
      contentPosition="center"
    />

    <TrustBar />

    <ProductSection
      title="New Arrivals"
      products={getNewProducts()}
      viewAllHref="/products"
    />

    <FAQSection />

    <CategoryGrid title="Discover More" items={homepageSections.discoverMore} />

  </>
);

export default HomePage;
