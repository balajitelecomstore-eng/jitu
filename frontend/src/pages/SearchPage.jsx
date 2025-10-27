import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Search as SearchIcon } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { searchProducts } from '../mock';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';

const SearchPage = ({ onAddToCart, onAddToWishlist }) => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);

  useEffect(() => {
    const q = searchParams.get('q') || '';
    setQuery(q);
    if (q) {
      const searchResults = searchProducts(q);
      setResults(searchResults);
    }
  }, [searchParams]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query)}`);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">Search Results</h1>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="mb-8">
          <div className="relative max-w-2xl">
            <Input
              type="text"
              placeholder="Search for products, brands..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="pr-12 py-6 text-lg"
            />
            <Button
              type="submit"
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-orange-600 hover:bg-orange-700"
            >
              <SearchIcon className="h-5 w-5" />
            </Button>
          </div>
        </form>

        {/* Results */}
        {query && (
          <div className="mb-6">
            <p className="text-gray-600">
              Found <span className="font-semibold">{results.length}</span> results for "{query}"
            </p>
          </div>
        )}

        {results.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {results.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={onAddToCart}
                onAddToWishlist={onAddToWishlist}
              />
            ))}
          </div>
        ) : query ? (
          <div className="bg-white rounded-lg shadow-sm p-12 text-center">
            <SearchIcon className="h-16 w-16 mx-auto text-gray-400 mb-4" />
            <h2 className="text-xl font-semibold mb-2">No results found</h2>
            <p className="text-gray-600">Try searching with different keywords</p>
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default SearchPage;