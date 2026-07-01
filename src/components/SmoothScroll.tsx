'use strict';
'use client';

import { useEffect } from 'react';

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

export default function SmoothScroll() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let targetY = window.scrollY;
    let currentY = window.scrollY;
    let rafId = 0;

    const maxScroll = () => document.documentElement.scrollHeight - window.innerHeight;

    const animate = () => {
      currentY += (targetY - currentY) * 0.12;

      if (Math.abs(targetY - currentY) < 0.5) {
        currentY = targetY;
        window.scrollTo(0, currentY);
        rafId = 0;
        return;
      }

      window.scrollTo(0, currentY);
      rafId = requestAnimationFrame(animate);
    };

    const start = () => {
      if (!rafId) {
        currentY = window.scrollY;
        rafId = requestAnimationFrame(animate);
      }
    };

    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey || event.metaKey || event.defaultPrevented) return;

      const active = document.activeElement;
      if (active instanceof HTMLElement) {
        const tagName = active.tagName.toLowerCase();
        if (tagName === 'textarea' || tagName === 'select' || active.isContentEditable) return;
      }

      const multiplier = event.deltaMode === WheelEvent.DOM_DELTA_LINE ? 18 : event.deltaMode === WheelEvent.DOM_DELTA_PAGE ? window.innerHeight : 1;
      targetY = clamp(targetY + event.deltaY * multiplier, 0, maxScroll());
      event.preventDefault();
      start();
    };

    const onKeyDown = (event: KeyboardEvent) => {
      const active = document.activeElement;
      if (active instanceof HTMLElement) {
        const tagName = active.tagName.toLowerCase();
        if (tagName === 'input' || tagName === 'textarea' || tagName === 'select' || active.isContentEditable) return;
      }

      const keyScroll: Record<string, number> = {
        ArrowDown: 90,
        ArrowUp: -90,
        PageDown: window.innerHeight * 0.85,
        PageUp: -window.innerHeight * 0.85,
        Space: event.shiftKey ? -window.innerHeight * 0.85 : window.innerHeight * 0.85,
        Home: -maxScroll(),
        End: maxScroll(),
      };

      if (!(event.key in keyScroll)) return;

      targetY = event.key === 'Home' ? 0 : event.key === 'End' ? maxScroll() : clamp(targetY + keyScroll[event.key], 0, maxScroll());
      event.preventDefault();
      start();
    };

    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.('a[href^="#"], a[href^="/#"]');
      if (!(link instanceof HTMLAnchorElement)) return;

      const hash = link.hash;
      if (!hash) return;

      const target = document.querySelector(hash);
      if (!(target instanceof HTMLElement)) return;

      event.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 64;
      targetY = clamp(top, 0, maxScroll());
      start();
      history.pushState(null, '', hash);
    };

    const syncTarget = () => {
      if (!rafId) {
        targetY = window.scrollY;
        currentY = window.scrollY;
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('scroll', syncTarget, { passive: true });
    document.addEventListener('click', onClick);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('scroll', syncTarget);
      document.removeEventListener('click', onClick);
    };
  }, []);

  return null;
}
