// Pre-launch safe mode.
//
// Sales are disabled by default and only turn on when the build is given
// an explicit, exact `VITE_SALES_ENABLED=true` *and* a checkout URL that
// passes validation below. Any missing, malformed, or merely
// "true-ish" value (`"TRUE"`, `"1"`, `"yes"`, undefined, ...) results in
// sales staying disabled — never the other way around. This is the single
// place that decision gets made; Header, Hero and Pricing all read the
// result from here instead of re-deriving it.
//
// VITE_* variables are public: Vite inlines them into the built bundle at
// build time. Neither of these is a secret, and no fallback/default
// checkout URL is kept in source — when sales are off, `checkoutUrl` is
// `null` and nothing renders a real href.

const CHECKOUT_HOSTNAME = 'pay.hotmart.com';

function isValidCheckoutUrl(rawUrl) {
  if (!rawUrl) return false;

  let url;
  try {
    url = new URL(rawUrl);
  } catch {
    return false;
  }

  if (url.protocol !== 'https:') return false;
  if (url.hostname !== CHECKOUT_HOSTNAME) return false;
  if (url.username || url.password) return false;
  if (!url.pathname || url.pathname === '/') return false;

  return true;
}

const requestedSalesEnabled = import.meta.env.VITE_SALES_ENABLED === 'true';
const configuredCheckoutUrl = import.meta.env.VITE_CHECKOUT_URL?.trim() ?? '';
const checkoutUrlValid = isValidCheckoutUrl(configuredCheckoutUrl);

// True only when both the flag and the URL are correct. A requested-but-
// invalid configuration is a misconfiguration, not a "half-enabled" state.
const salesConfigurationValid = requestedSalesEnabled && checkoutUrlValid;

if (requestedSalesEnabled && !checkoutUrlValid && import.meta.env.DEV) {
  // Dev-only diagnostic — never shown to visitors, never included in a
  // production build's console output.
  console.error(
    '[salesConfig] VITE_SALES_ENABLED is "true" but VITE_CHECKOUT_URL is missing or invalid ' +
      '(expected an https://pay.hotmart.com/... URL). Sales remain disabled.',
  );
}

export const salesConfig = {
  salesEnabled: salesConfigurationValid,
  checkoutUrl: salesConfigurationValid ? configuredCheckoutUrl : null,
  salesConfigurationValid,
};
