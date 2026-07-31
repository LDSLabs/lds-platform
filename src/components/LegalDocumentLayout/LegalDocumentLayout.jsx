import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { site } from '../../content/site.js';
import { siteConfig } from '../../config/siteConfig.js';
import styles from './LegalDocumentLayout.module.css';

// Shared rendering shell for the site's legal documents (Privacy Policy,
// Terms of Use and Purchase). It holds no legal text of its own — every
// document is fully data-driven from `<namespace>.*` i18n keys.
//
// A section has a `title` and a `groups` array; each group may carry its
// own `title` (rendered as h3), an `intro`/`body` paragraph, an `items`
// list and a `note` — all optional and simply skipped when absent, so one
// section can hold several sub-topics without duplicating markup per case.

// `type`: 'domain-email' renders the site domain + a mailto link, 'email'
// renders only the mailto link, 'privacy-route' renders a link to /privacy.
function SectionLinks({ type }) {
  if (type === 'privacy-route') {
    return (
      <ul className={styles.list}>
        <li>
          <a href="/privacy" className={styles.inlineLink}>
            {site.displayDomain}/privacy
          </a>
        </li>
      </ul>
    );
  }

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

// `sectionLinks`: optional map of `sectionKey -> { type, groupIndex }`,
// rendering a SectionLinks block right after the group at `groupIndex`
// within that section.
function LegalDocumentLayout({ namespace, path, sectionKeys, sectionLinks = {} }) {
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
    document.title = t(`${namespace}.metaTitle`, { brand });

    const descriptionTag = document.querySelector('meta[name="description"]');
    const previousDescription = descriptionTag?.getAttribute('content');
    if (descriptionTag) {
      descriptionTag.setAttribute('content', t(`${namespace}.metaDescription`, { brand }));
    }

    const canonicalTag = document.querySelector('link[rel="canonical"]');
    const previousCanonical = canonicalTag?.getAttribute('href');
    if (canonicalTag) {
      canonicalTag.setAttribute('href', `${site.domain.replace(/\/$/, '')}${path}`);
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
  }, [t, brand, namespace, path]);

  // `intro` may be a single string (Privacy) or an array of paragraphs
  // (Terms). Re-fetched per-leaf below so {{brand}} interpolation applies
  // in both shapes.
  const rawIntro = t(`${namespace}.intro`, { returnObjects: true, defaultValue: '' });
  const introParagraphs = Array.isArray(rawIntro)
    ? rawIntro.map((_, index) => t(`${namespace}.intro.${index}`, { brand }))
    : [t(`${namespace}.intro`, { brand })];

  return (
    <section className={styles.section} aria-labelledby={`${namespace}-title`}>
      <div className={`container ${styles.wrapper}`}>
        <a href="/" className={styles.backLink}>
          {t(`${namespace}.backToHome`)}
        </a>

        <h1 id={`${namespace}-title`} className={styles.title}>
          {t(`${namespace}.title`)}
        </h1>

        <p className={styles.effectiveDate}>
          {t(`${namespace}.effectiveDateLabel`)}: {t(`${namespace}.effectiveDate`)}
        </p>

        {introParagraphs.map((paragraph) => (
          <p key={paragraph} className={styles.intro}>
            {paragraph}
          </p>
        ))}

        {sectionKeys.map((key) => {
          const base = `${namespace}.sections.${key}`;
          const rawGroups = t(`${base}.groups`, { returnObjects: true, defaultValue: [] });
          const groupCount = Array.isArray(rawGroups) ? rawGroups.length : 0;
          const linkConfig = sectionLinks[key];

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

                    {linkConfig && index === linkConfig.groupIndex && (
                      <SectionLinks type={linkConfig.type} />
                    )}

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

export default LegalDocumentLayout;
