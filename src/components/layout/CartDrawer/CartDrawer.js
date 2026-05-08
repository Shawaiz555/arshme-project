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
      className="modal-overlay fixed inset-0 bg-black/45 z-[1000]"
      onClick={closeCart}
    >
      <div
        className="cart-drawer absolute top-0 right-0 h-full w-full max-w-[400px] bg-white flex flex-col shadow-[-4px_0_24px_rgba(0,0,0,0.12)]"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-border shrink-0">
          <h2 className="font-body text-xs font-medium tracking-widest uppercase text-text">
            Your Bag ({items.length})
          </h2>
          <button
            onClick={closeCart}
            aria-label="Close"
            className="bg-none border-none cursor-pointer p-1 text-text flex items-center"
          >
            <FiX size={18} strokeWidth={1.5} />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-4 p-6 text-text-muted">
            <FiShoppingBag size={40} strokeWidth={1} />
            <p className="font-body text-sm tracking-wide">Your bag is empty</p>
            <button
              onClick={closeCart}
              className="font-body text-xs tracking-widest uppercase bg-none border-none cursor-pointer text-text underline underline-offset-[3px]"
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <>
            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4 flex flex-col gap-5">
              {items.map(item => (
                <div key={`${item.id}-${item.selectedSize}`} className="grid grid-cols-[72px_1fr] gap-4">
                  <div className="bg-surface overflow-hidden" style={{ aspectRatio: '3/4' }}>
                    <img
                      src={item.images[0]}
                      alt={item.name}
                      className="w-full h-full object-cover block"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-body text-sm font-medium leading-snug text-text overflow-hidden text-ellipsis whitespace-nowrap">
                        {item.name}
                      </p>
                      <button
                        onClick={() => removeItem(item.id, item.selectedSize)}
                        className="bg-none border-none cursor-pointer text-text-muted p-0.5 shrink-0 flex items-center"
                      >
                        <FiTrash2 size={13} />
                      </button>
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="font-body text-xs text-text-muted tracking-wide">
                        Size: {item.selectedSize}
                      </p>
                      {item.isPreOrder && (
                        <span
                          className="font-body text-[8px] tracking-[0.18em] uppercase text-white px-1.5 py-0.5 leading-none"
                          style={{ background: '#7c6e5b' }}
                        >
                          Pre-Order{item.preOrderDate ? ` · ${item.preOrderDate}` : ''}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center justify-between mt-auto">
                      {/* Qty */}
                      <div className="flex items-center border border-border h-8">
                        <button
                          onClick={() => item.quantity > 1
                            ? updateQuantity(item.id, item.selectedSize, item.quantity - 1)
                            : removeItem(item.id, item.selectedSize)}
                          className="w-8 h-full flex items-center justify-center bg-none border-none cursor-pointer text-text"
                        >
                          <FiMinus size={11} />
                        </button>
                        <span className="px-3 font-body text-sm text-text">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.selectedSize, item.quantity + 1)}
                          className="w-8 h-full flex items-center justify-center bg-none border-none cursor-pointer text-text"
                        >
                          <FiPlus size={11} />
                        </button>
                      </div>
                      <span className="font-body text-sm font-medium text-text">
                        £{(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="px-6 py-5 border-t border-border flex flex-col gap-3 shrink-0">
              <div className="flex items-center justify-between">
                <span className="font-body text-sm font-medium text-text">Subtotal</span>
                <span className="font-body text-sm font-medium text-text">£{subtotal.toFixed(2)}</span>
              </div>
              <p className="font-body text-xs text-text-muted tracking-wide">
                Shipping calculated at checkout
              </p>
              {items.some(i => i.isPreOrder) && (
                <p className="font-body text-xs text-[#7c6e5b] tracking-wide leading-relaxed">
                  Pre-order items will be dispatched separately when stock arrives. You will not be charged until dispatch.
                </p>
              )}
              <Link
                to="/checkout"
                onClick={closeCart}
                className="block w-full text-center bg-black text-white font-body text-xs tracking-widest uppercase py-4 transition-colors duration-200 hover:bg-[#333]"
              >
                Checkout
              </Link>
              <button
                onClick={closeCart}
                className="font-body text-xs tracking-widest uppercase bg-none border-none cursor-pointer text-text text-center underline underline-offset-[3px] py-1"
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
