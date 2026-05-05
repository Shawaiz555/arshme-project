import HeroSection from '../../components/home/HeroSection';
import BrandStatement from '../../components/home/BrandStatement';
import ProductSection from '../../components/home/ProductSection';
import PromotionBanner from '../../components/home/PromotionBanner';
import CategoryGrid from '../../components/home/CategoryGrid';
import TrustBar from '../../components/home/TrustBar';
import { getSaleProducts, getNewProducts, getBestSellers } from '../../data/products';
import { homepageSections } from '../../data/navigation';

const HomePage = () => (
  <>
    <HeroSection />
    <BrandStatement />

    <PromotionBanner
      title="Occasion Ready"
      subtitle="Dresses for upcoming weddings, evenings, and everything in between"
      image="/assets/images/ClothingHero2.jpg"
      ctaLink="/products"
      contentPosition="left"
    />

    <ProductSection
      title="Sale Most Wanted"
      products={getSaleProducts()}
      viewAllHref="/sale"
    />

    <PromotionBanner
      title="Spring Maxis"
      subtitle="Get ready for spring getaways with flowing silhouettes, breathable fabrics, and coverage you can rely on"
      image="/assets/images/ClothingHero1.jpg"
      ctaLink="/products"
      contentPosition="center"
    />

    <TrustBar />

    <PromotionBanner
      title="New Print Dresses"
      subtitle="Hand-sketched prints crafted in our signature premium fabrics"
      image="/assets/images/ClothingHero3.jpg"
      ctaLink="/products"
      contentPosition="right"
    />

    <ProductSection
      title="New Arrivals"
      products={getNewProducts()}
      viewAllHref="/new-arrivals"
    />
    <ProductSection
      title="Best Sellers"
      products={getBestSellers()}
      viewAllHref="/best-sellers"
    />
    <CategoryGrid title="Discover More" items={homepageSections.discoverMore} />
  </>
);

export default HomePage;
