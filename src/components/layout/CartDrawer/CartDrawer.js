import { FiX, FiMinus, FiPlus, FiTrash2, FiShoppingBag } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { useCart } from '../../../context/CartContext';
import { useUI } from '../../../context/UIContext';

const CartDrawer = () => {
  const { items, removeItem, updateQuantity, subtotal } = useCart();
  const { isCartOpen, closeCart } = useUI();

  if (!isCartOpen) return null;

  return (
    <div
      className="modal-overlay"
      onClick={closeCart}
      style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.45)', zIndex: 1000 }}
    >
      <div
        className="cart-drawer"
        onClick={e => e.stopPropagation()}
        style={{
          position: 'absolute', top: 0, right: 0, height: '100%',
          width: '100%', maxWidth: '400px',
          backgroundColor: '#fff', display: 'flex', flexDirection: 'column',
          boxShadow: '-4px 0 24px rgba(0,0,0,0.12)',
        }}
      >
        {/* Header */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '1.25rem 1.5rem', borderBottom: '1px solid #e5e5e5', flexShrink: 0,
        }}>
          <h2 style={{
            fontFamily: '"Jost", sans-serif', fontSize: '0.75rem',
            fontWeight: 500, letterSpacing: '0.22em', textTransform: 'uppercase', color: '#1a1a1a',
          }}>
            Your Bag ({items.length})
          </h2>
          <button onClick={closeCart} aria-label="Close" style={{
            background: 'none', border: 'none', cursor: 'pointer',
            padding: '0.25rem', color: '#1a1a1a', display: 'flex', alignItems: 'center',
          }}>
            <FiX size={18} strokeWidth={1.5} />
          </button>
        </div>

        {items.length === 0 ? (
          <div style={{
            flex: 1, display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center', gap: '1rem',
            padding: '1.5rem', color: '#888888',
          }}>
            <FiShoppingBag size={40} strokeWidth={1} />
            <p style={{ fontFamily: '"Jost", sans-serif', fontSize: '0.875rem', letterSpacing: '0.08em' }}>
              Your bag is empty
            </p>
            <button onClick={closeCart} style={{
              fontFamily: '"Jost", sans-serif', fontSize: '0.75rem',
              letterSpacing: '0.22em', textTransform: 'uppercase',
              background: 'none', border: 'none', cursor: 'pointer',
              color: '#1a1a1a', textDecoration: 'underline', textUnderlineOffset: '3px',
            }}>
              Continue Shopping
            </button>
          </div>
        ) : (
          <>
            {/* Items */}
            <div style={{
              flex: 1, overflowY: 'auto', padding: '1rem 1.5rem',
              display: 'flex', flexDirection: 'column', gap: '1.25rem',
            }}>
              {items.map(item => (
                <div key={`${item.id}-${item.selectedSize}`} style={{
                  display: 'grid', gridTemplateColumns: '72px 1fr', gap: '1rem',
                }}>
                  <div style={{ aspectRatio: '3/4', backgroundColor: '#f8f7f5', overflow: 'hidden' }}>
                    <img src={item.images[0]} alt={item.name}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.375rem', minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '0.5rem' }}>
                      <p style={{
                        fontFamily: '"Jost", sans-serif', fontSize: '0.875rem',
                        fontWeight: 500, lineHeight: 1.3, color: '#1a1a1a',
                        overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                      }}>
                        {item.name}
                      </p>
                      <button onClick={() => removeItem(item.id, item.selectedSize)} style={{
                        background: 'none', border: 'none', cursor: 'pointer',
                        color: '#888888', padding: '0.125rem', flexShrink: 0,
                        display: 'flex', alignItems: 'center',
                      }}>
                        <FiTrash2 size={13} />
                      </button>
                    </div>
                    <p style={{ fontFamily: '"Jost", sans-serif', fontSize: '0.75rem', color: '#888888', letterSpacing: '0.08em' }}>
                      Size: {item.selectedSize}
                    </p>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 'auto' }}>
                      {/* Qty */}
                      <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #e5e5e5', height: '32px' }}>
                        <button
                          onClick={() => item.quantity > 1
                            ? updateQuantity(item.id, item.selectedSize, item.quantity - 1)
                            : removeItem(item.id, item.selectedSize)}
                          style={{
                            width: '32px', height: '100%', display: 'flex', alignItems: 'center',
                            justifyContent: 'center', background: 'none', border: 'none',
                            cursor: 'pointer', color: '#1a1a1a',
                          }}
                        >
                          <FiMinus size={11} />
                        </button>
                        <span style={{ padding: '0 0.75rem', fontFamily: '"Jost", sans-serif', fontSize: '0.875rem', color: '#1a1a1a' }}>
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.selectedSize, item.quantity + 1)}
                          style={{
                            width: '32px', height: '100%', display: 'flex', alignItems: 'center',
                            justifyContent: 'center', background: 'none', border: 'none',
                            cursor: 'pointer', color: '#1a1a1a',
                          }}
                        >
                          <FiPlus size={11} />
                        </button>
                      </div>
                      <span style={{ fontFamily: '"Jost", sans-serif', fontSize: '0.875rem', fontWeight: 500, color: '#1a1a1a' }}>
                        £{(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div style={{
              padding: '1.25rem 1.5rem', borderTop: '1px solid #e5e5e5',
              display: 'flex', flexDirection: 'column', gap: '0.75rem', flexShrink: 0,
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontFamily: '"Jost", sans-serif', fontSize: '0.875rem', fontWeight: 500, color: '#1a1a1a' }}>
                  Subtotal
                </span>
                <span style={{ fontFamily: '"Jost", sans-serif', fontSize: '0.875rem', fontWeight: 500, color: '#1a1a1a' }}>
                  £{subtotal.toFixed(2)}
                </span>
              </div>
              <p style={{ fontFamily: '"Jost", sans-serif', fontSize: '0.75rem', color: '#888888', letterSpacing: '0.08em' }}>
                Shipping calculated at checkout
              </p>
              <Link
                to="/checkout"
                onClick={closeCart}
                style={{
                  display: 'block', width: '100%', textAlign: 'center',
                  backgroundColor: '#000', color: '#fff',
                  fontFamily: '"Jost", sans-serif', fontSize: '0.75rem',
                  letterSpacing: '0.22em', textTransform: 'uppercase',
                  padding: '1rem', transition: 'background 0.2s ease',
                }}
                onMouseEnter={e => e.currentTarget.style.backgroundColor = '#333'}
                onMouseLeave={e => e.currentTarget.style.backgroundColor = '#000'}
              >
                Checkout
              </Link>
              <button
                onClick={closeCart}
                style={{
                  fontFamily: '"Jost", sans-serif', fontSize: '0.75rem',
                  letterSpacing: '0.22em', textTransform: 'uppercase',
                  background: 'none', border: 'none', cursor: 'pointer',
                  color: '#1a1a1a', textAlign: 'center',
                  textDecoration: 'underline', textUnderlineOffset: '3px', padding: '0.25rem 0',
                }}
              >
                Continue Shopping
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default CartDrawer;
