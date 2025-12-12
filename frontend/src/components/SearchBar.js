import React, { useState } from 'react';
import './SearchBar.css';

function SearchBar({ onSearch, initialQuery, loading }) {
  const [query, setQuery] = useState(initialQuery || '');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
    }
  };

  const popularSearches = ['Milk', 'Bread', 'Eggs', 'Rice', 'Atta', 'Oil'];

  return (
    <div className="search-bar-container">
      <form onSubmit={handleSubmit} className="search-form">
        <div className="search-input-wrapper">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            className="search-input"
            placeholder="Search for products (e.g., Milk, Bread, Rice...)"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            disabled={loading}
          />
          <button 
            type="submit" 
            className="search-button"
            disabled={loading || !query.trim()}
          >
            {loading ? 'Searching...' : 'Compare Prices'}
          </button>
        </div>
      </form>

      <div className="popular-searches">
        <span className="popular-label">Popular:</span>
        {popularSearches.map((term) => (
          <button
            key={term}
            className={`popular-chip ${query === term ? 'active' : ''}`}
            onClick={() => {
              setQuery(term);
              onSearch(term);
            }}
            disabled={loading}
          >
            {term}
          </button>
        ))}
      </div>
    </div>
  );
}

export default SearchBar;



