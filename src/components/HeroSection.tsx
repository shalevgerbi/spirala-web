import Image from "next/image";
import { whatsappLink } from "@/lib/site";
import styles from "./HeroSection.module.css";

const trustChips = [
  "תינוקות בגילאי 0-2",
  "קבוצה קטנה ויחס אישי",
  "גישה הוליסטית",
  "מושב בלב השרון",
];

export default function HeroSection() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.container}>
        <div className={styles.content}>
          <p className="eyebrow">ספירלה - התפתחות • שינה • הורות</p>

          <h1 id="hero-title" className={styles.title}>
            ליווי רגיש להתפתחות ולשינה של התינוק שלך
          </h1>

          <p className={styles.intro}>
            אני ספיר ג׳רבי, מדריכת התפתחות תינוקות בגילאי 0-2 ויועצת שינה
            בגישה הוליסטית. מאמינה שהתפתחות מיטבית מתחילה דרך משחק, תנועה
            וקשר בין הורה ותינוק.
          </p>

          <div className={styles.ctas}>
            <a
              className="btn btn-whatsapp"
              href={whatsappLink("היי, אשמח לשמוע פרטים על ספירלה")}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="לשיחה בוואטסאפ (נפתח בחלון חדש)"
            >
              לשיחה בוואטסאפ
            </a>
            <a className="btn btn-secondary" href="#services">
              לכל השירותים והסדנאות
            </a>
          </div>

          <ul className={styles.chips} aria-label="פרטים על ספירלה">
            {trustChips.map((chip) => (
              <li key={chip}>{chip}</li>
            ))}
          </ul>
        </div>

        <div className={styles.photoWrap}>
          <div className={styles.photoFrame}>
            <Image
              className={styles.photo}
              src="/sapir-2.jpg"
              alt="ספיר ג׳רבי משחקת עם תינוק - ספירלה"
              width={2525}
              height={3787}
              sizes="(max-width: 900px) 88vw, 440px"
              priority
            />
          </div>
          <p className={styles.photoBadge} aria-hidden="true">
            משחק • תנועה • קשר
          </p>
        </div>
      </div>
    </section>
  );
}
