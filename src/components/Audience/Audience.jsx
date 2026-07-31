import { useTranslation } from 'react-i18next';
import styles from './Audience.module.css';

function Audience() {
  const { t } = useTranslation();
  const forItems = t('audience.forItems', { returnObjects: true });
  const notForItems = t('audience.notForItems', { returnObjects: true });

  return (
    <section id="audience" className={styles.section} aria-labelledby="audience-title">
      <div className="container">
        <h2 id="audience-title" className={styles.title}>
          {t('audience.title')}
        </h2>

        <div className={styles.grid}>
          <div>
            <h3 className={styles.groupTitle}>{t('audience.forTitle')}</h3>
            <ul className={styles.list}>
              {forItems.map((item) => (
                <li key={item} className={styles.listItem}>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className={styles.groupTitle}>{t('audience.notForTitle')}</h3>
            <ul className={styles.list}>
              {notForItems.map((item) => (
                <li key={item} className={styles.listItem}>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Audience;
