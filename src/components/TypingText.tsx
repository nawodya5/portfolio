'use strict';
'use client';

import React, { useState, useEffect } from 'react';

export default function TypingText() {
  const words = ["Dulaj Nawodya", "Software Engineer", "Full-Stack Developer", "Cloud Practitioner"];
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const currentWord = words[currentWordIndex];

    const tick = () => {
      if (!isDeleting) {
        // Typing text
        const nextText = currentWord.substring(0, displayedText.length + 1);
        setDisplayedText(nextText);

        if (nextText === currentWord) {
          // Pause before deleting
          timer = setTimeout(() => {
            setIsDeleting(true);
          }, 2200);
          return;
        }
      } else {
        // Backspacing
        const nextText = currentWord.substring(0, displayedText.length - 1);
        setDisplayedText(nextText);

        if (nextText === '') {
          setIsDeleting(false);
          setCurrentWordIndex((prev) => (prev + 1) % words.length);
          return;
        }
      }

      const speed = isDeleting ? 40 : 90;
      timer = setTimeout(tick, speed);
    };

    timer = setTimeout(tick, 100);

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, currentWordIndex]);

  return (
    <span style={{ display: 'inline-block' }}>
      {displayedText}
      <span className="typing-cursor">|</span>
    </span>
  );
}
