import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiSearch, FiShoppingBag, FiUser, FiHeart, FiMenu, FiX, FiChevronDown } from 'react-icons/fi';
import { navLinks, regions } from '../../../data/navigation';
import { useCart } from '../../../context/CartContext';
import { useWishlist } from '../../../context/WishlistContext';
import { useUI } from '../../../context/UIContext';
import MegaMenu from './MegaMenu';
import MobileMenu from './MobileMenu';

const Navbar = () => {
  const [activeMenu, setActiveMenu] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [regionOpen, setRegionOpen] = useState(false);
  const navRef = useRef(null);
  const closeTimer = useRef(null);

  const openMenu = (label) => {
    clearTimeout(closeTimer.current);
    setActiveMenu(label);
  };

  const scheduleClose = () => {
    closeTimer.current = setTimeout(() => setActiveMenu(null), 100);
  };

  const cancelClose = () => {
    clearTimeout(closeTimer.current);
  };

  const { pathname } = useLocation();
  const isHeroPage = pathname === '/';

  const { itemCount } = useCart();
  const { wishlist } = useWishlist();
  const {
    openSearch, toggleCart,
    isMobileMenuOpen, openMobileMenu, closeMobileMenu,
    activeRegion, setActiveRegion,
  } = useUI();

  const wishlistCount = wishlist.length;

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 2);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => {
    const fn = e => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setActiveMenu(null);
        setRegionOpen(false);
      }
    };
    document.addEventListener('mousedown', fn);
    return () => document.removeEventListener('mousedown', fn);
  }, []);

  const isTransparent = isHeroPage && !scrolled;

  return (
    <>
      <header
        ref={navRef}
        className={[
          'fixed left-0 right-0 z-[900] transition-[background,border-color,box-shadow] duration-[250ms] ease',
          'top-[var(--announcement-h)] h-[var(--navbar-h)]',
          isTransparent ? 'bg-transparent border-b-transparent' : 'bg-white border-b border-border',
          scrolled && !isTransparent ? 'shadow-sm' : '',
        ].join(' ')}
      >
        <div
          className={[
            'flex items-center justify-between w-full h-full px-[clamp(1rem,4vw,2rem)]',
            isTransparent ? 'text-white' : 'text-text',
          ].join(' ')}
        >
          {/* LEFT */}
          <div className="flex items-center gap-4 flex-1">
            <Link
              to="/"
              onClick={() => setActiveMenu(null)}
              className={`font-heading text-[1.6rem] font-light tracking-widest uppercase ${isTransparent ? 'text-white' : 'text-text'}`}
            >
              ARSHMÉ
            </Link>

            <div className="relative hidden lg-show">
              <button
                onClick={() => setRegionOpen(p => !p)}
                className={`font-body text-xs tracking-wider uppercase flex items-center gap-1 bg-none border-none cursor-pointer transition-opacity duration-200 opacity-60 hover:opacity-100 ${isTransparent ? 'text-white' : 'text-text'}`}
              >
                <span>{activeRegion}</span>
                <FiChevronDown size={13} strokeWidth={2} />
              </button>
              {regionOpen && (
                <div className="absolute top-full left-0 mt-1 bg-white border border-border shadow-md z-[100] min-w-[120px]">
                  {regions.map(r => (
                    <button
                      key={r.code}
                      onClick={() => { setActiveRegion(r.code); setRegionOpen(false); }}
                      className={`block w-full text-left px-4 py-2 font-body text-xs tracking-wider uppercase text-text bg-none border-none cursor-pointer hover:bg-surface ${activeRegion === r.code ? 'font-bold' : 'font-normal'}`}
                    >
                      {r.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* CENTER — desktop nav */}
          <nav className="flex-[2] flex justify-center h-full desktop-nav">
            <ul className="flex w-max items-center gap-8 h-full list-none m-0 p-0">
              {navLinks.map(link => (
                <li
                  key={link.label}
                  className="flex items-center"
                  onMouseEnter={() => link.megaMenu ? openMenu(link.label) : scheduleClose()}
                  onMouseLeave={scheduleClose}
                >
                  <Link
                    to={link.href}
                    onClick={() => setActiveMenu(null)}
                    className={`nav-link-underline${activeMenu === link.label ? ' active' : ''} font-body text-xs tracking-widest uppercase transition-opacity duration-200 ${link.highlight ? 'text-red-600 font-bold' : isTransparent ? 'text-white' : 'text-text'}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* RIGHT */}
          <div className="flex items-center gap-1 flex-1 justify-end">
            <button
              onClick={openSearch}
              className={`bg-none border-none cursor-pointer p-2 flex items-center opacity-100 transition-opacity duration-200 hover:opacity-50 ${isTransparent ? 'text-white' : 'text-text'}`}
              aria-label="Search"
            >
              <FiSearch size={23} strokeWidth={1.5} />
            </button>

            <Link
              to="/"
              className={`desktop-only bg-none border-none cursor-pointer p-2 flex items-center opacity-100 transition-opacity duration-200 hover:opacity-50 ${isTransparent ? 'text-white' : 'text-text'}`}
              aria-label="Account"
            >
              <FiUser size={23} strokeWidth={1.5} />
            </Link>

            <Link
              to="/wishlist"
              className={`desktop-only bg-none border-none cursor-pointer p-2 flex items-center opacity-100 transition-opacity duration-200 hover:opacity-50 ${isTransparent ? 'text-white' : 'text-text'}`}
              aria-label="Wishlist"
            >
              <span className="relative inline-flex">
                <FiHeart size={23} strokeWidth={1.5} />
                {wishlistCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-text text-white text-[10px] font-bold flex items-center justify-center leading-none">
                    {wishlistCount}
                  </span>
                )}
              </span>
            </Link>

            <button
              onClick={toggleCart}
              className={`bg-none border-none cursor-pointer p-2 flex items-center opacity-100 transition-opacity duration-200 hover:opacity-50 ${isTransparent ? 'text-white' : 'text-text'}`}
              aria-label="Cart"
            >
              <span className="relative inline-flex">
                <FiShoppingBag size={23} strokeWidth={1.5} />
                {itemCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-text text-white text-[10px] font-bold flex items-center justify-center leading-none">
                    {itemCount}
                  </span>
                )}
              </span>
            </button>

            {/* Hamburger - mobile only */}
            <button
              className={`mobile-only bg-none border-none cursor-pointer p-2 flex items-center ${isTransparent ? 'text-white' : 'text-text'}`}
              onClick={isMobileMenuOpen ? closeMobileMenu : openMobileMenu}
              aria-label="Menu"
            >
              {isMobileMenuOpen ? <FiX size={20} strokeWidth={1.5} /> : <FiMenu size={20} strokeWidth={1.5} />}
            </button>
          </div>
        </div>

        {/* Mega menu */}
        {activeMenu && (() => {
          const link = navLinks.find(l => l.label === activeMenu);
          return link?.megaMenu ? (
            <div
              onMouseEnter={cancelClose}
              onMouseLeave={scheduleClose}
            >
              <MegaMenu
                columns={link.megaMenu.columns}
                featured={link.megaMenu.featured}
                onClose={() => setActiveMenu(null)}
              />
            </div>
          ) : null;
        })()}

        {activeMenu && (
          <div
            className="fixed inset-0 z-[-1] backdrop-blur-sm"
            style={{ top: 'calc(var(--announcement-h) + var(--navbar-h))' }}
            onMouseEnter={scheduleClose}
          />
        )}
      </header>

      {isMobileMenuOpen && <MobileMenu onClose={closeMobileMenu} />}
    </>
  );
};

export default Navbar;
