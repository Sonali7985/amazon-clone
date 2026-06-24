import { useParams, Link } from 'react-router-dom';
import { products } from '../data/products';
import './ProductDetails.css';

export default function ProductDetails({ onAddToCart, onAddToWishlist, isInWishlist }) {
  const { id } = useParams();
  const product = products.find(p => p.id === parseInt(id));

  if (!product) {
    return (
      <div className="product-details-page">
        <div className="product-not-found">
          <h2>Product Not Found</h2>
          <Link to="/">Back to Products</Link>
        </div>
      </div>
    );
  }

  const wishlistStatus = isInWishlist(product.id);

  return (
    <div className="product-details-page">
      <div className="breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <span>{product.category}</span>
        <span>/</span>
        <span>{product.title}</span>
      </div>

      <div className="product-details-container">
        <div className="product-images">
          <div className="main-image">
            <img src={product.image} alt={product.title} />
            <div className="badge">Save 10%</div>
          </div>
          <div className="thumbnail-images">
            <img src={product.image} alt="Thumbnail 1" />
            <img src={product.image} alt="Thumbnail 2" />
            <img src={product.image} alt="Thumbnail 3" />
            <img src={product.image} alt="Thumbnail 4" />
          </div>
        </div>

        <div className="product-details-info">
          <h1>{product.title}</h1>

          <div className="rating-section">
            <div className="stars">⭐⭐⭐⭐⭐</div>
            <span className="rating-value">{product.rating} out of 5</span>
            <span className="reviews-count">245 ratings</span>
          </div>

          <div className="price-section">
            <div className="price-container">
              <span className="currency">$</span>
              <span className="price">{product.price.toFixed(2)}</span>
            </div>
            <span className="original-price">List Price: ${(product.price * 1.15).toFixed(2)}</span>
            <div className="saving">Save ${((product.price * 0.15).toFixed(2))}</div>
          </div>

          <div className="availability">
            <span className="in-stock">✓ In Stock</span>
            <span className="ships-from">Ships from: Amazon.clone</span>
          </div>

          <div className="product-description">
            <h3>About This Item</h3>
            <p>{product.description}</p>
            <ul className="features">
              <li>Free Shipping on orders over $25</li>
              <li>Prime Member Benefits</li>
              <li>30-Day Returns</li>
              <li>Secure Checkout</li>
            </ul>
          </div>

          <div className="action-buttons">
            <button 
              className="add-to-cart-btn-large"
              onClick={() => onAddToCart(product)}
            >
              🛒 Add to Cart
            </button>
            <button 
              className={`add-to-wishlist-btn-large ${wishlistStatus ? 'active' : ''}`}
              onClick={() => onAddToWishlist(product)}
            >
              {wishlistStatus ? '❤️' : '🤍'} Add to Wishlist
            </button>
          </div>

          <div className="delivery-info">
            <h4>Delivery</h4>
            <p><strong>FREE Delivery</strong> on orders $25+</p>
            <p>Typical delivery: Tuesday, December 24</p>
          </div>

          <div className="seller-info">
            <h4>Sold by</h4>
            <p>Amazon.clone</p>
            <button className="seller-contact">Contact Seller</button>
          </div>
        </div>
      </div>

      <div className="related-products">
        <h3>You might also like</h3>
        <div className="related-grid">
          {products.slice(0, 4).map(p => (
            <Link key={p.id} to={`/product/${p.id}`} className="related-item">
              <img src={p.image} alt={p.title} />
              <p>{p.title}</p>
              <span>${p.price}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
