import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import { UIProvider } from './context/UIContext';
import Layout from './components/layout/Layout';
import HomePage from './pages/HomePage';
import ProductListingPage from './pages/ProductListingPage';
import ProductDetailPage from './pages/ProductDetailPage';
import WishlistPage from './pages/WishlistPage/WishlistPage';
import OurStoryPage from './pages/OurStoryPage';
import CheckoutPage from './pages/CheckoutPage';
import ScrollToTop from './components/ui/ScrollToTop';

const App = () => {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <CartProvider>
        <WishlistProvider>
          <UIProvider>
            <Layout>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/wishlist" element={<WishlistPage />} />
              <Route path="/about" element={<OurStoryPage />} />
              <Route path="/products/:slug" element={<ProductDetailPage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/products" element={<ProductListingPage />} />
              <Route path="/:category" element={<ProductListingPage />} />
              <Route path="/:category/:subcategory" element={<ProductListingPage />} />
            </Routes>
          </Layout>
        </UIProvider>
      </WishlistProvider>
    </CartProvider>
  </BrowserRouter>
  );
};

export default App;
