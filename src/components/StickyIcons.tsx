"use client";

import { useEffect, useState } from "react";
import { INSTAGRAM_URL, WHATSAPP_URL } from "@/lib/site";
import styles from "./StickyIcons.module.css";

export default function StickyIcons() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => setIsVisible(window.scrollY > 300);
    toggleVisibility();
    window.addEventListener("scroll", toggleVisibility, { passive: true });
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  return (
    <div
      className={`${styles.stickyContainer} ${isVisible ? styles.visible : ""}`}
      aria-hidden={!isVisible}
    >
      <a
        className={`${styles.icon} ${styles.whatsapp}`}
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        title="צור קשר דרך וואטסאפ"
        aria-label="צור קשר דרך וואטסאפ (נפתח בחלון חדש)"
        tabIndex={isVisible ? 0 : -1}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path
            d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.5 2.6 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.3Z"
            fill="currentColor"
          />
        </svg>
      </a>

      <a
        className={`${styles.icon} ${styles.instagram}`}
        href={INSTAGRAM_URL}
        target="_blank"
        rel="noopener noreferrer"
        title="בקרו באינסטגרם"
        aria-label="לעמוד האינסטגרם של ספירלה (נפתח בחלון חדש)"
        tabIndex={isVisible ? 0 : -1}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
          focusable="false"
        >
          <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
          <circle cx="12" cy="12" r="4.2" />
          <circle cx="17.4" cy="6.6" r="0.6" fill="currentColor" stroke="none" />
        </svg>
      </a>
    </div>
  );
}
