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

  const headerStyle = {
    position: 'fixed',
    left: 0,
    right: 0,
    top: 'var(--announcement-h)',
    height: 'var(--navbar-h)',
    zIndex: 900,
    transition: 'background 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease',
    backgroundColor: isTransparent ? 'transparent' : '#fff',
    borderBottom: isTransparent ? 'none' : '1px solid #e5e5e5',
    boxShadow: scrolled && !isTransparent ? '0 1px 4px rgba(0,0,0,0.06)' : 'none',
  };

  const textColor = isTransparent ? '#fff' : '#1a1a1a';

  const baseFont = {
    fontFamily: '"Jost", sans-serif',
    color: textColor,
  };

  const iconBtnStyle = {
    ...baseFont,
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: '0.5rem',
    display: 'flex',
    alignItems: 'center',
    opacity: 1,
    transition: 'opacity 0.2s ease',
  };

  return (
    <>
      <header ref={navRef} style={headerStyle}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          maxWidth: '100%',
          margin: '0 auto',
          padding: '0 clamp(1rem, 4vw, 2rem)',
          height: '100%',
          color: textColor,
        }}>

          {/* LEFT */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flex: 1 }}>
            <Link to="/" onClick={() => setActiveMenu(null)} style={{
              fontFamily: '"Cormorant Garamond", Georgia, serif',
              fontSize: '1.6rem',
              fontWeight: 300,
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              color: textColor,
            }}>
              ARSHMÉ
            </Link>

            <div style={{ position: 'relative', display: 'none' }} className="lg-show">
              <button
                onClick={() => setRegionOpen(p => !p)}
                style={{
                  ...baseFont,
                  fontSize: '0.75rem',
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  opacity: 0.6,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.25rem',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'opacity 0.2s',
                }}
                onMouseEnter={e => e.currentTarget.style.opacity = '1'}
                onMouseLeave={e => e.currentTarget.style.opacity = '0.6'}
              >
                <span>{activeRegion}</span>
                <FiChevronDown size={13} strokeWidth={2} />
              </button>
              {regionOpen && (
                <div style={{
                  position: 'absolute',
                  top: '100%',
                  left: 0,
                  marginTop: '4px',
                  background: '#fff',
                  border: '1px solid #e5e5e5',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                  zIndex: 100,
                  minWidth: '120px',
                }}>
                  {regions.map(r => (
                    <button
                      key={r.code}
                      onClick={() => { setActiveRegion(r.code); setRegionOpen(false); }}
                      style={{
                        display: 'block',
                        width: '100%',
                        textAlign: 'left',
                        padding: '0.5rem 1rem',
                        fontFamily: '"Jost", sans-serif',
                        fontSize: '0.75rem',
                        letterSpacing: '0.15em',
                        textTransform: 'uppercase',
                        color: '#1a1a1a',
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        fontWeight: activeRegion === r.code ? 700 : 400,
                      }}
                    >
                      {r.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* CENTER — desktop nav */}
          <nav style={{ flex: 2, display: 'flex', justifyContent: 'center', height: '100%' }}
            className="desktop-nav"
          >
            <ul style={{
              display: 'flex',
              width: 'max-content',
              alignItems: 'center',
              gap: '2rem',
              height: '100%',
              listStyle: 'none',
              margin: 0,
              padding: 0,
            }}>
              {navLinks.map(link => (
                <li
                  key={link.label}
                  style={{ display: 'flex', alignItems: 'center' }}
                  onMouseEnter={() => link.megaMenu ? openMenu(link.label) : scheduleClose()}
                  onMouseLeave={scheduleClose}
                >
                  <Link
                    to={link.href}
                    onClick={() => setActiveMenu(null)}
                    className={`nav-link-underline${activeMenu === link.label ? ' active' : ''}`}
                    style={{
                      fontFamily: '"Jost", sans-serif',
                      fontSize: '0.75rem',
                      letterSpacing: '0.22em',
                      textTransform: 'uppercase',
                      color: link.highlight ? 'red' : textColor,
                      fontWeight: link.highlight ? 'bold' : 'normal',
                      transition: 'opacity 0.2s ease',
                    }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* RIGHT */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', flex: 1, justifyContent: 'flex-end' }}>
            <button onClick={openSearch} style={iconBtnStyle} aria-label="Search"
              onMouseEnter={e => e.currentTarget.style.opacity = '0.5'}
              onMouseLeave={e => e.currentTarget.style.opacity = '1'}
            >
              <FiSearch size={23} strokeWidth={1.5} />
            </button>

            <Link to="/account" style={{ ...iconBtnStyle, display: 'flex' }} aria-label="Account"
              className="desktop-only"
              onMouseEnter={e => e.currentTarget.style.opacity = '0.5'}
              onMouseLeave={e => e.currentTarget.style.opacity = '1'}
            >
              <FiUser size={23} strokeWidth={1.5} />
            </Link>

            <Link to="/wishlist" style={{ ...iconBtnStyle, display: 'flex' }} aria-label="Wishlist"
              className="desktop-only"
              onMouseEnter={e => e.currentTarget.style.opacity = '0.5'}
              onMouseLeave={e => e.currentTarget.style.opacity = '1'}
            >
              <span style={{ position: 'relative', display: 'inline-flex' }}>
                <FiHeart size={23} strokeWidth={1.5} />
                {wishlistCount > 0 && (
                  <span style={{
                    position: 'absolute', top: '-4px', right: '-4px',
                    width: '16px', height: '16px', borderRadius: '50%',
                    background: '#1a1a1a', color: '#fff',
                    fontSize: '10px', fontWeight: 700,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    lineHeight: 1,
                  }}>
                    {wishlistCount}
                  </span>
                )}
              </span>
            </Link>

            <button onClick={toggleCart} style={iconBtnStyle} aria-label="Cart"
              onMouseEnter={e => e.currentTarget.style.opacity = '0.5'}
              onMouseLeave={e => e.currentTarget.style.opacity = '1'}
            >
              <span style={{ position: 'relative', display: 'inline-flex' }}>
                <FiShoppingBag size={23} strokeWidth={1.5} />
                {itemCount > 0 && (
                  <span style={{
                    position: 'absolute', top: '-4px', right: '-4px',
                    width: '16px', height: '16px', borderRadius: '50%',
                    background: '#1a1a1a', color: '#fff',
                    fontSize: '10px', fontWeight: 700,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    lineHeight: 1,
                  }}>
                    {itemCount}
                  </span>
                )}
              </span>
            </button>

            {/* Hamburger - mobile only */}
            <button
              className="mobile-only"
              onClick={isMobileMenuOpen ? closeMobileMenu : openMobileMenu}
              style={iconBtnStyle}
              aria-label="Menu"
            >
              {isMobileMenuOpen ? <FiX size={20} strokeWidth={1.5} /> : <FiMenu size={20} strokeWidth={1.5} />}
            </button>
          </div>
        </div>

        {/* Mega menu — rendered at header level so it spans full viewport width */}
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
            style={{
              position: 'fixed',
              inset: 0,
              top: 'calc(var(--announcement-h) + var(--navbar-h))',
              zIndex: -1,
              backdropFilter: 'blur(4px)',
            }}
            onMouseEnter={scheduleClose}
          />
        )}
      </header>

      {isMobileMenuOpen && <MobileMenu onClose={closeMobileMenu} />}
    </>
  );
};

export default Navbar;
