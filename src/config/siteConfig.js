// Central, single-source-of-truth site configuration.
//
// Every value below that is currently `null` is an intentional placeholder:
// components must treat a `null` value as "not configured yet" and avoid
// rendering fake/broken links or pretending an integration exists (no
// `href="#"`, no fake success states, etc.). Fill these in before publishing.

export const siteConfig = {
  // Public brand name used across the header, footer and metadata.
  brandName: 'LDS Labs',

  // One-line description of the brand, independent of any single product.
  brandDescription:
    'LDS Labs creates developer products, starters, modules and tools designed to help software teams ship faster.',

  // Primary domain the site will be published on.
  domain: 'https://ldshome.com.br',

  // Real GitHub organization/repository URL.
  githubUrl: 'https://github.com/LDSLabs',

  // Real contact mailbox.
  contactEmail: 'contato@ldshome.com.br',

  // Hotmart checkout for the LDS SaaS Starter Founder License. Every
  // commercial CTA on the site (header, hero, pricing) reads from this
  // single value — no component should hardcode the URL directly.
  checkoutUrl: 'https://pay.hotmart.com/I106968388S',

  // Formspree endpoint used by the (currently removed) waitlist form.
  // Kept here, unused, since the Formspree project itself is still a live
  // external account/config this codebase doesn't own the lifecycle of.
  formEndpoint: 'https://formspree.io/f/xbdngdlq',

  // TODO(later): set to the analytics provider's site/property id once
  // analytics is approved and added. Not wired up to anything yet — no
  // analytics script is loaded in this version.
  analyticsId: null,

  // Path to the in-app Privacy Policy page (see src/pages/PrivacyPolicy).
  privacyUrl: '/privacy',

  // TODO(later): set once a real terms of service page exists. Leave
  // `null` to keep the footer's "Terms" item non-clickable.
  termsUrl: null,
};
