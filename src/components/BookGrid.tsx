import React from 'react';
import BookCard from './BookCard';
import { Book } from '../types/Book';

interface BookGridProps {
  books: Book[];
}

const BookGrid: React.FC<BookGridProps> = ({ books }) => {
  return (
    <div className="animate-fadeIn">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold text-gray-800">
          Found {books.length} book{books.length !== 1 ? 's' : ''}
        </h2>
        <div className="text-sm text-gray-500">
          Results from Open Library
        </div>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {books.map((book, index) => (
          <BookCard 
            key={`${book.key}-${index}`} 
            book={book}
            index={index}
          />
        ))}
      </div>
    </div>
  );
};

export default BookGrid;