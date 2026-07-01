import { client } from "@/sanity/lib/client";
import { allPostsQuery, postBySlugQuery } from "@/sanity/lib/queries";

export interface BlogPost {
  _id: string;
  title: string;
  slug: {
    current: string;
  };
  publishedAt: string;
  excerpt: string;
  tags: string[];
  featured: boolean;
  coverImage: any;
  body?: any;
}

export async function getAllPosts(): Promise<BlogPost[]> {
  return await client.fetch(allPostsQuery);
}

export async function getPostBySlug(
  slug: string
): Promise<BlogPost | null> {
  return await client.fetch(postBySlugQuery, { slug });
}