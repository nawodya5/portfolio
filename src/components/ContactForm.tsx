'use strict';
'use client';

import React, { useState } from 'react';
import Icon from '@/components/Icon';
import styles from './ContactForm.module.css';

export default function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');

    // Simulate API request
    setTimeout(() => {
      setStatus('success');
      setName('');
      setEmail('');
      setMessage('');
      
      // Reset back to idle after 4 seconds
      setTimeout(() => {
        setStatus('idle');
      }, 4000);
    }, 1500);
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <h3 className={styles.formTitle}>Send a Message</h3>
      
      <div className={styles.field}>
        <label htmlFor="form-name" className={styles.label}>Name</label>
        <input
          id="form-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          placeholder="Your name"
          className={styles.input}
          disabled={status === 'sending'}
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="form-email" className={styles.label}>Email</label>
        <input
          id="form-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          placeholder="your.email@example.com"
          className={styles.input}
          disabled={status === 'sending'}
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="form-message" className={styles.label}>Message</label>
        <textarea
          id="form-message"
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
          placeholder="Tell me about your project..."
          className={styles.textarea}
          disabled={status === 'sending'}
        />
      </div>

      {status === 'success' && (
        <div className={styles.alertSuccess}>
          <Icon name="check_circle" size={18} />
          Thank you! Your message has been sent successfully.
        </div>
      )}

      {status === 'error' && (
        <div className={styles.alertError}>
          <Icon name="error" size={18} />
          Oops! Something went wrong. Please try again.
        </div>
      )}

      <button
        type="submit"
        disabled={status === 'sending'}
        className={`${styles.submitBtn} btn btn-primary`}
      >
        {status === 'sending' ? (
          <>
            Sending...
          </>
        ) : (
          <>
            Send Message
            <Icon name="send" size={18} />
          </>
        )}
      </button>
    </form>
  );
}
