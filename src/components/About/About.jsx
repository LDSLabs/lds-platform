import { useTranslation } from 'react-i18next';
import { siteConfig } from '../../config/siteConfig.js';
import styles from './About.module.css';

function About() {
  const { t } = useTranslation();
  const paragraphs = t('about.paragraphs', { returnObjects: true });

  return (
    <section id="about" className={styles.section} aria-labelledby="about-title">
      <div className="container">
        <h2 id="about-title" className={styles.title}>
          {t('about.title')}
        </h2>

        {paragraphs.map((paragraph) => (
          <p key={paragraph} className={styles.paragraph}>
            {paragraph}
          </p>
        ))}

        <a href={`mailto:${siteConfig.contactEmail}`} className={styles.contactLink}>
          {siteConfig.contactEmail}
        </a>
      </div>
    </section>
  );
}

export default About;
