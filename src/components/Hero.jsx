import './Hero.css';

export default function Hero() {
  return (
    <div className="hero">
      <div className="hero-image">
        <img 
          src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1400&h=400&fit=crop" 
          alt="Hero Banner" 
        />
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1>Welcome to Amazon.clone</h1>
          <p>Your one-stop shop for everything</p>
          <button className="hero-btn">Shop Now</button>
        </div>
      </div>
      
      <div className="hero-categories">
        <div className="category-card">
          <img src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&h=200&fit=crop" alt="Electronics" />
          <p>Electronics</p>
        </div>
        <div className="category-card">
          <img src="https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=200&h=200&fit=crop" alt="Office" />
          <p>Office</p>
        </div>
        <div className="category-card">
          <img src="https://images.unsplash.com/photo-1591569131359-6a9f11bba7bf?w=200&h=200&fit=crop" alt="Accessories" />
          <p>Accessories</p>
        </div>
        <div className="category-card">
          <img src="https://images.unsplash.com/photo-1592078615290-033ee584e267?w=200&h=200&fit=crop" alt="Furniture" />
          <p>Furniture</p>
        </div>
      </div>
    </div>
  );
}
