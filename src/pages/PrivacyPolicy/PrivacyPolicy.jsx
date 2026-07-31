import LegalDocumentLayout from '../../components/LegalDocumentLayout/LegalDocumentLayout.jsx';

// Section keys rendered in order below. Each maps to a
// `privacy.sections.<key>` entry in src/locales/*.json.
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

// Sections whose group at `groupIndex` additionally renders the brand's
// real domain/email as functional links, instead of plain translated text.
const SECTION_LINKS = {
  whoWeAre: { type: 'domain-email', groupIndex: 0 },
  exerciseRights: { type: 'email', groupIndex: 0 },
  contact: { type: 'domain-email', groupIndex: 0 },
};

function PrivacyPolicy() {
  return (
    <LegalDocumentLayout
      namespace="privacy"
      path="/privacy"
      sectionKeys={SECTION_KEYS}
      sectionLinks={SECTION_LINKS}
    />
  );
}

export default PrivacyPolicy;
