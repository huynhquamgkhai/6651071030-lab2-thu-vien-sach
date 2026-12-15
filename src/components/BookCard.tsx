import { Link } from 'react-router-dom';
import type { BookSummary } from '../types';
import { truncateText } from '../utils';
import BookCover from './BookCover';

export default function BookCard({ book }: { book: BookSummary }) {
  return (
    <li>
      <Link
        to={`/item/${book.id}`}
        className="flex h-full gap-4 rounded-lg border border-slate-200 bg-white p-3 transition-colors hover:border-brand dark:border-slate-800 dark:bg-slate-900"
      >
        <BookCover
          coverId={book.coverId}
          title={book.title}
          authors={book.authors}
          className="h-40 w-28 shrink-0 rounded"
        />
        <div className="min-w-0">
          <h3 className="font-serif text-lg font-semibold leading-snug">{truncateText(book.title, 70)}</h3>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            {book.authors.length ? truncateText(book.authors.slice(0, 2).join(', '), 60) : 'Chưa rõ tác giả'}
          </p>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            {book.year ? `Xuất bản lần đầu: ${book.year}` : 'Chưa rõ năm xuất bản'}
          </p>
          <p className="text-sm text-slate-600 dark:text-slate-400">{book.editions} ấn bản</p>
        </div>
      </Link>
    </li>
  );
}
