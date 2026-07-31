import { useTranslation } from 'react-i18next';
import styles from './Problem.module.css';

function Problem() {
  const { t } = useTranslation();
  const items = t('problem.items', { returnObjects: true });

  return (
    <section id="product" className={styles.section} aria-labelledby="problem-title">
      <div className="container">
        <h2 id="problem-title" className={styles.title}>
          {t('problem.title')}
        </h2>
        <p className={styles.intro}>{t('problem.intro')}</p>

        <ul className={styles.itemList} aria-label={t('problem.title')}>
          {items.map((item) => (
            <li key={item} className={styles.item}>
              {item}
            </li>
          ))}
        </ul>

        <p className={styles.message}>{t('problem.message')}</p>
      </div>
    </section>
  );
}

export default Problem;
