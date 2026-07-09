import React from 'react';
import styles from './Logo.module.css';

export function Logo({ className = '' }) {
  return (
    <a href="#home" className={`${styles.logo} ${className}`} aria-label="MediCare Home">
      <div className={styles.iconContainer}><svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={styles.crossIcon}
        >
          <path d="M19 12H5M12 19V5" />
        </svg>
      </div>
      <span className={styles.logoText}>
        Medi<span className={styles.accentText}>Care</span>
      </span>
    </a>
  );
}
