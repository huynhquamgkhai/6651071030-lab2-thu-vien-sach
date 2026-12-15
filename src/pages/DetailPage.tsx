import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getBook } from '../api';
import BookCover from '../components/BookCover';
import type { BookDetail } from '../types';

export default function DetailPage() {
  const { id = '' } = useParams<{ id: string }>();
  const [book, setBook] = useState<BookDetail | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    setBook(null);
    setError(null);
    getBook(id, controller.signal)
      .then(setBook)
      .catch((e: unknown) => {
        if (e instanceof DOMException && e.name === 'AbortError') return;
        setError(e instanceof Error ? e.message : 'Đã có lỗi xảy ra');
      });
    return () => controller.abort();
  }, [id]);

  return (
    <main className="mx-auto max-w-4xl px-4 py-6">
      <Link to="/" className="text-sm font-medium text-brand-darker underline dark:text-brand-light">
        Quay lại danh sách
      </Link>
      {error && <p role="alert" className="mt-4">{error}</p>}
      {!book && !error && <p className="mt-4" aria-live="polite">Đang tải…</p>}
      {book && (
        <article className="mt-4 grid gap-6 sm:grid-cols-[14rem_1fr]">
          <BookCover coverId={book.coverId} title={book.title} authors={book.authors} size="L" className="h-80 w-56 rounded" />
          <div>
            <h1 className="font-serif text-3xl font-bold">{book.title}</h1>
            <p className="mt-1 text-slate-600 dark:text-slate-300">{book.authors.join(', ') || 'Chưa rõ tác giả'}</p>
            {book.firstPublished && <p className="text-sm text-slate-600 dark:text-slate-400">Xuất bản lần đầu: {book.firstPublished}</p>}
            <p className="mt-4 whitespace-pre-line leading-relaxed">{book.description || 'Chưa có mô tả cho sách này.'}</p>
            {book.subjects.length > 0 && (
              <ul className="mt-4 flex flex-wrap gap-2">
                {book.subjects.map((s) => (
                  <li key={s} className="rounded-full bg-emerald-100 px-3 py-1 text-xs text-emerald-900 dark:bg-emerald-900 dark:text-emerald-100">{s}</li>
                ))}
              </ul>
            )}
          </div>
        </article>
      )}
    </main>
  );
}
