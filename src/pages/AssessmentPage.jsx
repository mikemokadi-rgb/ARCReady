import AssessmentTool from '../AssessmentTool';
import { CTABand } from '../components/ui';
import { usePageMeta } from '../lib/helpers';

export function AssessmentPage() {
  usePageMeta(
    'Framework self-assessment | ARCReady',
    'A free gap analysis across ISO 27001, ISO 42001, NIST CSF, SOC 2, PCI DSS, GDPR, COSO, COBIT and SOX.',
    { path: '/assessment' }
  );
  return (
    <>
      <div className="assessment-page">
        <AssessmentTool />
      </div>
      <CTABand />
    </>
  );
}
