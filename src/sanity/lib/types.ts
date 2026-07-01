export interface BlogPost {
  _id: string
  title: string
  slug: {
    current: string
  }
  publishedAt: string
  excerpt: string
  tags: string[]
  featured: boolean
  coverImage: any
  body?: any
}