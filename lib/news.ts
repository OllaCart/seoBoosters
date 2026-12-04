import { newsPosts } from "@/content/news/posts"
import type { NewsPost } from "@/content/news/types"

export type { NewsPost }

export function getAllNewsPosts(): NewsPost[] {
  return [...newsPosts].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
}

export function getNewsPostBySlug(slug: string): NewsPost | undefined {
  return newsPosts.find((post) => post.slug === slug)
}

export function formatNewsDate(isoDate: string): string {
  const date = new Date(`${isoDate}T12:00:00Z`)
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(date)
}
