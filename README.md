# ספירלה - Spirala

אתר תדמית בעברית (RTL) של ספיר ג׳רבי - מדריכת התפתחות תינוקות בגילאי 0-2
ויועצת שינה בגישה הוליסטית. האתר מציג את סדנאות ההתפתחות, הפגישות
הפרטניות וייעוץ השינה, ומפנה ליצירת קשר בוואטסאפ, באינסטגרם ובדוא״ל.

בנוי ב-Next.js (App Router) עם TypeScript ו-CSS Modules.

## הרצה מקומית

```bash
npm install
npm run dev
```

האתר יעלה בכתובת http://localhost:3000

## בדיקות ובנייה

```bash
npm run lint
npm run build
npm run start   # הרצת גרסת הייצור אחרי build
```

## מבנה הפרויקט

- `src/app/page.tsx` - דף הבית (מחבר את כל המקטעים)
- `src/app/layout.tsx` - גופנים (Rubik ו-Assistant, עברית), מטא-דאטה ו-SEO
- `src/app/globals.css` - צבעי המותג, כפתורים משותפים והגדרות הנגישות
- `src/app/accessibility/page.tsx` - הצהרת נגישות
- `src/app/site-terms/page.tsx` - תקנון האתר ומדיניות פרטיות
- `src/components/` - רכיבי האתר, כל רכיב עם קובץ CSS Module משלו
- `src/lib/site.ts` - פרטי הקשר (וואטסאפ, אינסטגרם, דוא״ל) במקום אחד
- `public/` - תמונות ולוגו

## איפה עורכים תוכן

- **שירותים וסדנאות** (כותרות, תיאורים, יתרונות והודעות וואטסאפ):
  מערך `services` בקובץ `src/components/Services.tsx`
- **אודות ספיר**: `src/components/AboutMe.tsx`
- **כותרת ראשית ופתיח**: `src/components/HeroSection.tsx`
- **תמונות בגלריה**: `src/components/Gallery.tsx` (הקבצים עצמם ב-`public/`)
- **פרטי קשר**: `src/lib/site.ts` - שינוי שם מעדכן את כל האתר
- **צבעים ועיצוב כללי**: משתני ה-CSS בראש `src/app/globals.css`
- **טקסטים משפטיים**: `src/app/accessibility/page.tsx` ו-`src/app/site-terms/page.tsx`

## נגישות

האתר כולל קישור דילוג לתוכן, ניווט מקלדת עם הדגשת מיקוד, תוויות ARIA
בעברית, כיבוד `prefers-reduced-motion`, ותפריט נגישות צף (הגדלת טקסט,
גופן קריא, ניגודיות גבוהה, גווני אפור, עצירת אנימציות, הדגשת קישורים
והדגשת מיקוד מקלדת).
