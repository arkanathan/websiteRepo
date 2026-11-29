export default function Footer() {
  return (
    <footer className="border-t border-[var(--border-hairline)] bg-[var(--surface)] py-8 px-6 transition-colors duration-200">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <div className="text-xs text-[var(--ink-muted)]">
          <span>Nathan Dava Arkananta — Presales Security &amp; AI</span>
        </div>

        <div className="text-xs text-[var(--ink-muted)]">
          <span>© 2026 Nathan Dava</span>
        </div>
      </div>
    </footer>
  )
}
