import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

export default function Navbar({ cartCount, wishlistCount }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="navbar-top">
        <div className="navbar-left">
          <Link to="/" className="amazon-logo">
            amazon<span>.clone</span>
          </Link>
          <div className="location">
            <div className="location-icon">📍</div>
            <div>
              <div className="location-small">Deliver to</div>
              <div className="location-text">United States</div>
            </div>
          </div>
        </div>

        <div className="navbar-search">
          <input type="text" placeholder="Search Amazon.clone" />
          <button className="search-btn">🔍</button>
        </div>

        <div className="navbar-right">
          <div className="nav-item">
            <div className="nav-small">Hello, User</div>
            <div className="nav-text">Account & Lists</div>
          </div>
          <div className="nav-item">
            <div className="nav-small">Returns</div>
            <div className="nav-text">& Orders</div>
          </div>
          <Link to="/cart" className="nav-cart">
            <div className="cart-icon">🛒</div>
            <div className="cart-count">{cartCount}</div>
            <div className="nav-text">Cart</div>
          </Link>
        </div>
      </div>

      <div className="navbar-bottom">
        <div className="menu-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          ☰
        </div>
        <div className={`navbar-menu ${isMenuOpen ? 'active' : ''}`}>
          <Link to="/" className="menu-item">All</Link>
          <div className="menu-item">Today's Deals</div>
          <div className="menu-item">Best Sellers</div>
          <div className="menu-item">New Releases</div>
          <div className="menu-item">Prime</div>
          <Link to="/wishlist" className="menu-item">
            ❤️ Wishlist ({wishlistCount})
          </Link>
        </div>
      </div>
    </nav>
  );
}
