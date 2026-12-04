export type NewsPost = {
  slug: string
  title: string
  dek: string
  publishedAt: string // ISO date YYYY-MM-DD
  updatedAt?: string
  tags: string[]
  author: string
  sources: { label: string; url: string }[]
  /** Body paragraphs. Plain text; use blank-line separators via array entries. */
  body: string[]
}
