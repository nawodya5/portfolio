'use strict';

import React from 'react';
import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`${styles.container} max-width-container`}>
        <div className={styles.topSection}>
          <div className={styles.brandInfo}>
            <Link href="/" className={styles.brandName}>
              DULAJ<span className={styles.logoDot}>.</span>
            </Link>
            <p className={styles.tagline}>
              Crafting production-grade software with modern web solutions and automated workflows.
            </p>
          </div>
          <div className={styles.linksGroup}>
            <h4 className={styles.groupTitle}>Links</h4>
            <ul className={styles.linksList}>
              <li><Link href="/#hero" className={styles.footerLink}>Home</Link></li>
              <li><Link href="/#projects" className={styles.footerLink}>Projects</Link></li>
              <li><Link href="/#skills" className={styles.footerLink}>Skills</Link></li>
              <li><Link href="/#about" className={styles.footerLink}>About Me</Link></li>
              <li><Link href="/#contact" className={styles.footerLink}>Contact</Link></li>
              <li><Link href="/blog" className={styles.footerLink}>Blog</Link></li>
            </ul>
          </div>
          <div className={styles.socialGroup}>
            <h4 className={styles.groupTitle}>Connect</h4>
            <div className={styles.socials}>
              <a href="https://github.com/nawodya5" target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="GitHub">
                GitHub
              </a>
              <a href="https://linkedin.com/in/dulajnawodya-4304431a1" target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="LinkedIn">
                LinkedIn
              </a>
              <a href="mailto:dulajnawodya5@gmail.com" className={styles.socialLink} aria-label="Email">
                Email
              </a>
            </div>
          </div>
        </div>

        <div className={styles.bottomSection}>
          <p className={styles.copyright}>
            &copy; {currentYear} Dulaj Nawodya. All rights reserved.
          </p>
          <p className={styles.credit}>
            Inspired by Dulaj Digital
          </p>
        </div>
      </div>
    </footer>
  );
}
