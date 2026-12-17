import Image from "next/image";
import styles from "./Gallery.module.css";

const photos = [
  {
    src: "/sapir-23.jpg",
    alt: "ספיר ג׳רבי נושאת תינוק במנשא ליד חלון - ספירלה",
    width: 2557,
    height: 3835,
  },
  {
    src: "/sapir-4.jpg",
    alt: "ספיר ג׳רבי משחקת עם תינוק - ספירלה",
    width: 2661,
    height: 3992,
  },
  {
    src: "/sapir-35.jpg",
    alt: "תינוק שוכב ומחזיק צעצוע - ספירלה",
    width: 4128,
    height: 2752,
  },
  {
    src: "/sapir-6.jpg",
    alt: "ספיר ג׳רבי מחזיקה בידיו של תינוק - ספירלה",
    width: 2752,
    height: 4128,
  },
];

export default function Gallery() {
  return (
    <section className={styles.gallery} aria-labelledby="gallery-title">
      <div className={styles.container}>
        <div className={styles.header}>
          <p className="eyebrow">מהמפגשים</p>
          <h2 id="gallery-title">רגעים של משחק, תנועה וקשר</h2>
        </div>

        <ul className={styles.strip}>
          {photos.map((photo) => (
            <li key={photo.src} className={styles.item}>
              <Image
                className={styles.photo}
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                sizes="(max-width: 640px) 46vw, (max-width: 1020px) 46vw, 280px"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
