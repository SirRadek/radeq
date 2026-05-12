import type { DemoPreviewId } from '../data/demoPreviews';
import AiAssistantPreview from './demo-previews/AiAssistantPreview';
import DataProcessingPreview from './demo-previews/DataProcessingPreview';
import DocumentConversionPreview from './demo-previews/DocumentConversionPreview';
import MaintenancePreview from './demo-previews/MaintenancePreview';
import SeoAuditPreview from './demo-previews/SeoAuditPreview';
import WorkflowPrototypePreview from './demo-previews/WorkflowPrototypePreview';

interface Props {
  id: DemoPreviewId;
  locale: 'cs' | 'en';
}

export default function DemoPreviewRegistry({ id, locale }: Props) {
  switch (id) {
    case 'seo-audit':
      return <SeoAuditPreview locale={locale} />;
    case 'workflow-prototype':
      return <WorkflowPrototypePreview locale={locale} />;
    case 'maintenance':
      return <MaintenancePreview locale={locale} />;
    case 'ai-assistant':
      return <AiAssistantPreview locale={locale} />;
    case 'data-processing':
      return <DataProcessingPreview locale={locale} />;
    case 'document-conversion':
      return <DocumentConversionPreview locale={locale} />;
  }
}
