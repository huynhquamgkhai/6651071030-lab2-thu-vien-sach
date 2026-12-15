export default function SkeletonCard() {
  return (
    <li className="flex animate-pulse gap-4 rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900" aria-hidden="true">
      <div className="h-40 w-28 shrink-0 rounded bg-slate-200 dark:bg-slate-700" />
      <div className="flex-1 space-y-3 pt-1">
        <div className="h-5 w-3/4 rounded bg-slate-200 dark:bg-slate-700" />
        <div className="h-4 w-1/2 rounded bg-slate-200 dark:bg-slate-700" />
        <div className="h-4 w-1/3 rounded bg-slate-200 dark:bg-slate-700" />
      </div>
    </li>
  );
}
