import { Link } from 'react-router-dom';
import './CartPage.css';

export default function CartPage({ cartItems, onRemoveFromCart, onUpdateQuantity }) {
  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = subtotal * 0.1;
  const total = subtotal + tax;

  return (
    <div className="cart-page">
      <div className="cart-page-content">
        <h1>Shopping Cart</h1>

        {cartItems.length === 0 ? (
          <div className="empty-cart-message">
            <h2>Your Amazon.clone Cart is empty</h2>
            <p>Start shopping to add items to your cart.</p>
            <Link to="/" className="continue-shopping-link">
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="cart-layout">
            <div className="cart-items-section">
              <div className="cart-items-header">
                <span>Price</span>
              </div>

              {cartItems.map(item => (
                <div key={item.id} className="cart-page-item">
                  <img src={item.image} alt={item.title} />
                  
                  <div className="item-details">
                    <Link to={`/product/${item.id}`} className="item-title">
                      {item.title}
                    </Link>
                    <p className="item-description">{item.description}</p>
                    
                    <div className="item-meta">
                      <span className="in-stock">✓ In Stock</span>
                      <span className="free-delivery">FREE Delivery</span>
                      <span className="prime">Prime</span>
                    </div>

                    <div className="quantity-section">
                      <label>Qty:</label>
                      <select 
                        value={item.quantity}
                        onChange={(e) => onUpdateQuantity(item.id, parseInt(e.target.value))}
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
                          <option key={num} value={num}>{num}</option>
                        ))}
                      </select>
                      
                      <button 
                        className="delete-btn"
                        onClick={() => onRemoveFromCart(item.id)}
                      >
                        Delete
                      </button>
                      <button className="save-for-later-btn">Save for Later</button>
                    </div>
                  </div>

                  <div className="item-price">
                    ${(item.price * item.quantity).toFixed(2)}
                  </div>
                </div>
              ))}

              <div className="subtotal-row">
                <strong>Subtotal ({cartItems.length} items):</strong>
                <strong>${subtotal.toFixed(2)}</strong>
              </div>
            </div>

            <div className="checkout-box">
              <div className="checkout-summary">
                <div className="summary-item">
                  <span>Subtotal:</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="summary-item">
                  <span>Tax (est.):</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="summary-item">
                  <span>Shipping:</span>
                  <span className="free">FREE</span>
                </div>
                <div className="summary-item total">
                  <span>Order Total:</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>

              <button className="proceed-checkout-btn">
                Proceed to Checkout
              </button>

              <Link to="/" className="back-shopping">
                Continue Shopping
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
