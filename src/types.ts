export interface BookSummary {
  id: string;
  title: string;
  authors: string[];
  year?: number;
  coverId?: number;
  editions: number;
}

export interface BookPage {
  books: BookSummary[];
  total: number;
}

export interface BookDetail {
  id: string;
  title: string;
  authors: string[];
  description: string;
  subjects: string[];
  coverId?: number;
  firstPublished?: string;
}

export interface Filters {
  q: string;
  lang: string;
  subject: string;
  from: string;
  to: string;
  page: number;
}
