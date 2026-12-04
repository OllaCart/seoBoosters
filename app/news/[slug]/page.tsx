import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { NewsShell } from "@/components/news-shell"
import { formatNewsDate, getAllNewsPosts, getNewsPostBySlug } from "@/lib/news"

type PageProps = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return getAllNewsPosts().map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const post = getNewsPostBySlug(slug)
  if (!post) {
    return { title: "Post not found — STYBL" }
  }
  const title = `${post.title} — STYBL`
  return {
    title,
    description: post.dek,
    openGraph: {
      title: post.title,
      description: post.dek,
      type: "article",
      publishedTime: post.publishedAt,
      images: [
        {
          url: "/og-image.svg",
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    // Override root layout twitter fields so X/social cards use the article, not waitlist copy.
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.dek,
      images: ["/og-image.svg"],
    },
  }
}

export default async function NewsPostPage({ params }: PageProps) {
  const { slug } = await params
  const post = getNewsPostBySlug(slug)
  if (!post) notFound()

  return (
    <NewsShell>
      <article>
        <p className="mb-3 text-sm text-slate-400">
          <Link href="/news" className="hover:text-yellow-300">
            News
          </Link>
          <span className="mx-2 text-slate-600">/</span>
          {formatNewsDate(post.publishedAt)}
        </p>
        <h1 className="mb-4 text-balance text-4xl font-bold tracking-tight text-white md:text-5xl">
          {post.title}
        </h1>
        <p className="mb-6 text-pretty text-xl text-blue-100/90">{post.dek}</p>
        <div className="mb-10 flex flex-wrap items-center gap-3 text-sm text-slate-400">
          <span>By {post.author}</span>
          <span className="text-slate-600">·</span>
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
        </div>

        <div className="space-y-5 text-lg leading-relaxed text-slate-200">
          {post.body.map((paragraph, index) => (
            <p key={index} className="text-pretty">
              {paragraph}
            </p>
          ))}
        </div>

        <section className="mt-12 border-t border-slate-800 pt-8">
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-cyan-400/80">
            Sources
          </h2>
          <ul className="space-y-2 text-sm">
            {post.sources.map((source) => (
              <li key={source.url}>
                <a
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-yellow-400 underline decoration-yellow-400/40 hover:text-yellow-300 hover:decoration-yellow-300"
                >
                  {source.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </article>
    </NewsShell>
  )
}
