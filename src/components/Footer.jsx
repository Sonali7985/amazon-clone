import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <button className="back-to-top">↑ Back to Top</button>
      </div>

      <div className="footer-content">
        <div className="footer-column">
          <h4>Get to Know Us</h4>
          <ul>
            <li><a href="#about">About Amazon.clone</a></li>
            <li><a href="#careers">Careers</a></li>
            <li><a href="#press">Press Releases</a></li>
            <li><a href="#blog">Amazon Blog</a></li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>Make Money with Us</h4>
          <ul>
            <li><a href="#sell">Sell on Amazon.clone</a></li>
            <li><a href="#ads">Advertising</a></li>
            <li><a href="#affiliate">Become an Affiliate</a></li>
            <li><a href="#publish">Self-Publish</a></li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>Amazon.clone Payment Products</h4>
          <ul>
            <li><a href="#pay">Amazon.clone Pay</a></li>
            <li><a href="#balance">Gift Cards</a></li>
            <li><a href="#credit">Amazon.clone Visa</a></li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>Let Us Help You</h4>
          <ul>
            <li><a href="#help">Your Account</a></li>
            <li><a href="#orders">Your Orders</a></li>
            <li><a href="#returns">Returns</a></li>
            <li><a href="#contact">Contact Us</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-logo">amazon.clone</div>
        <div className="footer-links">
          <a href="#conditions">Conditions of Use</a>
          <a href="#privacy">Privacy Notice</a>
          <a href="#interest">Your Ads Privacy Choices</a>
        </div>
      </div>

      <div className="footer-copyright">
        <p>&copy; 2024 Amazon.clone. All Rights Reserved.</p>
      </div>
    </footer>
  );
}
