'use strict';

import React from 'react';
import Link from 'next/link';
import { getAllPosts } from '@/lib/blogService';
import Icon from '@/components/Icon';
import styles from './blog.module.css';

export const metadata = {
  title: 'Blog Articles | Dulaj Nawodya',
  description: 'Technical blog articles written by Dulaj Nawodya covering AWS cloud development, Blockchain integration, and artificial intelligence.',
};

export default async function BlogArchive() {
  const posts = await getAllPosts();

  return (
    <div className={styles.wrapper}>
      <div className={`${styles.container} max-width-container`}>
        <div className={styles.headerArea}>
          <span className={styles.kicker}>Developer Logs</span>
          <h1 className={styles.title}>Articles & Case Studies</h1>
          <p className={styles.subtitle}>
            Deep dives into cloud engineering, secure decentralization pipelines, and AI systems.
          </p>
        </div>

        {posts.length === 0 ? (
          <div className={styles.empty}>
            <p>No articles found. Add markdown files to <code>content/blog/</code> to publish.</p>
          </div>
        ) : (
          <div className={styles.grid}>
            {posts.map((post) => (
              <article key={post.slug.current} className={styles.card}>
                <div className={styles.cardContent}>
                  <div className={styles.metaRow}>
                    <span className={styles.date}>{new Date(post.publishedAt).toLocaleDateString()}</span>
                    <span className={styles.metaDivider}>•</span>
                    <span className={styles.readTime}>
                      {Math.ceil(post.excerpt.length / 100) || 5} min read
                    </span>
                  </div>
                  <h2 className={styles.postTitle}>
                    <Link href={`/blog/${post.slug.current}`} className={styles.titleLink}>
                      {post.title}
                    </Link>
                  </h2>
                  <p className={styles.description}>{post.excerpt}</p>
                  
                  <div className={styles.tagRow}>
                    {post.tags.map((tag) => (
                      <span key={tag} className={styles.tag}>{tag}</span>
                    ))}
                  </div>

                  <Link href={`/blog/${post.slug.current}`} className={styles.readMore}>
                    Read Article <Icon name="arrow_forward" size={16} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
