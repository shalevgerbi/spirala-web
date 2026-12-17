import Image from "next/image";
import styles from "./AboutMe.module.css";

export default function AboutMe() {
  return (
    <section className={styles.about} id="about" aria-labelledby="about-title">
      <div className={styles.container}>
        <div className={styles.photoWrap}>
          <div className={styles.mainPhoto}>
            <Image
              className={styles.photo}
              src="/sapir-46.jpg"
              alt="ספיר ג׳רבי - ספירלה"
              width={2416}
              height={3624}
              sizes="(max-width: 900px) 88vw, 420px"
            />
          </div>
          <div className={styles.smallPhoto}>
            <Image
              className={styles.photo}
              src="/sapir-6.jpg"
              alt="ספיר ג׳רבי מחזיקה בידיו של תינוק - ספירלה"
              width={2752}
              height={4128}
              sizes="(max-width: 900px) 42vw, 200px"
            />
          </div>
        </div>

        <div className={styles.content}>
          <p className="eyebrow">קצת עליי</p>
          <h2 id="about-title" className={styles.title}>
            נעים להכיר, אני ספיר ג׳רבי
          </h2>

          <ul className={styles.qualifications}>
            <li>מדריכת התפתחות תינוקות בגילאי 0-2</li>
            <li>
              יועצת שינה בגישה הוליסטית המשלבת הסתכלות על שינה, התפתחות
              וסביבה
            </li>
          </ul>

          <blockquote className={styles.belief}>
            <strong>מאמינה</strong> שהתפתחות מיטבית מתחילה דרך משחק, תנועה
            וקשר בין הורה ותינוק
          </blockquote>

          <div className={styles.philosophy}>
            <h3>מה זה ספירלה?</h3>
            <p>
              אני באה מתוך האמונה שכל ילד הוא עולם. הוא לא רק הדרך בה מחנכים
              אותו, רק האופן שבו הוא מתפתח או ישן, רק מערכת היחסים שלו עם
              הוריו.
            </p>
            <p>
              אני שואפת לראות כל ילד, כל תינוק - כמכלול. להתבונן עליו כך תוך
              הענקת חשיבות לכל המעגלים הסובבים אותו, כיוון שלהם חלק אינטגרלי
              ומשפיע בחייו.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
