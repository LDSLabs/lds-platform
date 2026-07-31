import { useTranslation } from 'react-i18next';
import Button from '../Button/Button.jsx';
import { siteConfig } from '../../config/siteConfig.js';
import { resolveHref } from '../../utils/routing.js';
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

          <Button href={resolveHref(siteConfig.checkoutUrl)} variant="primary" className={styles.cta}>
            {t('pricing.cta')}
          </Button>

          <p className={styles.note}>{t('pricing.note')}</p>
        </div>
      </div>
    </section>
  );
}

export default Pricing;
