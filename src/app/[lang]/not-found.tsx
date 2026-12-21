import Link from 'next/link';
import { en } from '@/i18n/dictionaries/en';

export default function NotFoundPage() {
  return (
    <main id="main-content" className="mx-auto flex max-w-[1200px] flex-1 flex-col justify-center px-4 py-24 sm:px-6 md:px-8">
      <div className="max-w-md space-y-4">
        <p className="num text-xs font-medium text-accent-text">404</p>
        <h1 className="text-2xl font-semibold text-fg">{en.notFound.title}</h1>
        <p className="text-sm text-fg-muted">{en.notFound.body}</p>
        <div className="pt-2">
          <Link
            href="/en"
            className="inline-flex min-h-[44px] sm:min-h-[38px] items-center rounded-[6px] border border-line bg-surface px-4 text-sm font-medium text-fg transition-colors duration-150 hover:border-line-strong"
          >
            {en.notFound.backHome}
          </Link>
        </div>
      </div>
    </main>
  );
}
