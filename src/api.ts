import type { BookDetail, BookPage, Filters } from './types';

const BASE = 'https://openlibrary.org';
export const PAGE_SIZE = 12;
export const MAX_PAGES = 100;

interface SearchDoc {
  key: string;
  title: string;
  author_name?: string[];
  first_publish_year?: number;
  cover_i?: number;
  edition_count?: number;
}
interface SearchResponse { numFound: number; docs: SearchDoc[] }
interface WorkResponse {
  title: string;
  description?: string | { value: string };
  subjects?: string[];
  covers?: number[];
  first_publish_date?: string;
  authors?: { author: { key: string } }[];
}

export const LANGUAGES = [
  { value: '', label: 'Tất cả ngôn ngữ' },
  { value: 'eng', label: 'Tiếng Anh' },
  { value: 'vie', label: 'Tiếng Việt' },
  { value: 'fre', label: 'Tiếng Pháp' },
  { value: 'spa', label: 'Tiếng Tây Ban Nha' },
];

export const SUBJECTS = [
  { value: '', label: 'Tất cả chủ đề' },
  { value: 'fiction', label: 'Tiểu thuyết' },
  { value: 'science', label: 'Khoa học' },
  { value: 'history', label: 'Lịch sử' },
  { value: 'fantasy', label: 'Giả tưởng' },
  { value: 'romance', label: 'Lãng mạn' },
  { value: 'programming', label: 'Lập trình' },
];

export function coverUrl(coverId: number | undefined, size: 'M' | 'L' = 'M'): string | undefined {
  return coverId ? `https://covers.openlibrary.org/b/id/${coverId}-${size}.jpg` : undefined;
}

function buildQuery(f: Filters): string {
  const parts: string[] = [];
  if (f.q.trim()) parts.push(f.q.trim());
  if (f.lang) parts.push(`language:${f.lang}`);
  if (f.subject) parts.push(`subject:${f.subject}`);
  if (f.from || f.to) parts.push(`first_publish_year:[${f.from || '*'} TO ${f.to || '*'}]`);
  if (parts.length === 0) return 'subject:fiction';
  return parts.join(' AND ');
}

export async function searchBooks(f: Filters, signal: AbortSignal): Promise<BookPage> {
  const params = new URLSearchParams({
    q: buildQuery(f),
    page: String(f.page),
    limit: String(PAGE_SIZE),
    fields: 'key,title,author_name,first_publish_year,cover_i,edition_count',
  });
  const res = await fetch(`${BASE}/search.json?${params.toString()}`, { signal });
  if (!res.ok) throw new Error(`Open Library trả về lỗi ${res.status}`);
  const data: SearchResponse = await res.json();
  return {
    total: data.numFound,
    books: data.docs.map((d) => ({
      id: d.key.replace('/works/', ''),
      title: d.title,
      authors: d.author_name ?? [],
      year: d.first_publish_year,
      coverId: d.cover_i,
      editions: d.edition_count ?? 0,
    })),
  };
}

export async function getBook(id: string, signal: AbortSignal): Promise<BookDetail> {
  const res = await fetch(`${BASE}/works/${id}.json`, { signal });
  if (!res.ok) throw new Error(`Không tìm thấy sách (${res.status})`);
  const w: WorkResponse = await res.json();
  const authorKeys = (w.authors ?? []).slice(0, 3).map((a) => a.author.key);
  const authors = await Promise.all(
    authorKeys.map(async (key) => {
      const r = await fetch(`${BASE}${key}.json`, { signal });
      const a: { name?: string } = await r.json();
      return a.name ?? 'Không rõ';
    }),
  );
  const description = typeof w.description === 'string' ? w.description : w.description?.value ?? '';
  return {
    id,
    title: w.title,
    authors,
    description,
    subjects: (w.subjects ?? []).slice(0, 12),
    coverId: w.covers?.find((c) => c > 0),
    firstPublished: w.first_publish_date,
  };
}
