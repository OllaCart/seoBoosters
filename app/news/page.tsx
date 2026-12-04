import type { Metadata } from "next"
import Link from "next/link"
import { NewsShell } from "@/components/news-shell"
import { formatNewsDate, getAllNewsPosts } from "@/lib/news"

export const metadata: Metadata = {
  title: "News — STYBL",
  description: "Stablecoin and crypto-infrastructure news from STYBL.",
  openGraph: {
    title: "News — STYBL",
    description: "Stablecoin and crypto-infrastructure news from STYBL.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "News — STYBL",
    description: "Stablecoin and crypto-infrastructure news from STYBL.",
  },
}

export default function NewsIndexPage() {
  const posts = getAllNewsPosts()

  return (
    <NewsShell>
      <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-cyan-400/80">STYBL News</p>
      <h1 className="mb-3 text-4xl font-bold tracking-tight text-white md:text-5xl">Latest</h1>
      <p className="mb-10 max-w-2xl text-lg text-slate-300">
        Clear reporting on the rails beneath digital dollars—security, standards, and market infrastructure.
      </p>

      <ul className="space-y-6">
        {posts.map((post) => (
          <li key={post.slug} className="border-b border-slate-800/80 pb-6 last:border-b-0">
            <p className="mb-2 text-sm text-slate-400">{formatNewsDate(post.publishedAt)}</p>
            <h2 className="mb-2 text-2xl font-semibold text-white">
              <Link href={`/news/${post.slug}`} className="hover:text-yellow-300">
                {post.title}
              </Link>
            </h2>
            <p className="mb-3 text-slate-300">{post.dek}</p>
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded border border-slate-700 bg-slate-900/60 px-2 py-0.5 text-xs text-slate-400"
                >
                  {tag}
                </span>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </NewsShell>
  )
}
