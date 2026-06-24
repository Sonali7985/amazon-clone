import { useState, useEffect } from 'react';
import Hero from '../components/Hero';
import ProductGrid from '../components/ProductGrid';
import SearchBar from '../components/SearchBar';
import { products } from '../data/products';
import './Home.css';

export default function Home({ onAddToCart, onAddToWishlist, wishlist }) {
  const [displayedProducts, setDisplayedProducts] = useState(products);

  const handleSearch = (searchTerm, category) => {
    let filtered = products;

    if (searchTerm.trim()) {
      filtered = filtered.filter(product =>
        product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (category !== 'all') {
      filtered = filtered.filter(product => product.category === category);
    }

    setDisplayedProducts(filtered);
  };

  return (
    <main className="home">
      <SearchBar onSearch={handleSearch} />
      <Hero />
      <ProductGrid 
        products={displayedProducts}
        onAddToCart={onAddToCart}
        onAddToWishlist={onAddToWishlist}
        wishlist={wishlist}
      />
    </main>
  );
}
