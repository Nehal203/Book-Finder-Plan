import React from 'react';
import { ExternalLink, Calendar, User, BookOpen } from 'lucide-react';
import { Book } from '../types/Book';

interface BookCardProps {
  book: Book;
  index: number;
}

const BookCard: React.FC<BookCardProps> = ({ book, index }) => {
  const getCoverUrl = (coverId: number) => {
    return `https://covers.openlibrary.org/b/id/${coverId}-M.jpg`;
  };

  const getOpenLibraryUrl = (key: string) => {
    return `https://openlibrary.org${key}`;
  };

  const formatAuthors = (authors: string[]) => {
    if (!authors || authors.length === 0) return 'Unknown Author';
    if (authors.length === 1) return authors[0];
    if (authors.length === 2) return `${authors[0]} & ${authors[1]}`;
    return `${authors[0]} & ${authors.length - 1} others`;
  };

  return (
    <div 
      className="group bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden transform hover:scale-105 animate-slideUp border border-white/20"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="relative h-64 bg-gradient-to-br from-gray-100 to-gray-200 overflow-hidden">
        {book.cover_i ? (
          <img
            src={getCoverUrl(book.cover_i)}
            alt={`Cover of ${book.title}`}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-100 to-purple-100">
            <BookOpen className="w-16 h-16 text-gray-400" />
          </div>
        )}
        
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>

      <div className="p-6">
        <h3 className="font-bold text-lg text-gray-900 mb-3 line-clamp-2 leading-tight group-hover:text-blue-600 transition-colors duration-300">
          {book.title}
        </h3>
        
        <div className="space-y-3 mb-6">
          <div className="flex items-start gap-2 text-gray-600">
            <User className="w-4 h-4 mt-0.5 flex-shrink-0" />
            <span className="text-sm line-clamp-2">{formatAuthors(book.author_name || [])}</span>
          </div>
          
          {book.first_publish_year && (
            <div className="flex items-center gap-2 text-gray-600">
              <Calendar className="w-4 h-4 flex-shrink-0" />
              <span className="text-sm">Published in {book.first_publish_year}</span>
            </div>
          )}
        </div>

        <a
          href={getOpenLibraryUrl(book.key)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 w-full justify-center px-4 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-300 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 group"
        >
          <span>View Details</span>
          <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
        </a>
      </div>
    </div>
  );
};

export default BookCard;