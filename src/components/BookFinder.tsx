import React, { useState, useEffect } from 'react';
import SearchBar from './SearchBar';
import BookGrid from './BookGrid';
import LoadingSpinner from './LoadingSpinner';
import ErrorMessage from './ErrorMessage';
import EmptyState from './EmptyState';
import Header from './Header';
import { Book } from '../types/Book';
import { searchBooks } from '../services/bookService';

const BookFinder: React.FC = () => {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(false);
  const [searchHistory, setSearchHistory] = useState<string[]>([]);

  useEffect(() => {
    const savedHistory = localStorage.getItem('bookSearchHistory');
    if (savedHistory) {
      setSearchHistory(JSON.parse(savedHistory));
    }
  }, []);

  const handleSearch = async (query: string) => {
    if (!query.trim()) return;

    setLoading(true);
    setError(null);
    setHasSearched(true);

    try {
      const results = await searchBooks(query);
      setBooks(results);
      
      const updatedHistory = [query, ...searchHistory.filter(item => item !== query)].slice(0, 5);
      setSearchHistory(updatedHistory);
      localStorage.setItem('bookSearchHistory', JSON.stringify(updatedHistory));
    } catch (err) {
      setError('Failed to search books. Please check your internet connection and try again.');
      setBooks([]);
    } finally {
      setLoading(false);
    }
  };

  const clearResults = () => {
    setBooks([]);
    setHasSearched(false);
    setError(null);
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      <Header />
      
      <div className="mb-12">
        <SearchBar 
          onSearch={handleSearch} 
          onClear={clearResults}
          searchHistory={searchHistory}
        />
      </div>

      {loading && <LoadingSpinner />}
      
      {error && <ErrorMessage message={error} onRetry={() => setError(null)} />}
      
      {!loading && !error && books.length > 0 && (
        <BookGrid books={books} />
      )}
      
      {!loading && !error && hasSearched && books.length === 0 && (
        <EmptyState />
      )}
      
      {!hasSearched && !loading && (
        <div className="text-center py-20">
          <div className="mb-6">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-100 rounded-full mb-4">
              <svg className="w-10 h-10 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Discover Your Next Great Read</h2>
          <p className="text-gray-600 max-w-md mx-auto">
            Start by searching for any book title above. Find detailed information, cover images, and links to explore more.
          </p>
        </div>
      )}
    </div>
  );
};

export default BookFinder;