import { useTranslation } from 'react-i18next';
import PurchaseCta from '../PurchaseCta/PurchaseCta.jsx';
import styles from './ProductDemo.module.css';

const MEDIA_ROOT = '/media/lds-saas-starter';
const MP4_SRC = `${MEDIA_ROOT}/lds-saas-starter-demo-v1.0.0.mp4`;
const WEBM_SRC = `${MEDIA_ROOT}/lds-saas-starter-demo-v1.0.0.webm`;
const POSTER_SRC = `${MEDIA_ROOT}/lds-saas-starter-demo-v1.0.0-poster.png`;
const CAPTIONS_SRC = `${MEDIA_ROOT}/lds-saas-starter-demo-v1.0.0-pt-BR.vtt`;

function ProductDemo() {
  const { t, i18n } = useTranslation();
  const scenes = t('productDemo.summary.scenes', { returnObjects: true });
  const showPortugueseCaptionNote = i18n.resolvedLanguage === 'en';

  return (
    <section
      id="product-demo"
      className={styles.section}
      aria-labelledby="product-demo-title"
    >
      <div className={`container ${styles.inner}`}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>{t('productDemo.eyebrow')}</p>
          <h2 id="product-demo-title" className={styles.title}>
            {t('productDemo.title')}
          </h2>
          <p className={styles.intro}>{t('productDemo.intro')}</p>
          {showPortugueseCaptionNote && (
            <p className={styles.captionNote}>{t('productDemo.captionNote')}</p>
          )}
        </header>

        <div className={styles.playerFrame}>
          <video
            className={styles.video}
            controls
            playsInline
            preload="metadata"
            poster={POSTER_SRC}
            aria-label={t('productDemo.videoLabel')}
          >
            <source src={MP4_SRC} type="video/mp4" />
            <source src={WEBM_SRC} type="video/webm" />
            <track
              kind="captions"
              srcLang="pt-BR"
              label="Português"
              src={CAPTIONS_SRC}
            />
            {t('productDemo.fallback')}
          </video>
        </div>

        <div className={styles.footer}>
          <details className={styles.summary}>
            <summary>{t('productDemo.summary.title')}</summary>
            <ol className={styles.sceneList}>
              {scenes.map((scene) => (
                <li key={scene}>{scene}</li>
              ))}
            </ol>
          </details>

          <PurchaseCta
            className={styles.cta}
            labelKey="productDemo.cta"
          />
        </div>
      </div>
    </section>
  );
}

export default ProductDemo;
