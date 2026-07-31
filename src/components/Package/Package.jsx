import { useTranslation } from 'react-i18next';
import styles from './Package.module.css';

function Package() {
  const { t } = useTranslation();
  const starterItems = t('package.starter.items', { returnObjects: true });
  const referenceAppItems = t('package.referenceApp.items', { returnObjects: true });

  return (
    <section id="package" className={styles.section} aria-labelledby="package-title">
      <div className="container">
        <h2 id="package-title" className={styles.title}>
          {t('package.title')}
        </h2>

        <div className={styles.grid}>
          <div>
            <h3 className={styles.groupTitle}>{t('package.starter.heading')}</h3>
            <p className={styles.groupBody}>{t('package.starter.body')}</p>
            <ul className={styles.list}>
              {starterItems.map((item) => (
                <li key={item} className={styles.listItem}>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className={styles.groupTitle}>{t('package.referenceApp.heading')}</h3>
            <p className={styles.groupBody}>{t('package.referenceApp.body')}</p>
            <ul className={styles.list}>
              {referenceAppItems.map((item) => (
                <li key={item} className={styles.listItem}>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className={styles.notice}>{t('package.notice')}</p>
      </div>
    </section>
  );
}

export default Package;
