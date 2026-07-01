'use strict';
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Icon from '@/components/Icon';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <header className={styles.header}>
      <div className={`${styles.container} max-width-container`}>
        <div className={styles.logoArea}>
          <Link href="/" onClick={closeMenu} className={styles.logo}>
            <span className={styles.logoText}>DULAJ</span>
            <span className={styles.logoDot}>.</span>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className={styles.desktopNav}>
          <Link href="/#hero" className={styles.navLink}>Home</Link>
          <Link href="/#projects" className={styles.navLink}>Projects</Link>
          <Link href="/#skills" className={styles.navLink}>Skills</Link>
          <Link href="/#about" className={styles.navLink}>About</Link>
          <Link href="/#contact" className={styles.navLink}>Contact</Link>
          <Link href="/blog" className={`${styles.navLink} ${styles.blogBtn}`}>Blog</Link>
        </nav>

        {/* Mobile menu trigger button */}
        <button 
          className={styles.mobileTrigger} 
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <Icon name={isOpen ? 'close' : 'menu'} size={24} />
        </button>

        {/* Mobile Navigation Drawer */}
        <div className={`${styles.mobileDrawer} ${isOpen ? styles.drawerOpen : ''}`}>
          <nav className={styles.mobileNav}>
            <Link href="/#hero" onClick={closeMenu} className={styles.mobileNavLink}>Home</Link>
            <Link href="/#projects" onClick={closeMenu} className={styles.mobileNavLink}>Projects</Link>
            <Link href="/#skills" onClick={closeMenu} className={styles.mobileNavLink}>Skills</Link>
            <Link href="/#about" onClick={closeMenu} className={styles.mobileNavLink}>About</Link>
            <Link href="/#contact" onClick={closeMenu} className={styles.mobileNavLink}>Contact</Link>
            <Link href="/blog" onClick={closeMenu} className={`${styles.mobileNavLink} ${styles.mobileBlogLink}`}>Blog</Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
