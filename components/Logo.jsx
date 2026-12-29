import Link from 'next/link';

export default function Logo() {
  return (
    <Link href="/" className="inline-flex items-center gap-2 text-2xl font-extrabold tracking-tight">
      <svg viewBox="0 0 24 24" className="size-6 shrink-0" aria-hidden="true">
        <path d="M12 21 2 3h20z" fill="currentColor" />
      </svg>
      <span className="translate-y-0.5">Lowbeam</span>
    </Link>
  );
}
