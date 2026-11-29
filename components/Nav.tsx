export function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line-subtle/60 bg-bg-nav/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <span className="font-display text-lg font-semibold text-ink">Yitnen</span>
        <nav className="hidden items-center gap-8 text-sm text-ink-muted sm:flex">
          <a href="#features" className="hover:text-ink">
            Product
          </a>
          <a href="#who" className="hover:text-ink">
            Who it&apos;s for
          </a>
          <a href="#contact" className="hover:text-ink">
            Contact
          </a>
        </nav>
        <div className="flex items-center gap-3">
          <a
            href="https://app.yitnen.xyz"
            className="rounded-md border border-line-strong px-4 py-2 text-sm font-medium text-ink-soft transition-colors hover:border-action-border hover:text-ink"
          >
            Staff Login
          </a>
        </div>
      </div>
    </header>
  );
}
