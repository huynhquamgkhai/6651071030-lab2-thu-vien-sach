import { coverUrl } from '../api';

interface Props { coverId?: number; title: string; authors: string[]; size?: 'M' | 'L'; className?: string }

export default function BookCover({ coverId, title, authors, size = 'M', className = '' }: Props) {
  const src = coverUrl(coverId, size);
  const by = authors.length ? ` của ${authors.join(', ')}` : '';
  if (!src) {
    return (
      <div
        role="img"
        aria-label={`Sách ${title}${by} chưa có ảnh bìa`}
        className={`flex items-center justify-center bg-brand-darker p-3 text-center font-serif text-sm text-white ${className}`}
      >
        {title}
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={`Bìa sách ${title}${by}`}
      loading="lazy"
      className={`object-cover ${className}`}
    />
  );
}
