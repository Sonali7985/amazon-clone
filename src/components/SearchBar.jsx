import { useState } from 'react';
import './SearchBar.css';

export default function SearchBar({ onSearch }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const handleSearch = (e) => {
    e.preventDefault();
    onSearch(searchTerm, selectedCategory);
  };

  const handleInputChange = (e) => {
    setSearchTerm(e.target.value);
  };

  return (
    <div className="search-bar-container">
      <form className="search-bar" onSubmit={handleSearch}>
        <div className="search-input-group">
          <select 
            className="search-category"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <option value="all">All Categories</option>
            <option value="Electronics">Electronics</option>
            <option value="Office">Office</option>
            <option value="Accessories">Accessories</option>
          </select>
          
          <input 
            type="text" 
            className="search-input"
            placeholder="Search products..."
            value={searchTerm}
            onChange={handleInputChange}
          />
          
          <button type="submit" className="search-btn">
            🔍 Search
          </button>
        </div>
      </form>
    </div>
  );
}
