import { useTranslation } from 'react-i18next';
import styles from './Features.module.css';

function Features() {
  const { t } = useTranslation();
  const items = t('features.items', { returnObjects: true });

  return (
    <section id="features" className={styles.section} aria-labelledby="features-title">
      <div className="container">
        <h2 id="features-title" className={styles.title}>
          {t('features.title')}
        </h2>
        <p className={styles.subtitle}>{t('features.subtitle')}</p>

        <ul className={styles.grid}>
          {items.map((item) => (
            <li key={item.name} className={styles.card}>
              <h3 className={styles.cardTitle}>{item.name}</h3>
              <p className={styles.cardDescription}>{item.detail}</p>
            </li>
          ))}
        </ul>

        <p className={styles.note}>{t('features.note')}</p>
      </div>
    </section>
  );
}

export default Features;
