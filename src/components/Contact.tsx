import { EMAIL, EMAIL_URL, INSTAGRAM_URL, whatsappLink } from "@/lib/site";
import styles from "./Contact.module.css";

export default function Contact() {
  return (
    <section className={styles.contact} id="contact" aria-labelledby="contact-title">
      <div className={styles.container}>
        <div className={styles.header}>
          <p className="eyebrow">יצירת קשר</p>
          <h2 id="contact-title">בואי נדבר</h2>
          <p>נשמח לשמוע ממך! אפשר לפנות בוואטסאפ, באינסטגרם או בדוא״ל.</p>
        </div>

        <ul className={styles.cards}>
          <li>
            <a
              className={`${styles.card} ${styles.whatsappCard}`}
              href={whatsappLink("היי, אשמח לשמוע פרטים על ספירלה")}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="שליחת הודעה בוואטסאפ (נפתח בחלון חדש)"
            >
              <span className={styles.iconCircle} aria-hidden="true">
                <svg viewBox="0 0 24 24" focusable="false">
                  <path
                    d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.5 2.6 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.3Z"
                    fill="currentColor"
                  />
                </svg>
              </span>
              <span className={styles.cardTitle}>וואטסאפ</span>
              <span className={styles.cardText}>לשליחת הודעה ולקבלת פרטים</span>
              <span className={styles.cardAction}>
                לשליחת הודעה <span aria-hidden="true">←</span>
              </span>
            </a>
          </li>

          <li>
            <a
              className={styles.card}
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="לעמוד האינסטגרם של ספירלה (נפתח בחלון חדש)"
            >
              <span className={`${styles.iconCircle} ${styles.instagramIcon}`} aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" focusable="false">
                  <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
                  <circle cx="12" cy="12" r="4.2" />
                  <circle cx="17.4" cy="6.6" r="0.6" fill="currentColor" stroke="none" />
                </svg>
              </span>
              <span className={styles.cardTitle}>אינסטגרם</span>
              <span className={styles.cardText} dir="ltr">
                @spirala_bysapir
              </span>
              <span className={styles.cardAction}>
                לעמוד האינסטגרם <span aria-hidden="true">←</span>
              </span>
            </a>
          </li>

          <li>
            <a className={styles.card} href={EMAIL_URL} aria-label={`שליחת דוא״ל לכתובת ${EMAIL}`}>
              <span className={`${styles.iconCircle} ${styles.emailIcon}`} aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" focusable="false">
                  <rect x="2.5" y="5" width="19" height="14" rx="2.5" />
                  <path d="m3.5 7 8.5 6 8.5-6" />
                </svg>
              </span>
              <span className={styles.cardTitle}>דוא״ל</span>
              <span className={styles.cardText} dir="ltr">
                {EMAIL}
              </span>
              <span className={styles.cardAction}>
                לשליחת דוא״ל <span aria-hidden="true">←</span>
              </span>
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
