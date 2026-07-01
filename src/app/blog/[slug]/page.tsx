

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { PortableText } from '@portabletext/react';

import { getPostBySlug } from '@/lib/blogService';
import { urlFor } from '@/sanity/lib/image';
import Icon from '@/components/Icon';
import styles from './post.module.css';

interface Props {
  params: {
    slug: string;
  };
}

export async function generateMetadata({ params }: Props) {
  const resolvedParams = await params;
  const post = await getPostBySlug(resolvedParams.slug);

  if (!post) {
    return {
      title: 'Post Not Found',
    };
  }

  return {
    title: `${post.title} | Blog | Dulaj Nawodya`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: Props) {
  const resolvedParams = await params;
  const post = await getPostBySlug(resolvedParams.slug);

  if (!post) {
    notFound();
  }

  return (
    <main className={styles.wrapper}>
      <article className={`${styles.container} max-width-container`}>
        {/* Breadcrumb */}
        <div className={styles.breadcrumb}>
          <Link href="/blog" className={styles.backLink}>
            <Icon name="arrow_back" size={18} />
            Back to Articles
          </Link>
        </div>

        {/* Header */}
        <header className={styles.header}>
          <div className={styles.metaRow}>
            <span>
              {new Date(post.publishedAt).toLocaleDateString()}
            </span>

            <span>•</span>

            <span>
              {Math.max(
                1,
                Math.ceil((post.body?.length || 0) / 5)
              )}{' '}
              min read
            </span>
          </div>

          <h1 className={styles.title}>{post.title}</h1>

          {post.tags?.length > 0 && (
            <div className={styles.tagRow}>
              {post.tags.map((tag: string) => (
                <span key={tag} className={styles.tag}>
                  {tag}
                </span>
              ))}
            </div>
          )}
        </header>

        {/* Cover Image */}
        {post.coverImage && (
          <div className={styles.mainImageContainer}>
            <Image
              src={urlFor(post.coverImage).width(1400).url()}
              alt={post.title}
              className={styles.articleImage}
              fill
              priority
              sizes="(max-width:840px) 100vw, 800px"
            />
          </div>
        )}

        {/* Article */}
        <div className={styles.contentGrid}>
          <div className={styles.bodyContent}>
            <div className={styles.htmlContent}>
              <PortableText value={post.body} />
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className={styles.postFooter}>
          <hr className={styles.divider} />

          <Link href="/blog" className={styles.footerBackLink}>
            <Icon name="arrow_back" size={18} />
            Back to all articles
          </Link>
        </footer>
      </article>
    </main>
  );
}