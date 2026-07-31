import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { site } from '../../content/site.js';
import { siteConfig } from '../../config/siteConfig.js';
import styles from './PrivacyPolicy.module.css';

// Section keys rendered in order below. Each maps to a
// `privacy.sections.<key>` entry in src/locales/*.json. A section has a
// `title` and a `groups` array; each group may carry its own `title`
// (rendered as h3), an `intro`/`body` paragraph, an `items` list and a
// `note` — all optional and simply skipped when absent, so one section can
// hold several sub-topics (e.g. the different ways data is collected)
// without duplicating markup per case.
const SECTION_KEYS = [
  'whoWeAre',
  'dataCollected',
  'purposes',
  'legalBasis',
  'sharing',
  'internationalTransfers',
  'retention',
  'refundRevocation',
  'rights',
  'exerciseRights',
  'security',
  'cookies',
  'children',
  'communications',
  'changes',
  'contact',
];

// Sections whose first group additionally renders the brand's real
// domain/email as functional links, instead of plain translated text.
// 'email' renders only the mailto link, 'domain-email' also renders the
// site domain.
const CONTACT_LINK_TYPE = {
  whoWeAre: 'domain-email',
  exerciseRights: 'email',
  contact: 'domain-email',
};

function ContactLinks({ type }) {
  return (
    <ul className={styles.list}>
      {type === 'domain-email' && (
        <li>
          <a href={site.domain} className={styles.inlineLink}>
            {site.displayDomain}
          </a>
        </li>
      )}
      <li>
        <a href={`mailto:${siteConfig.contactEmail}`} className={styles.inlineLink}>
          {siteConfig.contactEmail}
        </a>
      </li>
    </ul>
  );
}

function PrivacyPolicy() {
  const { t } = useTranslation();
  const brand = site.brandName;

  // index.html ships a single, static <head> for the whole app (no
  // SSR/prerendering). Updating title/description/canonical here only
  // affects clients that execute JavaScript — search engine crawlers that
  // read the raw HTML response before running JS will still see the
  // landing page's metadata for this route. This is a known limitation;
  // fully solving it would require SSR, prerendering, or per-route static
  // HTML, which is out of scope for this change.
  useEffect(() => {
    const previousTitle = document.title;
    document.title = t('privacy.metaTitle', { brand });

    const descriptionTag = document.querySelector('meta[name="description"]');
    const previousDescription = descriptionTag?.getAttribute('content');
    if (descriptionTag) {
      descriptionTag.setAttribute('content', t('privacy.metaDescription', { brand }));
    }

    const canonicalTag = document.querySelector('link[rel="canonical"]');
    const previousCanonical = canonicalTag?.getAttribute('href');
    if (canonicalTag) {
      canonicalTag.setAttribute('href', `${site.domain.replace(/\/$/, '')}/privacy`);
    }

    return () => {
      document.title = previousTitle;
      if (descriptionTag && previousDescription) {
        descriptionTag.setAttribute('content', previousDescription);
      }
      if (canonicalTag && previousCanonical) {
        canonicalTag.setAttribute('href', previousCanonical);
      }
    };
  }, [t, brand]);

  return (
    <section className={styles.section} aria-labelledby="privacy-title">
      <div className={`container ${styles.wrapper}`}>
        <a href="/" className={styles.backLink}>
          {t('privacy.backToHome')}
        </a>

        <h1 id="privacy-title" className={styles.title}>
          {t('privacy.title')}
        </h1>

        <p className={styles.effectiveDate}>
          {t('privacy.effectiveDateLabel')}: {t('privacy.effectiveDate')}
        </p>

        <p className={styles.intro}>{t('privacy.intro', { brand })}</p>

        {SECTION_KEYS.map((key) => {
          const base = `privacy.sections.${key}`;
          const rawGroups = t(`${base}.groups`, { returnObjects: true, defaultValue: [] });
          const groupCount = Array.isArray(rawGroups) ? rawGroups.length : 0;
          const contactType = CONTACT_LINK_TYPE[key];

          return (
            <div key={key} className={styles.block}>
              <h2 className={styles.heading}>{t(`${base}.title`)}</h2>

              {Array.from({ length: groupCount }, (_, index) => {
                const groupBase = `${base}.groups.${index}`;
                const groupTitle = t(`${groupBase}.title`, { defaultValue: '' });
                const intro = t(`${groupBase}.intro`, { brand, defaultValue: '' });
                const body = t(`${groupBase}.body`, {
                  brand,
                  email: siteConfig.contactEmail,
                  defaultValue: '',
                });
                const note = t(`${groupBase}.note`, { brand, defaultValue: '' });
                const items = t(`${groupBase}.items`, { returnObjects: true, defaultValue: null });

                return (
                  <div key={index} className={styles.group}>
                    {groupTitle && <h3 className={styles.subheading}>{groupTitle}</h3>}
                    {intro && <p className={styles.paragraph}>{intro}</p>}
                    {body && <p className={styles.paragraph}>{body}</p>}

                    {Array.isArray(items) && items.length > 0 && (
                      <ul className={styles.list}>
                        {items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    )}

                    {contactType && index === 0 && <ContactLinks type={contactType} />}

                    {note && <p className={styles.note}>{note}</p>}
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default PrivacyPolicy;
