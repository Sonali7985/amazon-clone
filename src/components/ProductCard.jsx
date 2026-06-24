import { Link } from 'react-router-dom';
import './ProductCard.css';

export default function ProductCard({ product, onAddToCart, onAddToWishlist, isInWishlist }) {
  return (
    <div className="product-card">
      <Link to={`/product/${product.id}`} className="product-image-link">
        <div className="product-image">
          <img src={product.image} alt={product.title} />
          <div className="product-badge">Save 10%</div>
        </div>
      </Link>
      
      <div className="product-info">
        <Link to={`/product/${product.id}`} className="product-title-link">
          <h3 className="product-title">{product.title}</h3>
        </Link>
        
        <div className="product-rating">
          <span className="stars">⭐</span>
          <span className="rating-value">{product.rating}</span>
          <span className="rating-count">(245 reviews)</span>
        </div>
        
        <div className="product-price">
          <span className="price">${product.price}</span>
          <span className="original-price">${(product.price * 1.15).toFixed(2)}</span>
        </div>
        
        <div className="product-tag">{product.category}</div>
        
        <div className="product-actions">
          <button 
            className="add-to-cart-btn"
            onClick={() => onAddToCart(product)}
          >
            🛒 Add to Cart
          </button>
          <button 
            className={`wishlist-btn ${isInWishlist ? 'active' : ''}`}
            onClick={() => onAddToWishlist(product)}
            title={isInWishlist ? 'Remove from Wishlist' : 'Add to Wishlist'}
          >
            {isInWishlist ? '❤️' : '🤍'}
          </button>
        </div>
        
        <div className="product-footer">
          <span className="prime-badge">Prime Eligible</span>
          <span className="free-shipping">FREE Delivery</span>
        </div>
      </div>
    </div>
  );
}
