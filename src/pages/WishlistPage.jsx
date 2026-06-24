import { Link } from 'react-router-dom';
import './WishlistPage.css';

export default function WishlistPage({ wishlist, onAddToCart, onRemoveFromWishlist }) {
  return (
    <div className="wishlist-page">
      <div className="wishlist-header">
        <h1>Your Wishlist</h1>
        <p className="wishlist-count">{wishlist.length} items</p>
      </div>

      {wishlist.length === 0 ? (
        <div className="empty-wishlist">
          <div className="empty-icon">❤️</div>
          <h2>Your Wishlist is Empty</h2>
          <p>Add items to your wishlist to save them for later</p>
          <Link to="/" className="start-shopping-btn">
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="wishlist-grid">
          {wishlist.map(item => (
            <div key={item.id} className="wishlist-item">
              <Link to={`/product/${item.id}`} className="wishlist-image-link">
                <div className="wishlist-image">
                  <img src={item.image} alt={item.title} />
                </div>
              </Link>

              <div className="wishlist-item-info">
                <Link to={`/product/${item.id}`} className="wishlist-title">
                  <h3>{item.title}</h3>
                </Link>

                <div className="wishlist-rating">
                  <span className="stars">⭐</span>
                  <span className="rating">{item.rating}</span>
                </div>

                <div className="wishlist-price">
                  <span className="current-price">${item.price}</span>
                  <span className="original-price">${(item.price * 1.15).toFixed(2)}</span>
                </div>

                <div className="wishlist-category">
                  {item.category}
                </div>

                <div className="wishlist-actions">
                  <button 
                    className="add-to-cart-btn"
                    onClick={() => onAddToCart(item)}
                  >
                    🛒 Add to Cart
                  </button>
                  <button 
                    className="remove-btn"
                    onClick={() => onRemoveFromWishlist(item.id)}
                  >
                    ✕ Remove
                  </button>
                </div>

                <div className="wishlist-footer">
                  <span className="prime-badge">Prime Eligible</span>
                  <span className="shipping">FREE Delivery</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
