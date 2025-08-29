import React from 'react';
import { BookOpen, Sparkles } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="text-center mb-16">
      <div className="flex items-center justify-center gap-3 mb-6">
        <div className="relative">
          <BookOpen className="w-12 h-12 text-blue-600" />
          <Sparkles className="w-4 h-4 text-orange-400 absolute -top-1 -right-1 animate-pulse" />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-orange-500 bg-clip-text text-transparent">
          BookFinder
        </h1>
      </div>
      
      <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
        Discover millions of books with detailed information, cover images, and publication details. 
        Perfect for students, researchers, and book enthusiasts.
      </p>
      
      <div className="flex items-center justify-center gap-6 mt-8 text-sm text-gray-500">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
          <span>Powered by Open Library</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
          <span>Millions of books available</span>
        </div>
      </div>
    </header>
  );
};

export default Header;