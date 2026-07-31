import { useTranslation } from 'react-i18next';
import styles from './NotIncluded.module.css';

function NotIncluded() {
  const { t } = useTranslation();
  const items = t('notIncluded.items', { returnObjects: true });

  return (
    <section id="not-included" className={styles.section} aria-labelledby="not-included-title">
      <div className="container">
        <h2 id="not-included-title" className={styles.title}>
          {t('notIncluded.title')}
        </h2>
        <p className={styles.intro}>{t('notIncluded.intro')}</p>

        <ul className={styles.list}>
          {items.map((item) => (
            <li key={item} className={styles.listItem}>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default NotIncluded;
