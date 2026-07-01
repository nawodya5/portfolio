'use strict';

import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SmoothScroll from '@/components/SmoothScroll';

export const metadata: Metadata = {
  title: 'Dulaj Nawodya | Software Engineer Portfolio',
  description: 'Official portfolio of Dulaj Nawodya, a Software Engineer and Bachelor of ICT (Hons) graduate from the University of Colombo. Specializing in Frontend, Backend, Cloud & DevOps, and AI integrations.',
  keywords: ['Dulaj Nawodya', 'Software Developer', 'Web Developer', 'DevOps', 'AWS Cloud Practitioner', 'University of Colombo'],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', position: 'relative' }}>
        <SmoothScroll />
        
        {/* Sticky Header Nav */}
        <Navbar />
        
        {/* Main Content Area */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', width: '100%', position: 'relative', zIndex: 1 }}>
          {children}
        </div>
        
        {/* Shared Footer */}
        <Footer />
      </body>
    </html>
  );
}
