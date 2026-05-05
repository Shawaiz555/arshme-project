import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import {
  FiSearch, FiUser, FiHeart, FiShoppingBag,
  FiX, FiChevronDown, FiArrowRight,
} from 'react-icons/fi';
import { navLinks } from '../../../data/navigation';
import { useUI } from '../../../context/UIContext';
import { useCart } from '../../../context/CartContext';
import { useWishlist } from '../../../context/WishlistContext';

const MobileMenu = ({ onClose }) => {
  const [open, setOpen] = useState(null);
  const { openSearch, toggleCart } = useUI();
  const { itemCount } = useCart();
  const { wishlist } = useWishlist();
  const wishlistCount = wishlist.length;

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  const navItemBase = (highlight) => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    padding: '1rem 1.25rem',
    fontFamily: '"Jost", sans-serif',
    fontSize: '0.8125rem',
    letterSpacing: '0.22em',
    textTransform: 'uppercase',
    color: highlight ? '#c41e3a' : '#1a1a1a',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    textAlign: 'left',
  });

  const utilBtnBase = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '0.375rem',
    padding: '0.875rem 0',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    color: '#1a1a1a',
    width: '100%',
  };

  const menu = (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.52)', zIndex: 9998 }}
      />

      {/* Drawer */}
      <div
        className="mobile-drawer"
        style={{
          position: 'fixed', top: 0, left: 0,
          height: '100%', width: '82%', maxWidth: '300px',
          backgroundColor: '#fff', zIndex: 9999,
          display: 'flex', flexDirection: 'column',
          boxShadow: '4px 0 24px rgba(0,0,0,0.15)',
        }}
      >
        {/* Header */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '0 1.25rem', height: '60px',
          backgroundColor: '#111', flexShrink: 0,
        }}>
          <Link to="/" onClick={onClose} style={{
            fontFamily: '"Cormorant Garamond", Georgia, serif',
            fontSize: '1.6rem', fontWeight: 300, letterSpacing: '0.22em', color: '#fff',
          }}>
            ARSHMÉ
          </Link>
          <button onClick={onClose} aria-label="Close menu" style={{
            background: 'none', border: 'none', cursor: 'pointer',
            color: '#fff', display: 'flex', alignItems: 'center', padding: '0.25rem',
          }}>
            <FiX size={20} strokeWidth={1.5} />
          </button>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, overflowY: 'auto' }}>
          {navLinks.map(link => (
            <div key={link.label} style={{ borderBottom: '1px solid #f0f0f0' }}>
              {link.megaMenu ? (
                <>
                  <button
                    onClick={() => setOpen(open === link.label ? null : link.label)}
                    style={navItemBase(link.highlight)}
                  >
                    <span>{link.label}</span>
                    <FiChevronDown size={15} style={{
                      transition: 'transform 0.25s ease',
                      transform: open === link.label ? 'rotate(180deg)' : 'rotate(0deg)',
                      flexShrink: 0,
                    }} />
                  </button>
                  {open === link.label && (
                    <div style={{ backgroundColor: '#f8f7f5', paddingBottom: '0.5rem' }}>
                      {link.megaMenu.columns.map(col =>
                        col.links.map(l => (
                          <Link
                            key={l.label}
                            to={l.href}
                            onClick={onClose}
                            style={{
                              display: 'flex', alignItems: 'center', gap: '0.5rem',
                              padding: '0.625rem 1.5rem',
                              fontFamily: '"Jost", sans-serif', fontSize: '0.8125rem',
                              color: '#555555', letterSpacing: '0.08em',
                            }}
                            onMouseEnter={e => { e.currentTarget.style.color = '#1a1a1a'; e.currentTarget.style.paddingLeft = '2rem'; }}
                            onMouseLeave={e => { e.currentTarget.style.color = '#555555'; e.currentTarget.style.paddingLeft = '1.5rem'; }}
                          >
                            <FiArrowRight size={11} strokeWidth={1.5} style={{ flexShrink: 0 }} />
                            {l.label}
                          </Link>
                        ))
                      )}
                    </div>
                  )}
                </>
              ) : (
                <Link
                  to={link.href}
                  onClick={onClose}
                  style={{ ...navItemBase(link.highlight), display: 'flex' }}
                >
                  <span>{link.label}</span>
                </Link>
              )}
            </div>
          ))}
        </nav>

        {/* Bottom strip */}
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
          borderTop: '1px solid #e5e5e5', flexShrink: 0,
        }}>
          {/* Search */}
          <button
            onClick={() => { onClose(); openSearch(); }}
            style={utilBtnBase}
            onMouseEnter={e => e.currentTarget.style.background = '#f8f7f5'}
            onMouseLeave={e => e.currentTarget.style.background = 'none'}
          >
            <FiSearch size={18} strokeWidth={1.5} />
            <span style={{ fontFamily: '"Jost", sans-serif', fontSize: '0.625rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Search</span>
          </button>

          {/* Account */}
          <Link
            to="/account"
            onClick={onClose}
            style={utilBtnBase}
            onMouseEnter={e => e.currentTarget.style.background = '#f8f7f5'}
            onMouseLeave={e => e.currentTarget.style.background = 'none'}
          >
            <FiUser size={18} strokeWidth={1.5} />
            <span style={{ fontFamily: '"Jost", sans-serif', fontSize: '0.625rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Account</span>
          </Link>

          {/* Wishlist */}
          <Link
            to="/wishlist"
            onClick={onClose}
            style={utilBtnBase}
            onMouseEnter={e => e.currentTarget.style.background = '#f8f7f5'}
            onMouseLeave={e => e.currentTarget.style.background = 'none'}
          >
            <span style={{ position: 'relative', display: 'inline-flex' }}>
              <FiHeart size={18} strokeWidth={1.5} />
              {wishlistCount > 0 && (
                <span style={{
                  position: 'absolute', top: '-4px', right: '-4px',
                  width: '14px', height: '14px', borderRadius: '50%',
                  background: '#c41e3a', color: '#fff',
                  fontSize: '9px', fontWeight: 700,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  {wishlistCount}
                </span>
              )}
            </span>
            <span style={{ fontFamily: '"Jost", sans-serif', fontSize: '0.625rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Wishlist</span>
          </Link>

          {/* Bag */}
          <button
            onClick={() => { onClose(); toggleCart(); }}
            style={utilBtnBase}
            onMouseEnter={e => e.currentTarget.style.background = '#f8f7f5'}
            onMouseLeave={e => e.currentTarget.style.background = 'none'}
          >
            <span style={{ position: 'relative', display: 'inline-flex' }}>
              <FiShoppingBag size={18} strokeWidth={1.5} />
              {itemCount > 0 && (
                <span style={{
                  position: 'absolute', top: '-4px', right: '-4px',
                  width: '14px', height: '14px', borderRadius: '50%',
                  background: '#c41e3a', color: '#fff',
                  fontSize: '9px', fontWeight: 700,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  {itemCount}
                </span>
              )}
            </span>
            <span style={{ fontFamily: '"Jost", sans-serif', fontSize: '0.625rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Bag</span>
          </button>
        </div>
      </div>
    </>
  );

  return createPortal(menu, document.body);
};

export default MobileMenu;
