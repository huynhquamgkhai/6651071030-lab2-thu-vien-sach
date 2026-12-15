import { Link } from 'react-router-dom';
import { useTheme } from '../theme-context';

export default function Header() {
  const { theme, toggle } = useTheme();
  const isDark = theme === 'dark';
  return (
    <header className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <Link to="/" className="font-serif text-xl font-bold text-brand-darker dark:text-brand-light">
          Thư viện sách
        </Link>
        <button
          type="button"
          onClick={toggle}
          aria-label={isDark ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối'}
          aria-pressed={isDark}
          className="rounded-md border border-slate-300 px-3 py-1.5 text-sm hover:bg-slate-100 dark:border-slate-600 dark:hover:bg-slate-800"
        >
          <span aria-hidden="true">{isDark ? '☀️' : '🌙'}</span>
        </button>
      </div>
    </header>
  );
}
