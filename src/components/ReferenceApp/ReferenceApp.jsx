import { useTranslation } from 'react-i18next';
import styles from './ReferenceApp.module.css';

function ReferenceApp() {
  const { t } = useTranslation();
  const items = t('referenceApp.items', { returnObjects: true });

  return (
    <section id="reference-app" className={styles.section} aria-labelledby="reference-app-title">
      <div className="container">
        <h2 id="reference-app-title" className={styles.title}>
          {t('referenceApp.title')}
        </h2>
        <p className={styles.intro}>{t('referenceApp.intro')}</p>

        <ul className={styles.itemList}>
          {items.map((item) => (
            <li key={item} className={styles.item}>
              {item}
            </li>
          ))}
        </ul>

        <p className={styles.message}>{t('referenceApp.message')}</p>
      </div>
    </section>
  );
}

export default ReferenceApp;
