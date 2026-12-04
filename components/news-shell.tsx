import Link from "next/link"
import type { ReactNode } from "react"

export function NewsShell({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-slate-100">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/25 via-transparent to-transparent" />
      <header className="relative z-10 border-b border-slate-800/80 bg-slate-950/40 backdrop-blur-md">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-4">
          <Link href="/" className="text-xl font-bold tracking-tight">
            <span className="bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-500 bg-clip-text text-transparent">
              STYBL
            </span>
          </Link>
          <nav className="flex items-center gap-4 text-sm text-slate-300">
            <Link href="/news" className="hover:text-yellow-300">
              News
            </Link>
            <Link href="/" className="hover:text-yellow-300">
              Waitlist
            </Link>
          </nav>
        </div>
      </header>
      <main className="relative z-10 mx-auto max-w-3xl px-4 py-10 md:py-14">{children}</main>
      <footer className="relative z-10 border-t border-slate-800/80 py-8 text-center text-sm text-slate-500">
        Stay stable, stay informed.
      </footer>
    </div>
  )
}
