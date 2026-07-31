import { useTranslation } from 'react-i18next';
import styles from './Faq.module.css';

function Faq() {
  const { t } = useTranslation();
  const items = t('faq.items', { returnObjects: true });

  return (
    <section id="faq" className={styles.section} aria-labelledby="faq-title">
      <div className="container">
        <h2 id="faq-title" className={styles.title}>
          {t('faq.title')}
        </h2>

        <div className={styles.list}>
          {items.map((item) => (
            <details key={item.question} className={styles.item}>
              <summary className={styles.question}>{item.question}</summary>
              <p className={styles.answer}>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Faq;
