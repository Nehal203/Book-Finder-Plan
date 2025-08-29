import React from 'react';
import { BookOpen, Loader2 } from 'lucide-react';

const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      <div className="relative mb-6">
        <div className="w-16 h-16 border-4 border-blue-200 rounded-full animate-spin"></div>
        <div className="absolute inset-0 w-16 h-16 border-t-4 border-blue-600 rounded-full animate-spin"></div>
        <BookOpen className="absolute inset-0 m-auto w-6 h-6 text-blue-600 animate-pulse" />
      </div>
      
      <h3 className="text-xl font-semibold text-gray-800 mb-2">Searching Books...</h3>
      <p className="text-gray-600 text-center max-w-md">
        We're exploring millions of books in the Open Library to find the perfect matches for you.
      </p>
      
      <div className="flex items-center gap-2 mt-6">
        <Loader2 className="w-4 h-4 text-blue-600 animate-spin" />
        <span className="text-sm text-blue-600 font-medium">Fetching results...</span>
      </div>
    </div>
  );
};

export default LoadingSpinner;