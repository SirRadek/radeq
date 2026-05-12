interface Props {
  locale?: 'cs' | 'en';
}

const copy = {
  cs: {
    title: 'Předpřipravené třídění poptávky s viditelnými pravidly bez živého modelu.',
    chatAria: 'Konverzace asistenta',
    visitor: 'Návštěvník',
    visitorText: 'Potřebuji web, který vysvětlí služby a posbírá kvalifikované poptávky.',
    assistant: 'Asistent',
    assistantText: 'To lze zařadit jako servisní landing page s krátkým intake tokem.',
    guardrail: 'Ochrana',
    guardrailText: 'Ve veřejném chatu se nevyžadují soukromé dokumenty.',
  },
  en: {
    title: 'Canned request triage with visible guardrails and no live model call.',
    chatAria: 'Assistant conversation',
    visitor: 'Visitor',
    visitorText: 'Need a site that explains services and collects qualified requests.',
    assistant: 'Assistant',
    assistantText: 'I can classify that as a service landing page with a short intake flow.',
    guardrail: 'Guardrail',
    guardrailText: 'No private documents are requested in the public chat.',
  },
};

export default function AiAssistantPreview({ locale = 'en' }: Props) {
  const text = copy[locale];

  return (
    <div className="mini-site mini-site--assistant" data-demo-preview="ai-assistant">
      <header className="mini-site__header">
        <p>STATIC_ASSISTANT_V1</p>
        <h2>{text.title}</h2>
      </header>
      <div className="mini-chat" aria-label={text.chatAria}>
        <p>
          <span>{text.visitor}</span>
          {text.visitorText}
        </p>
        <p>
          <span>{text.assistant}</span>
          {text.assistantText}
        </p>
        <p>
          <span>{text.guardrail}</span>
          {text.guardrailText}
        </p>
      </div>
      <div className="mini-log">
        <p>intent = lead_qualification</p>
        <p>handoff.ready = true</p>
      </div>
    </div>
  );
}
