import { Book, OpenLibraryResponse } from '../types/Book';

const BASE_URL = 'https://openlibrary.org';

export const searchBooks = async (query: string): Promise<Book[]> => {
  try {
    const encodedQuery = encodeURIComponent(query);
    const response = await fetch(`${BASE_URL}/search.json?title=${encodedQuery}&limit=20`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data: OpenLibraryResponse = await response.json();
    
    return data.docs.map((doc): Book => ({
      key: doc.key,
      title: doc.title,
      author_name: doc.author_name || [],
      first_publish_year: doc.first_publish_year,
      cover_i: doc.cover_i,
      isbn: doc.isbn?.[0],
      publisher: doc.publisher?.[0],
      subject: doc.subject?.slice(0, 5) || [], 
      language: doc.language?.[0],
      page_count: doc.number_of_pages_median
    }));
  } catch (error) {
    console.error('Error fetching books:', error);
    throw new Error('Failed to fetch books from Open Library');
  }
};