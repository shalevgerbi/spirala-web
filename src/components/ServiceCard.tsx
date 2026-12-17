import { whatsappLink } from "@/lib/site";
import styles from "./ServiceCard.module.css";

export interface Service {
  id: number;
  title: string;
  subtitle?: string;
  description: string;
  benefits: string[];
  buttonText: string;
  whatsappMessage: string;
  icon: string;
  featured?: boolean;
}

export default function ServiceCard({ service }: { service: Service }) {
  return (
    <article
      className={`${styles.card} ${service.featured ? styles.featured : ""}`}
      aria-labelledby={`service-${service.id}-title`}
    >
      <div className={styles.topRow}>
        <span className={styles.iconCircle} aria-hidden="true">
          {service.icon}
        </span>
        {service.featured && <span className={styles.badge}>סדנת התפתחות</span>}
      </div>

      <h3 id={`service-${service.id}-title`} className={styles.title}>
        {service.title}
      </h3>
      {service.subtitle && <p className={styles.subtitle}>{service.subtitle}</p>}

      <p className={styles.description}>{service.description}</p>

      {service.benefits.length > 0 && (
        <div className={styles.benefits}>
          <h4>מה תקבלי בשירות?</h4>
          <ul>
            {service.benefits.map((benefit) => (
              <li key={benefit}>{benefit}</li>
            ))}
          </ul>
        </div>
      )}

      <a
        className={styles.button}
        href={whatsappLink(service.whatsappMessage)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${service.buttonText} - ${service.title}, בוואטסאפ (נפתח בחלון חדש)`}
      >
        {service.buttonText}
        <span aria-hidden="true">←</span>
      </a>
    </article>
  );
}
