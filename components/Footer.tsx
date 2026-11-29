export function Footer() {
  return (
    <footer className="border-t border-line-subtle bg-bg-ground px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <span className="font-display text-ink">Yitnen</span>
        <p className="text-sm text-ink-muted">
          &copy; {new Date().getFullYear()} Yitnen. See every asset. Catch every risk.
        </p>
        <a
          href="https://app.yitnen.xyz"
          className="text-sm text-action-link hover:text-ink"
        >
          Staff Login →
        </a>
      </div>
    </footer>
  );
}
