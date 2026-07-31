import LegalDocumentLayout from '../../components/LegalDocumentLayout/LegalDocumentLayout.jsx';

// Section keys rendered in order below. Each maps to a
// `terms.sections.<key>` entry in src/locales/*.json.
const SECTION_KEYS = [
  'whoWeAre',
  'scope',
  'product',
  'technicalRequirements',
  'purchasePayment',
  'founderOffer',
  'delivery',
  'founderLicense',
  'prohibitedUses',
  'updates',
  'support',
  'refundWithdrawal',
  'refundEffects',
  'buyerResponsibilities',
  'securityProduction',
  'thirdPartyComponents',
  'intellectualProperty',
  'availabilityChanges',
  'suspensionTermination',
  'liabilityLimitation',
  'privacySection',
  'communications',
  'changes',
  'governingLaw',
  'contact',
];

// Sections whose group at `groupIndex` additionally renders a functional
// link (contact links or the /privacy route), instead of plain text.
const SECTION_LINKS = {
  whoWeAre: { type: 'domain-email', groupIndex: 0 },
  support: { type: 'email', groupIndex: 3 },
  privacySection: { type: 'privacy-route', groupIndex: 0 },
  governingLaw: { type: 'email', groupIndex: 2 },
  contact: { type: 'domain-email', groupIndex: 0 },
};

function TermsOfUse() {
  return (
    <LegalDocumentLayout
      namespace="terms"
      path="/terms"
      sectionKeys={SECTION_KEYS}
      sectionLinks={SECTION_LINKS}
    />
  );
}

export default TermsOfUse;
