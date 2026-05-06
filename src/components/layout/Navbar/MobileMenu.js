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

  const menu = (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/52 z-[9998]"
      />

      {/* Drawer */}
      <div className="mobile-drawer fixed top-0 left-0 h-full w-[82%] max-w-[300px] bg-white z-[9999] flex flex-col shadow-[4px_0_24px_rgba(0,0,0,0.15)]">

        {/* Header */}
        <div className="flex items-center justify-between px-5 h-[60px] bg-[#111] shrink-0">
          <Link
            to="/"
            onClick={onClose}
            className="font-heading text-[1.6rem] font-light tracking-widest text-white"
          >
            ARSHMÉ
          </Link>
          <button
            onClick={onClose}
            aria-label="Close menu"
            className="bg-none border-none cursor-pointer text-white flex items-center p-1"
          >
            <FiX size={20} strokeWidth={1.5} />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto">
          {navLinks.map(link => (
            <div key={link.label} className="border-b border-[#f0f0f0]">
              {link.megaMenu ? (
                <>
                  <button
                    onClick={() => setOpen(open === link.label ? null : link.label)}
                    className={`flex items-center justify-between w-full px-5 py-4 font-body text-[0.8125rem] tracking-widest uppercase bg-none border-none cursor-pointer text-left ${link.highlight ? 'text-sale' : 'text-text'}`}
                  >
                    <span>{link.label}</span>
                    <FiChevronDown
                      size={15}
                      className="shrink-0 transition-transform duration-[250ms] ease"
                      style={{ transform: open === link.label ? 'rotate(180deg)' : 'rotate(0deg)' }}
                    />
                  </button>
                  {open === link.label && (
                    <div className="bg-surface pb-2">
                      {link.megaMenu.columns.map(col =>
                        col.links.map(l => (
                          <Link
                            key={l.label}
                            to={l.href}
                            onClick={onClose}
                            className="flex items-center gap-2 px-6 py-2.5 font-body text-[0.8125rem] text-text-mid tracking-wide transition-[color,padding] duration-200 hover:text-text hover:pl-8"
                          >
                            <FiArrowRight size={11} strokeWidth={1.5} className="shrink-0" />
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
                  className={`flex items-center justify-between w-full px-5 py-4 font-body text-[0.8125rem] tracking-widest uppercase ${link.highlight ? 'text-sale' : 'text-text'}`}
                >
                  <span>{link.label}</span>
                </Link>
              )}
            </div>
          ))}
        </nav>

        {/* Bottom strip */}
        <div className="grid grid-cols-4 border-t border-border shrink-0">
          {/* Search */}
          <button
            onClick={() => { onClose(); openSearch(); }}
            className="flex flex-col items-center gap-1.5 py-3.5 bg-none border-none cursor-pointer text-text w-full hover:bg-surface transition-colors"
          >
            <FiSearch size={18} strokeWidth={1.5} />
            <span className="font-body text-[0.625rem] tracking-[0.1em] uppercase">Search</span>
          </button>

          {/* Account */}
          <Link
            to="/account"
            onClick={onClose}
            className="flex flex-col items-center gap-1.5 py-3.5 text-text w-full hover:bg-surface transition-colors"
          >
            <FiUser size={18} strokeWidth={1.5} />
            <span className="font-body text-[0.625rem] tracking-[0.1em] uppercase">Account</span>
          </Link>

          {/* Wishlist */}
          <Link
            to="/wishlist"
            onClick={onClose}
            className="flex flex-col items-center gap-1.5 py-3.5 text-text w-full hover:bg-surface transition-colors"
          >
            <span className="relative inline-flex">
              <FiHeart size={18} strokeWidth={1.5} />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-sale text-white text-[9px] font-bold flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </span>
            <span className="font-body text-[0.625rem] tracking-[0.1em] uppercase">Wishlist</span>
          </Link>

          {/* Bag */}
          <button
            onClick={() => { onClose(); toggleCart(); }}
            className="flex flex-col items-center gap-1.5 py-3.5 bg-none border-none cursor-pointer text-text w-full hover:bg-surface transition-colors"
          >
            <span className="relative inline-flex">
              <FiShoppingBag size={18} strokeWidth={1.5} />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-sale text-white text-[9px] font-bold flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </span>
            <span className="font-body text-[0.625rem] tracking-[0.1em] uppercase">Bag</span>
          </button>
        </div>
      </div>
    </>
  );

  return createPortal(menu, document.body);
};

export default MobileMenu;
