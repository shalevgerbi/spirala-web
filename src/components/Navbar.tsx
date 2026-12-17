"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type MouseEvent } from "react";
import { whatsappLink } from "@/lib/site";
import styles from "./Navbar.module.css";

const links = [
  { id: "about", label: "אודות" },
  { id: "services", label: "סדנאות והדרכות" },
  { id: "contact", label: "צור קשר" },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, []);

  const closeMenu = () => setIsMenuOpen(false);

  const handleLogoClick = (event: MouseEvent<HTMLAnchorElement>) => {
    closeMenu();
    if (pathname === "/") {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleSectionClick = (event: MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    closeMenu();
    if (pathname === "/") {
      event.preventDefault();
      document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className={styles.navbar}>
      <div className={styles.inner}>
        <Link
          href="/"
          className={styles.logoLink}
          aria-label="ספירלה - לדף הבית"
          onClick={handleLogoClick}
        >
          <Image
            className={styles.logo}
            src="/spirala-logo.PNG"
            alt="ספירלה"
            width={526}
            height={204}
            priority
          />
        </Link>

        <nav
          id="main-navigation"
          className={`${styles.links} ${isMenuOpen ? styles.linksOpen : ""}`}
          aria-label="ניווט ראשי"
        >
          {links.map(({ id, label }) => (
            <a
              key={id}
              href={pathname === "/" ? `#${id}` : `/#${id}`}
              onClick={(event) => handleSectionClick(event, id)}
            >
              {label}
            </a>
          ))}
        </nav>

        <div className={styles.actions}>
          <a
            className={styles.whatsappCta}
            href={whatsappLink("היי, אשמח לשמוע פרטים על ספירלה")}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="שליחת הודעה בוואטסאפ (נפתח בחלון חדש)"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path
                d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.5 2.6 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.3Z"
                fill="currentColor"
              />
            </svg>
            <span>וואטסאפ</span>
          </a>

          <button
            className={styles.menuButton}
            type="button"
            aria-label={isMenuOpen ? "סגירת תפריט" : "פתיחת תפריט"}
            aria-expanded={isMenuOpen}
            aria-controls="main-navigation"
            onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
