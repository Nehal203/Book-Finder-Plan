import React, { useState, useRef, useEffect } from 'react';
import { Search, X, Clock, Trash2 } from 'lucide-react';

interface SearchBarProps {
  onSearch: (query: string) => void;
  onClear: () => void;
  searchHistory: string[];
}

const SearchBar: React.FC<SearchBarProps> = ({ onSearch, onClear, searchHistory }) => {
  const [query, setQuery] = useState('');
  const [showHistory, setShowHistory] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const historyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        historyRef.current && 
        !historyRef.current.contains(event.target as Node) &&
        !inputRef.current?.contains(event.target as Node)
      ) {
        setShowHistory(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
      setShowHistory(false);
    }
  };

  const handleClear = () => {
    setQuery('');
    onClear();
    setShowHistory(false);
    inputRef.current?.focus();
  };

  const handleHistoryClick = (historicalQuery: string) => {
    setQuery(historicalQuery);
    onSearch(historicalQuery);
    setShowHistory(false);
  };

  const clearHistory = () => {
    localStorage.removeItem('bookSearchHistory');
    setShowHistory(false);
  };

  return (
    <div className="relative max-w-2xl mx-auto">
      <form onSubmit={handleSubmit} className="relative">
        <div className="relative group">
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => searchHistory.length > 0 && setShowHistory(true)}
            placeholder="Search for books by title (e.g., Harry Potter, 1984, Pride and Prejudice...)"
            className="w-full px-6 py-4 pl-14 pr-24 text-lg border-2 border-gray-200 rounded-2xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 focus:outline-none transition-all duration-300 shadow-lg hover:shadow-xl bg-white/80 backdrop-blur-sm"
          />
          
          <Search className="absolute left-5 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-blue-500 transition-colors duration-300" />
          
          <div className="absolute right-3 top-1/2 transform -translate-y-1/2 flex gap-2">
            {query && (
              <button
                type="button"
                onClick={handleClear}
                className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-all duration-200"
              >
                <X className="w-4 h-4" />
              </button>
            )}
            
            <button
              type="submit"
              disabled={!query.trim()}
              className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:from-blue-700 hover:to-purple-700 disabled:from-gray-300 disabled:to-gray-400 disabled:cursor-not-allowed transition-all duration-300 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 disabled:transform-none"
            >
              Search
            </button>
          </div>
        </div>
      </form>

      {showHistory && searchHistory.length > 0 && (
        <div 
          ref={historyRef}
          className="absolute top-full mt-2 w-full bg-white/95 backdrop-blur-sm border border-gray-200 rounded-xl shadow-xl z-10 overflow-hidden"
        >
          <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-gray-400" />
              <span className="text-sm font-medium text-gray-600">Recent Searches</span>
            </div>
            <button
              onClick={clearHistory}
              className="p-1 text-gray-400 hover:text-red-500 rounded transition-colors"
              title="Clear history"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
          
          <div className="max-h-48 overflow-y-auto">
            {searchHistory.map((historicalQuery, index) => (
              <button
                key={index}
                onClick={() => handleHistoryClick(historicalQuery)}
                className="w-full px-4 py-3 text-left text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition-colors duration-200 border-b border-gray-50 last:border-b-0"
              >
                {historicalQuery}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchBar;