import Image from "next/image";
import Link from "next/link";
import { EMAIL, EMAIL_URL, INSTAGRAM_URL, WHATSAPP_URL } from "@/lib/site";
import styles from "./Footer.module.css";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.brand}>
            <Image
              className={styles.logo}
              src="/spirala-logo.PNG"
              alt="ספירלה"
              width={526}
              height={204}
            />
            <p>ליווי מקצועי ורגיש לאימהות ותינוקות</p>
            <p className={styles.tagline}>התפתחות • שינה • הורות</p>
          </div>

          <nav className={styles.section} aria-label="ניווט בתחתית האתר">
            <h3>ניווט</h3>
            <ul>
              <li>
                <Link href="/#about">אודות</Link>
              </li>
              <li>
                <Link href="/#services">סדנאות והדרכות</Link>
              </li>
              <li>
                <Link href="/#contact">צור קשר</Link>
              </li>
            </ul>
          </nav>

          <div className={styles.section}>
            <h3>יצירת קשר</h3>
            <ul>
              <li>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                  וואטסאפ
                </a>
              </li>
              <li>
                <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
                  אינסטגרם
                </a>
              </li>
              <li>
                <a href={EMAIL_URL} dir="ltr" className={styles.email}>
                  {EMAIL}
                </a>
              </li>
            </ul>
          </div>

          <div className={styles.section}>
            <h3>מידע משפטי</h3>
            <ul>
              <li>
                <Link href="/site-terms">תקנון האתר</Link>
              </li>
              <li>
                <Link href="/accessibility">הצהרת נגישות</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>&copy; {currentYear} ספירלה. כל הזכויות שמורות.</p>
        </div>
      </div>
    </footer>
  );
}
