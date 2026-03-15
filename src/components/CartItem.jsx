import { useDispatch, useSelector } from 'react-redux';
import {
  removeItem,
  incrementQuantity,
  decrementQuantity,
  selectCartItems,
  selectCartTotalCost,
  selectCartTotalQuantity,
} from '../store/CartSlice';

function CartItem({ onNavigate }) {
  const dispatch = useDispatch();
  const cartItems = useSelector(selectCartItems);
  const totalCost = useSelector(selectCartTotalCost);
  const totalQty = useSelector(selectCartTotalQuantity);

  const handleCheckout = () => {
    alert('Coming Soon! Our checkout feature is under development. Thank you for shopping with Paradise Nursery! 🌿');
  };

  return (
    <div className="cart-page">
      {/* Navbar */}
      <nav className="navbar">
        <span className="navbar-brand" onClick={() => onNavigate('home')}>
          Paradise <em>Nursery</em>
        </span>
        <ul className="navbar-links">
          <li><button onClick={() => onNavigate('home')}>Home</button></li>
          <li><button onClick={() => onNavigate('products')}>Plants</button></li>
          <li>
            <button className="cart-btn" onClick={() => onNavigate('cart')}>
              🛒 Cart
              {totalQty > 0 && <span className="cart-badge">{totalQty}</span>}
            </button>
          </li>
        </ul>
      </nav>

      <div className="cart-page-content">
        <h2>🛒 Your Shopping Cart</h2>

        {cartItems.length === 0 ? (
          <div className="cart-empty">
            <p>Your cart is empty. Start adding some plants! 🌱</p>
            <button className="continue-shopping-btn" onClick={() => onNavigate('products')}>
              Browse Plants
            </button>
          </div>
        ) : (
          <>
            <div className="cart-items-list">
              {cartItems.map((item) => (
                <div key={item.id} className="cart-item-row">
                  <img src={item.image} alt={item.name} />
                  <div className="cart-item-info">
                    <h3>{item.name}</h3>
                    <span className="cart-item-unit-price">Unit price: ${item.price.toFixed(2)}</span>
                  </div>
                  <div className="cart-item-controls">
                    <button className="qty-btn" onClick={() => dispatch(decrementQuantity(item.id))}>−</button>
                    <span className="qty-value">{item.quantity}</span>
                    <button className="qty-btn" onClick={() => dispatch(incrementQuantity(item.id))}>+</button>
                  </div>
                  <div className="cart-item-subtotal">
                    ${(item.price * item.quantity).toFixed(2)}
                  </div>
                  <button className="delete-btn" onClick={() => dispatch(removeItem(item.id))} title="Remove item">
                    🗑
                  </button>
                </div>
              ))}
            </div>

            {/* Cart Summary */}
            <div className="cart-summary">
              <div className="cart-summary-row">
                <span>Items ({totalQty})</span>
                <span>${totalCost.toFixed(2)}</span>
              </div>
              <div className="cart-summary-row">
                <span>Shipping</span>
                <span style={{ color: 'green' }}>Free</span>
              </div>
              <div className="cart-summary-row total">
                <span>Total</span>
                <span>${totalCost.toFixed(2)}</span>
              </div>
            </div>

            <div className="cart-actions">
              <button className="continue-shopping-btn" onClick={() => onNavigate('products')}>
                ← Continue Shopping
              </button>
              <button className="checkout-btn" onClick={handleCheckout}>
                Checkout →
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default CartItem;
