import type { Book } from '../types/content';

interface OpenLibraryDoc {
  key: string;
  title: string;
  author_name?: string[];
  first_publish_year?: number;
  cover_i?: number;
}

export async function fetchBooks(term: string, limit = 6): Promise<Book[]> {
  const params = new URLSearchParams({
    q: term,
    limit: String(limit),
    fields: 'key,title,author_name,first_publish_year,cover_i',
  });
  const response = await fetch(`https://openlibrary.org/search.json?${params.toString()}`);
  if (!response.ok) {
    throw new Error(`Open Library: ${response.status}`);
  }
  const data = await response.json();
  return parseBooks(data?.docs ?? []);
}

export function parseBooks(docs: OpenLibraryDoc[]): Book[] {
  return docs.map(doc => ({
    key: doc.key,
    title: doc.title,
    authors: doc.author_name ?? [],
    year: doc.first_publish_year,
    coverUrl: doc.cover_i ? `https://covers.openlibrary.org/b/id/${doc.cover_i}-M.jpg` : undefined,
    url: `https://openlibrary.org${doc.key}`,
  }));
}
