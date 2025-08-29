import React from 'react';
import { Search, BookOpen } from 'lucide-react';

const EmptyState: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      <div className="mb-6">
        <div className="relative inline-flex items-center justify-center w-20 h-20 bg-yellow-100 rounded-full mb-4">
          <Search className="w-10 h-10 text-yellow-600" />
          <BookOpen className="absolute -bottom-2 -right-2 w-6 h-6 text-yellow-500" />
        </div>
      </div>
      
      <h3 className="text-xl font-semibold text-gray-800 mb-4">No Books Found</h3>
      <div className="text-center max-w-md space-y-3">
        <p className="text-gray-600 leading-relaxed">
          We couldn't find any books matching your search. Try adjusting your search terms or checking for typos.
        </p>
        
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-6">
          <h4 className="font-semibold text-blue-800 mb-2">Search Tips:</h4>
          <ul className="text-sm text-blue-700 space-y-1 text-left">
            <li>• Try different keywords or shorter phrases</li>
            <li>• Check spelling and remove special characters</li>
            <li>• Search by main title words only</li>
            <li>• Try searching for the author's name instead</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default EmptyState;