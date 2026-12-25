import Link from 'next/link';
import { en } from '@/i18n/dictionaries/en';

export default function NotFoundPage() {
  return (
    <main
      id="main-content"
      className="mx-auto flex max-w-[1200px] flex-1 flex-col justify-center px-5 py-24 sm:px-8"
    >
      <div className="max-w-md space-y-4">
        <p className="num text-[13px] font-medium text-accent-text">404</p>
        <h1 className="text-2xl font-bold tracking-[-0.02em] text-fg">{en.notFound.title}</h1>
        <p className="text-sm text-fg-muted">{en.notFound.body}</p>
        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center rounded-[6px] border border-line-strong bg-surface px-4 text-sm font-medium text-fg transition-colors duration-150 hover:border-accent hover:text-accent-text sm:min-h-[38px]"
          >
            {en.notFound.backHome}
          </Link>
        </div>
      </div>
    </main>
  );
}
