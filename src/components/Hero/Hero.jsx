import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import Button from '../Button/Button.jsx';
import Tag from '../Tag/Tag.jsx';
import { site } from '../../content/site.js';
import { siteConfig } from '../../config/siteConfig.js';
import { resolveHref } from '../../utils/routing.js';
import styles from './Hero.module.css';

// index.html ships a single, static <head> for the whole app (no
// SSR/prerendering), so this only updates the document seen by clients
// that execute JavaScript — crawlers reading the raw HTML response still
// see index.html's static (English) metadata. Mirrors the same
// known-limitation pattern used in PrivacyPolicy.jsx.
function useDocumentMeta(brand) {
  const { t, i18n } = useTranslation();

  useEffect(() => {
    document.title = t('meta.title');

    const setMeta = (selector, content) => {
      const tag = document.querySelector(selector);
      if (tag) tag.setAttribute('content', content);
    };

    setMeta('meta[name="description"]', t('meta.description'));
    setMeta('meta[name="keywords"]', t('meta.keywords'));
    setMeta('meta[property="og:title"]', t('meta.ogTitle'));
    setMeta('meta[property="og:description"]', t('meta.ogDescription'));
    setMeta('meta[name="twitter:title"]', t('meta.twitterTitle'));
    setMeta('meta[name="twitter:description"]', t('meta.twitterDescription'));
  }, [t, i18n.language, brand]);
}

function Hero() {
  const { t } = useTranslation();
  useDocumentMeta(site.brandName);

  return (
    <section id="top" className={styles.hero} aria-labelledby="hero-title">
      <div className={`container ${styles.inner}`}>
        <Tag tone="accent">{t('hero.eyebrow')}</Tag>

        <h1 id="hero-title" className={styles.title}>
          {t('hero.title')}
        </h1>

        <p className={styles.subtitle}>{t('hero.subtitle')}</p>

        <div className={styles.actions}>
          <Button href={resolveHref(siteConfig.checkoutUrl)} variant="primary">
            {t('hero.primaryCta')}
          </Button>
          <Button href={resolveHref('#features')} variant="secondary">
            {t('hero.secondaryCta')}
          </Button>
        </div>

        <p className={styles.versionNote}>{t('hero.versionNote')}</p>
      </div>
    </section>
  );
}

export default Hero;
