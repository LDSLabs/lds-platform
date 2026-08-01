import { useTranslation } from 'react-i18next';
import PurchaseCta from '../PurchaseCta/PurchaseCta.jsx';
import { salesConfig } from '../../config/salesConfig.js';
import styles from './Pricing.module.css';

function Pricing() {
  const { t } = useTranslation();
  const items = t('pricing.items', { returnObjects: true });

  return (
    <section id="pricing" className={styles.section} aria-labelledby="pricing-title">
      <div className="container">
        <div className={styles.card}>
          <h2 id="pricing-title" className={styles.title}>
            {t('pricing.title')}
          </h2>

          <div className={styles.priceRow}>
            <span className={styles.price}>{t('pricing.price')}</span>
            <span className={styles.priceNote}>{t('pricing.priceNote')}</span>
          </div>

          <ul className={styles.list}>
            {items.map((item) => (
              <li key={item} className={styles.listItem}>
                {item}
              </li>
            ))}
          </ul>

          <PurchaseCta variant="primary" className={styles.cta} />

          {!salesConfig.salesEnabled && (
            <p className={styles.prelaunchNote}>{t('pricing.prelaunchNote')}</p>
          )}

          <p className={styles.note}>{t('pricing.note')}</p>
        </div>
      </div>
    </section>
  );
}

export default Pricing;
