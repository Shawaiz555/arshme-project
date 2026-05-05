import AnnouncementBar from '../AnnouncementBar';
import Navbar from '../Navbar';
import Footer from '../Footer';
import CartDrawer from '../CartDrawer';
import SearchModal from '../../ui/SearchModal';

const Layout = ({ children }) => (
  <div style={{ minHeight: '100vh' }}>
    <AnnouncementBar />
    <Navbar />
    <main>{children}</main>
    <Footer />
    <CartDrawer />
    <SearchModal />
  </div>
);

export default Layout;
