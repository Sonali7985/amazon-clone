import ProductCard from './ProductCard';
import './ProductGrid.css';

export default function ProductGrid({ products, onAddToCart, onAddToWishlist, wishlist }) {
  return (
    <div className="product-grid-container">
      <h2 className="grid-title">Featured Products</h2>
      <div className="product-grid">
        {products.map(product => (
          <ProductCard 
            key={product.id} 
            product={product}
            onAddToCart={onAddToCart}
            onAddToWishlist={onAddToWishlist}
            isInWishlist={wishlist.some(item => item.id === product.id)}
          />
        ))}
      </div>
    </div>
  );
}
