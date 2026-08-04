import { useTranslation } from 'react-i18next';
import Button from '../Button/Button.jsx';
import { salesConfig } from '../../config/salesConfig.js';
import { resolveHref } from '../../utils/routing.js';

// Shared commercial CTA used by Header, Hero and Pricing — the only three
// buttons that start a purchase. Centralizes the enabled/disabled decision
// from salesConfig so none of the three re-derives it: when sales are
// enabled and the checkout URL passed validation, this renders a real
// same-tab link; otherwise it renders a disabled <button> that never
// carries the checkout URL and never accepts a click.
function PurchaseCta({
  variant = 'primary',
  className,
  onClick,
  labelKey = 'cta.buyLabel',
  disabledLabelKey = 'cta.disabledLabel',
}) {
  const { t } = useTranslation();

  if (salesConfig.salesEnabled && salesConfig.checkoutUrl) {
    return (
      <Button
        href={resolveHref(salesConfig.checkoutUrl)}
        variant={variant}
        className={className}
        onClick={onClick}
      >
        {t(labelKey)}
      </Button>
    );
  }

  return (
    <Button as="button" type="button" variant={variant} className={className} disabled>
      {t(disabledLabelKey)}
    </Button>
  );
}

export default PurchaseCta;
