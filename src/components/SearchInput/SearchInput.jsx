import React, { useState } from 'react';
import { Search } from 'lucide-react';
import './SearchInput.css';

const SearchInput = ({ onSearch, isLoading }) => {
  const [query, setQuery] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedQuery = query.trim();
    if (!trimmedQuery) {
      setError('Please enter a GitHub username');
      return;
    }
    setError('');
    onSearch(trimmedQuery);
  };

  return (
    <div className="search-wrapper">
      <form id="github-search-form" onSubmit={handleSubmit} className="search-form">
        <div className="search-input-container">
          <Search className="search-icon" size={20} />
          <input
            id="github-search-input"
            type="text"
            placeholder="Search GitHub username..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              if (error) setError('');
            }}
            disabled={isLoading}
            className={`search-input ${error ? 'input-error' : ''}`}
            aria-label="GitHub username"
          />
        </div>
        <button id="github-search-button" type="submit" disabled={isLoading} className="search-btn">
          {isLoading ? 'Searching...' : 'Search'}
        </button>
      </form>
      {error && <p className="validation-error">{error}</p>}
    </div>
  );
};

export default SearchInput;
