import { defaultLocale, type Locale } from './locales';

export type ModuleId = 'blog-docs' | 'service-landing' | 'admin-dashboard' | 'eshop-offers';
export type EpochId = 'retro-1996' | 'modern' | 'cyber-2036' | 'industrial';
export type Complexity = 'lean' | 'balanced' | 'advanced';

export interface MatrixSelection {
  moduleId: ModuleId;
  epochId: EpochId;
}

export interface MatrixPreset {
  id: string;
  selection: MatrixSelection;
  title: string;
  headline: string;
  lead: string;
  summary: string;
  cta: string;
  complexity: Complexity;
  proofTag: string;
  proofPoints: {
    label: string;
    value: string;
  }[];
  preview: MatrixPreview;
  lifecycle: MatrixLifecycleCard[];
  design: {
    name: string;
    layout: 'directory' | 'editorial' | 'hud' | 'workboard';
    rhythm: string;
    details: string[];
  };
  tokens: {
    accent: string;
    accent2: string;
    surface: string;
    border: string;
    fontMode: string;
    motion: string;
    density: string;
  };
}

export interface MatrixPreview {
  urlLabel: string;
  eyebrow: string;
  title: string;
  body: string;
  primaryAction: string;
  secondaryAction: string;
  metrics: {
    label: string;
    value: string;
  }[];
  checks: string[];
  panels: {
    label: string;
    value: string;
  }[];
}

export interface MatrixLifecycleCard {
  title: string;
  body: string;
  items: string[];
}

export interface ModuleOption {
  id: ModuleId;
  label: string;
  benefit: string;
  proofTag: string;
}

export interface EpochOption {
  id: EpochId;
  label: string;
  benefit: string;
}

export type MatrixExampleModuleSlug = 'blog' | 'workflow' | 'admin' | 'eshop';
export type MatrixExampleStyleSlug =
  | 'hrave-retro'
  | 'cisty-moderni'
  | 'futuristicky'
  | 'robustni-pracovni'
  | 'playful-retro'
  | 'clean-modern'
  | 'future-facing'
  | 'robust-work';

export interface MatrixExampleRoute {
  locale: Locale;
  moduleId: ModuleId;
  epochId: EpochId;
  moduleSlug: MatrixExampleModuleSlug;
  styleSlug: MatrixExampleStyleSlug;
  path: string;
  preset: MatrixPreset;
}

type ModuleCopy = {
  label: string;
  benefit: string;
  proofTag: string;
  headline: string;
  lead: string;
  summary: string;
  cta: string;
  proofPoints: MatrixPreset['proofPoints'];
};

const matrixModuleSlugs: Record<ModuleId, MatrixExampleModuleSlug> = {
  'blog-docs': 'blog',
  'service-landing': 'workflow',
  'admin-dashboard': 'admin',
  'eshop-offers': 'eshop',
};

const matrixStyleSlugs: Record<Locale, Record<EpochId, MatrixExampleStyleSlug>> = {
  cs: {
    'retro-1996': 'hrave-retro',
    modern: 'cisty-moderni',
    'cyber-2036': 'futuristicky',
    industrial: 'robustni-pracovni',
  },
  en: {
    'retro-1996': 'playful-retro',
    modern: 'clean-modern',
    'cyber-2036': 'future-facing',
    industrial: 'robust-work',
  },
};

const moduleCopy: Record<Locale, Record<ModuleId, ModuleCopy>> = {
  cs: {
    'blog-docs': {
      label: 'Blog / poradna',
      benefit: 'Obsah, který lidé rychle pochopí.',
      proofTag: 'Clear content',
      headline: 'Obsahová část, kde lidé rychle najdou odpověď.',
      lead:
        'Návštěvník rychle najde odpověď, vyhledávač pochopí vztahy a tým nepřepisuje stejný obsah pořád dokola.',
      summary: 'Čitelný prostor pro články, návody a dlouhodobé vyhledávání.',
      cta: 'Postavit autoritu',
      proofPoints: [
        { label: 'Co návštěvník pochopí', value: 'Kam patří odpověď a proč má číst dál.' },
        { label: 'Co jde sledovat', value: 'Čtenost, prokliky a slabá místa obsahu.' },
        { label: 'Co klient dostane', value: 'Mapu témat, šablony článků a jasné popisky pro vyhledávání.' },
      ],
    },
    'service-landing': {
      label: 'Workflow / poptávkový tok',
      benefit: 'Ukázka cesty od zájmu po předání.',
      proofTag: 'Workflow',
      headline: 'Poptávkový tok, který vede návštěvníka od zájmu k dalšímu kroku.',
      lead:
        'Stránka ukazuje, jak může vypadat vedená cesta: první sdělení, výběr situace, formulář, potvrzení a předání poptávky správnému procesu.',
      summary:
        'Webový workflow s jasným sdělením, krátkým rozhodováním a návazností na správu poptávek.',
      cta: 'Projít workflow',
      proofPoints: [
        { label: 'Co návštěvník pochopí', value: 'Jaký krok má udělat a co se stane po odeslání.' },
        { label: 'Co jde sledovat', value: 'Průchod kroky, nejasná místa a kvalitu poptávky.' },
        { label: 'Co klient dostane', value: 'Strukturu toku, textové bloky a napojení na další správu.' },
      ],
    },
    'admin-dashboard': {
      label: 'Správa / admin',
      benefit: 'Rozhraní pro obsah, požadavky nebo provoz.',
      proofTag: 'Admin',
      headline: 'Admin rozhraní, které ukáže stav webu, obsahu nebo procesu bez chaosu.',
      lead:
        'Ukázka řeší správu záznamů, stavů, rolí a změn tak, aby tým věděl, co se má upravit, schválit nebo předat dál.',
      summary: 'Přehled pro obsah, data, automatizace a stav práce bez těžkopádného firemního softwaru.',
      cta: 'Navrhnout správu',
      proofPoints: [
        { label: 'Co uživatel pochopí', value: 'Kde je obsah, požadavek nebo proces a kdo má další krok.' },
        { label: 'Co jde sledovat', value: 'Stav záznamů, chyby automatizace a reakce týmu.' },
        { label: 'Co klient dostane', value: 'Přehled dat, pracovní pohledy, role a historii změn.' },
      ],
    },
    'eshop-offers': {
      label: 'E-shop / nabídka',
      benefit: 'Nabídka, která zkracuje rozhodnutí.',
      proofTag: 'Clear offer',
      headline: 'Produktová nabídka, která nezahlcuje výběrem a vede k jasné akci.',
      lead:
        'Struktura nabídky sníží tření: menší váhání, rychlejší porovnání a měřitelný signál nákupního záměru.',
      summary: 'Přehledná nabídka pro produkty, balíčky a objednávku s důrazem na rychlé rozhodnutí.',
      cta: 'Zpřesnit nabídku',
      proofPoints: [
        { label: 'Co návštěvník pochopí', value: 'Která volba odpovídá jeho situaci.' },
        { label: 'Co jde sledovat', value: 'Výběr variant, opuštění kroku a zájem o nákup.' },
        { label: 'Co klient dostane', value: 'Strukturu nabídky, objednávkový tok a důležitá měření.' },
      ],
    },
  },
  en: {
    'blog-docs': {
      label: 'Blog / guides',
      benefit: 'Content people understand quickly.',
      proofTag: 'Clear content',
      headline: 'A content base that does not burn authority on weak structure.',
      lead:
        'The visitor finds the answer fast, search engines understand the relationships, and the team stops rewriting the same content.',
      summary: 'A readable space for articles, guides, and durable search traffic.',
      cta: 'Build authority',
      proofPoints: [
        { label: 'What the visitor understands', value: 'Where the answer belongs and why they should keep reading.' },
        { label: 'What can be tracked', value: 'Read depth, internal clicks, and weak content points.' },
        { label: 'What the client gets', value: 'Topic map, article templates, and clear search snippets.' },
      ],
    },
    'service-landing': {
      label: 'Workflow / request flow',
      benefit: 'A guided path from interest to handoff.',
      proofTag: 'Workflow',
      headline: 'A request flow that guides visitors from interest to the next step.',
      lead:
        'The page shows a guided path: first message, situation choice, form, confirmation, and handoff into the right process.',
      summary: 'A web workflow with a clear message, short decision path, and connection to request management.',
      cta: 'Walk the flow',
      proofPoints: [
        { label: 'What the visitor understands', value: 'Which step to take and what happens after submission.' },
        { label: 'What can be tracked', value: 'Step progress, unclear points, and request quality.' },
        { label: 'What the client gets', value: 'Flow structure, copy blocks, and handoff connection.' },
      ],
    },
    'admin-dashboard': {
      label: 'Admin / management',
      benefit: 'An interface for content, requests, or operations.',
      proofTag: 'Admin',
      headline: 'An admin interface that shows website, content, or process status without chaos.',
      lead:
        'The preview handles records, states, roles, and changes so the team knows what to edit, approve, or hand off next.',
      summary: 'A management view for content, data, automation, and work status without heavy company software.',
      cta: 'Design admin',
      proofPoints: [
        { label: 'What the user understands', value: 'Where the content, request, or process stands and who owns the next step.' },
        { label: 'What can be tracked', value: 'Record states, automation errors, and team responses.' },
        { label: 'What the client gets', value: 'Data overview, work views, roles, and change history.' },
      ],
    },
    'eshop-offers': {
      label: 'Shop / offer',
      benefit: 'An offer that shortens the decision.',
      proofTag: 'Clear offer',
      headline: 'A product offer that reduces choice overload and leads to a clear action.',
      lead:
        'The offer structure lowers friction: less hesitation, faster comparison, and a measurable signal of buying interest.',
      summary: 'A clear offer for products, bundles, and ordering focused on faster decisions.',
      cta: 'Sharpen offer',
      proofPoints: [
        { label: 'What the visitor understands', value: 'Which option fits their situation.' },
        { label: 'What can be tracked', value: 'Variant choice, step abandonment, and buying interest.' },
        { label: 'What the client gets', value: 'Offer structure, ordering flow, and important measurements.' },
      ],
    },
  },
};

const modulePreview: Record<Locale, Record<ModuleId, MatrixPreview>> = {
  cs: {
    'blog-docs': {
      urlLabel: 'radeq.cz/poradna/struktura-obsahu',
      eyebrow: 'Obsahový audit',
      title: 'Poradna, která vede od dotazu k poptávce.',
      body: 'Ukázka řeší navigaci v tématech, čitelnost článku, interní odkazy a místa, kde se má čtenář posunout k dalšímu kroku.',
      primaryAction: 'Najít odpověď',
      secondaryAction: 'Zkontrolovat SEO',
      metrics: [
        { label: 'Čitelnost', value: 'Zpřesnit odpověď' },
        { label: 'Interní odkazy', value: 'Propojit témata' },
        { label: 'Slabá místa', value: 'Najít mezery' },
      ],
      checks: ['H1 a titulky', 'Struktura témat', 'Schema článku', 'CTA v obsahu'],
      panels: [
        { label: 'Obsahový cluster', value: 'Témata jsou propojená do navazující cesty.' },
        { label: 'Vyhledávání', value: 'Snippet odpovídá tomu, co zákazník opravdu hledá.' },
        { label: 'Další krok', value: 'Čtenář ví, kdy přejít z článku do kontaktu.' },
      ],
    },
    'service-landing': {
      urlLabel: 'radeq.cz/ukazky/workflow',
      eyebrow: 'Poptávkový tok',
      title: 'Workflow, který ukáže další krok a předá poptávku dál.',
      body: 'Preview ukazuje první obrazovku, volbu situace, formulář a předání tak, aby návštěvník věděl, co má dělat a tým věděl, co má řešit.',
      primaryAction: 'Projít tok',
      secondaryAction: 'Zobrazit kroky',
      metrics: [
        { label: 'Kvalita poptávky', value: 'Zpřesnit zadání' },
        { label: 'Průchod krokem', value: 'Usnadnit další krok' },
        { label: 'První dojem', value: 'Zrychlit pochopení' },
      ],
      checks: ['První sdělení', 'Volba situace', 'Formulář', 'Předání poptávky'],
      panels: [
        { label: 'Start toku', value: 'Návštěvník hned chápe, jakou cestu má zvolit.' },
        { label: 'Kvalita poptávky', value: 'Formulář sbírá údaje, které zkracují první domluvu.' },
        { label: 'Správa', value: 'Odeslání je připravené pro další práci a průběžné ladění.' },
      ],
    },
    'admin-dashboard': {
      urlLabel: 'radeq.cz/ukazky/admin',
      eyebrow: 'Správa obsahu',
      title: 'Admin UI, které drží obsah, požadavky a provoz na jednom místě.',
      body: 'Ukázka propojuje záznamy, stavy, automatizace a historii změn tak, aby správa nebyla roztroušená v tabulkách a zprávách.',
      primaryAction: 'Otevřít správu',
      secondaryAction: 'Zkontrolovat stavy',
      metrics: [
        { label: 'Stav záznamů', value: 'Zpřehlednit tok' },
        { label: 'Fronta úprav', value: 'Zkrátit čekání' },
        { label: 'Chyby automatizace', value: 'Odhalit výpadky' },
      ],
      checks: ['Datové stavy', 'Role a odpovědnost', 'Chybové události', 'Historie změn'],
      panels: [
        { label: 'Fronta správy', value: 'Každý záznam má stav, vlastníka a další krok.' },
        { label: 'Automatizace', value: 'Chyby jsou vidět dřív, než zastaví proces.' },
        { label: 'Historie', value: 'Změny jsou dohledatelné pro správu i předání.' },
      ],
    },
    'eshop-offers': {
      urlLabel: 'radeq.cz/nabidka/balicky',
      eyebrow: 'Porovnání variant',
      title: 'Nabídka, která pomůže vybrat bez zahlcení.',
      body: 'Preview ukazuje varianty, doporučení, filtr a košík tak, aby zákazník rychle poznal vhodnou volbu a provozovatel viděl slabá místa nákupu.',
      primaryAction: 'Vybrat balíček',
      secondaryAction: 'Porovnat varianty',
      metrics: [
        { label: 'Volba varianty', value: 'Zvýšit volbu varianty' },
        { label: 'Opuštění kroku', value: 'Snížit opuštění kroku' },
        { label: 'Dotazy před nákupem', value: 'Snížit dotazy před nákupem' },
      ],
      checks: ['Struktura variant', 'Cena a hodnota', 'Košík bez tření', 'Signály zájmu'],
      panels: [
        { label: 'Varianty', value: 'Balíčky jsou srovnatelné podle reálných rozhodovacích kritérií.' },
        { label: 'Nákupní tok', value: 'Každý krok má jasnou akci a minimum zbytečných polí.' },
        { label: 'Správa nabídky', value: 'Texty, ceny a měření lze dlouhodobě upravovat.' },
      ],
    },
  },
  en: {
    'blog-docs': {
      urlLabel: 'radeq.cz/en/guides/content-structure',
      eyebrow: 'Content audit',
      title: 'A guide hub that moves from question to request.',
      body: 'The preview checks topic navigation, article readability, internal links, and the points where a reader should move to the next step.',
      primaryAction: 'Find answer',
      secondaryAction: 'Check SEO',
      metrics: [
        { label: 'Readability', value: 'Clarify the answer' },
        { label: 'Internal links', value: 'Connect topics' },
        { label: 'Weak points', value: 'Find gaps' },
      ],
      checks: ['H1 and titles', 'Topic structure', 'Article schema', 'Content CTA'],
      panels: [
        { label: 'Content cluster', value: 'Topics connect into a follow-up path.' },
        { label: 'Search', value: 'The snippet matches what the customer is actually looking for.' },
        { label: 'Next step', value: 'The reader knows when to move from article to contact.' },
      ],
    },
    'service-landing': {
      urlLabel: 'radeq.cz/en/examples/workflow',
      eyebrow: 'Request flow',
      title: 'A workflow that shows the next step and hands the request forward.',
      body: 'The preview shows the first viewport, situation choice, form, and handoff so the visitor knows what to do and the team knows what to handle.',
      primaryAction: 'Walk flow',
      secondaryAction: 'View steps',
      metrics: [
        { label: 'Request quality', value: 'Clarify the brief' },
        { label: 'Step progress', value: 'Make the next step easier' },
        { label: 'First impression', value: 'Speed up understanding' },
      ],
      checks: ['First message', 'Situation choice', 'Form', 'Request handoff'],
      panels: [
        { label: 'Flow start', value: 'The visitor immediately understands which path to choose.' },
        { label: 'Request quality', value: 'The form collects details that shorten the first call.' },
        { label: 'Care', value: 'Submission is ready for follow-up work and ongoing tuning.' },
      ],
    },
    'admin-dashboard': {
      urlLabel: 'radeq.cz/en/examples/admin',
      eyebrow: 'Content admin',
      title: 'Admin UI that keeps content, requests, and operations in one place.',
      body: 'The preview connects records, states, automation, and change history so management does not live across scattered sheets and messages.',
      primaryAction: 'Open admin',
      secondaryAction: 'Check states',
      metrics: [
        { label: 'Record status', value: 'Clarify the flow' },
        { label: 'Edit queue', value: 'Reduce waiting' },
        { label: 'Automation errors', value: 'Reveal failures' },
      ],
      checks: ['Data states', 'Roles and ownership', 'Error events', 'Change history'],
      panels: [
        { label: 'Admin queue', value: 'Every record has a status, owner, and next step.' },
        { label: 'Automation', value: 'Errors are visible before they stop the process.' },
        { label: 'History', value: 'Changes can be traced for maintenance and handoff.' },
      ],
    },
    'eshop-offers': {
      urlLabel: 'radeq.cz/en/offer/packages',
      eyebrow: 'Variant comparison',
      title: 'An offer that helps people choose without overload.',
      body: 'The preview shows variants, recommendation, filter, and cart so customers can pick quickly and the owner can see weak purchase points.',
      primaryAction: 'Choose package',
      secondaryAction: 'Compare variants',
      metrics: [
        { label: 'Variant choice', value: 'Increase variant choice' },
        { label: 'Step abandonment', value: 'Reduce step abandonment' },
        { label: 'Pre-sale questions', value: 'Reduce pre-sale questions' },
      ],
      checks: ['Variant structure', 'Price and value', 'Frictionless cart', 'Intent signals'],
      panels: [
        { label: 'Variants', value: 'Packages can be compared by real decision criteria.' },
        { label: 'Purchase flow', value: 'Every step has a clear action and minimal unnecessary fields.' },
        { label: 'Offer care', value: 'Copy, pricing, and measurement can be improved over time.' },
      ],
    },
  },
};

const lifecycleCopy: Record<Locale, Record<ModuleId, MatrixLifecycleCard[]>> = {
  cs: {
    'blog-docs': [
      {
        title: 'Co kontrolujeme',
        body: 'Zda obsah odpovídá dotazům lidí i vyhledávačů.',
        items: ['struktura nadpisů', 'interní odkazy', 'schema a metadata'],
      },
      {
        title: 'Co se může zlepšit',
        body: 'Silnější tematické clustery a jasnější cesta z článku do kontaktu.',
        items: ['doplnění chybějících témat', 'lepší CTA', 'přepis slabých snippetů'],
      },
      {
        title: 'Proč je to důležité',
        body: 'Obsah má pracovat dlouhodobě, ne jen vyplnit blog.',
        items: ['lepší dohledatelnost', 'vyšší důvěra', 'méně opakovaných dotazů'],
      },
      {
        title: 'Dlouhodobá správa',
        body: 'Pravidelně se kontroluje výkon článků, nové dotazy a zastaralé části.',
        items: ['měsíční obsahový audit', 'údržba odkazů', 'aktualizace textů'],
      },
    ],
    'service-landing': [
      {
        title: 'Co kontrolujeme',
        body: 'První sdělení, kvalitu formuláře, měření a důvěryhodnost cesty k poptávce.',
        items: ['hero a CTA', 'lead formulář', 'rychlost a mobile'],
      },
      {
        title: 'Co se může zlepšit',
        body: 'Méně vágních tvrzení, lepší důkazy a kratší cesta ke kvalifikované poptávce.',
        items: ['konkrétnější copy', 'proof bloky', 'měření kliků'],
      },
      {
        title: 'Proč je to důležité',
        body: 'Web má šetřit čas na první domluvě a posílat jasnější poptávky.',
        items: ['méně špatných leadů', 'rychlejší rozhodnutí', 'lepší priorita práce'],
      },
      {
        title: 'Dlouhodobá správa',
        body: 'Po spuštění se ladí texty, formulář, měření a slabá místa podle reálných dat.',
        items: ['kontrola konverzí', 'úpravy formuláře', 'obsahové iterace'],
      },
    ],
    'admin-dashboard': [
      {
        title: 'Co kontrolujeme',
        body: 'Stavy dat, frontu práce, chyby automatizací a odpovědnost týmu.',
        items: ['stav záznamů', 'SLA fronta', 'audit změn'],
      },
      {
        title: 'Co se může zlepšit',
        body: 'Zkrácení ruční kontroly, jasnější priority a méně skrytých výpadků.',
        items: ['lepší filtry', 'upozornění', 'role vlastníků'],
      },
      {
        title: 'Proč je to důležité',
        body: 'Interní UI má chránit provoz před chaosem a zpožděním.',
        items: ['rychlejší reakce', 'méně ztracených úkolů', 'kontrola automatů'],
      },
      {
        title: 'Dlouhodobá správa',
        body: 'Dashboard se vyvíjí podle procesu, nových stavů a týmových pravidel.',
        items: ['údržba dat', 'revize workflow', 'report změn'],
      },
    ],
    'eshop-offers': [
      {
        title: 'Co kontrolujeme',
        body: 'Strukturu nabídky, porovnání variant, košík a signály nákupního záměru.',
        items: ['varianty a ceny', 'košík', 'měření opuštění'],
      },
      {
        title: 'Co se může zlepšit',
        body: 'Srozumitelnější balíčky, menší váhání a kratší objednávkový tok.',
        items: ['lepší popis hodnoty', 'doporučená volba', 'méně kroků'],
      },
      {
        title: 'Proč je to důležité',
        body: 'Nabídka má pomáhat vybrat, ne jen ukázat seznam možností.',
        items: ['rychlejší výběr', 'méně dotazů', 'vyšší důvěra'],
      },
      {
        title: 'Dlouhodobá správa',
        body: 'Nabídka se průběžně ladí podle dotazů, skladby objednávek a sezóny.',
        items: ['úpravy cen', 'test copy', 'kontrola konverzí'],
      },
    ],
  },
  en: {
    'blog-docs': [
      {
        title: 'What we check',
        body: 'Whether content answers real questions for people and search engines.',
        items: ['heading structure', 'internal links', 'schema and metadata'],
      },
      {
        title: 'What can improve',
        body: 'Stronger topic clusters and a clearer path from article to contact.',
        items: ['missing topics', 'better CTA', 'snippet rewrites'],
      },
      {
        title: 'Why it matters',
        body: 'Content should keep working over time, not just fill a blog.',
        items: ['better discovery', 'more trust', 'fewer repeated questions'],
      },
      {
        title: 'Long-term care',
        body: 'Article performance, new questions, and outdated sections are reviewed regularly.',
        items: ['monthly content audit', 'link care', 'copy updates'],
      },
    ],
    'service-landing': [
      {
        title: 'What we check',
        body: 'The first message, form quality, measurement, and trust in the request path.',
        items: ['hero and CTA', 'lead form', 'speed and mobile'],
      },
      {
        title: 'What can improve',
        body: 'Less vague copy, stronger proof, and a shorter path to a qualified request.',
        items: ['specific copy', 'proof blocks', 'click tracking'],
      },
      {
        title: 'Why it matters',
        body: 'The site should save time on the first call and send clearer requests.',
        items: ['fewer bad leads', 'faster decisions', 'better work priority'],
      },
      {
        title: 'Long-term care',
        body: 'After launch, copy, form fields, tracking, and weak points are tuned from real data.',
        items: ['conversion checks', 'form tuning', 'content iterations'],
      },
    ],
    'admin-dashboard': [
      {
        title: 'What we check',
        body: 'Data states, the work queue, automation errors, and team ownership.',
        items: ['record status', 'SLA queue', 'change audit'],
      },
      {
        title: 'What can improve',
        body: 'Less manual checking, clearer priority, and fewer hidden failures.',
        items: ['better filters', 'alerts', 'owner roles'],
      },
      {
        title: 'Why it matters',
        body: 'Internal UI should protect operations from chaos and delay.',
        items: ['faster response', 'fewer lost tasks', 'automation control'],
      },
      {
        title: 'Long-term care',
        body: 'The dashboard evolves with the process, new states, and team rules.',
        items: ['data upkeep', 'workflow review', 'change report'],
      },
    ],
    'eshop-offers': [
      {
        title: 'What we check',
        body: 'Offer structure, variant comparison, cart friction, and buying-intent signals.',
        items: ['variants and pricing', 'cart', 'abandonment tracking'],
      },
      {
        title: 'What can improve',
        body: 'Clearer packages, less hesitation, and a shorter order path.',
        items: ['better value copy', 'recommended option', 'fewer steps'],
      },
      {
        title: 'Why it matters',
        body: 'An offer should help people choose, not just list options.',
        items: ['faster selection', 'fewer questions', 'more trust'],
      },
      {
        title: 'Long-term care',
        body: 'The offer is tuned from questions, order mix, and seasonality.',
        items: ['pricing updates', 'A/B copy', 'conversion checks'],
      },
    ],
  },
};

const epochTokens: Record<EpochId, MatrixPreset['tokens']> = {
  'retro-1996': {
    accent: '#39ff14',
    accent2: '#f4f1de',
    surface: '#050505',
    border: '#39ff14',
    fontMode: 'mono',
    motion: 'terminal-snap',
    density: 'compact',
  },
  modern: {
    accent: '#d7ff44',
    accent2: '#8ee8ff',
    surface: '#101214',
    border: '#303840',
    fontMode: 'sans',
    motion: 'soft-shift',
    density: 'balanced',
  },
  'cyber-2036': {
    accent: '#00e5ff',
    accent2: '#b6ff3d',
    surface: '#081016',
    border: '#174957',
    fontMode: 'tech',
    motion: 'holo-shift',
    density: 'dense',
  },
  industrial: {
    accent: '#d7ff35',
    accent2: '#ffb020',
    surface: '#0a0b0c',
    border: '#2b332c',
    fontMode: 'industrial',
    motion: 'servo-lock',
    density: 'dense',
  },
};

const epochDesign: Record<Locale, Record<EpochId, MatrixPreset['design']>> = {
  cs: {
    'retro-1996': {
      name: 'Adresářový web s výraznou navigací',
      layout: 'directory',
      rhythm: 'Hodně jasných odkazů, tabulkové bloky, jednoduché sekce a rychlé rozhodování.',
      details: ['viditelná navigace', 'hranaté bloky', 'kontrastní výzva', 'minimum efektů'],
    },
    modern: {
      name: 'Vzdušná prezentační stránka',
      layout: 'editorial',
      rhythm: 'Velký prostor, silný úvod, klidné ukázky a obsah, který se dá pohodlně číst.',
      details: ['velká fotka nebo ukázka', 'krátké bloky', 'jemné přechody', 'čistý formulář'],
    },
    'cyber-2036': {
      name: 'Interaktivní systémová ukázka',
      layout: 'hud',
      rhythm: 'Web působí jako živý nástroj: linky, stavy, panely a pohyb, který něco vysvětluje.',
      details: ['živé linky', 'stavové panely', 'rychlé volby', 'animovaný průchod'],
    },
    industrial: {
      name: 'Pracovní provozní deska',
      layout: 'workboard',
      rhythm: 'Hutnější rozložení pro služby, data, procesy a nabídku, která má být čitelná i opakovaně.',
      details: ['procesní kroky', 'checklisty', 'přehled stavu', 'robustní kontrast'],
    },
  },
  en: {
    'retro-1996': {
      name: 'Directory-style website with bold navigation',
      layout: 'directory',
      rhythm: 'Clear links, table-like blocks, simple sections, and quick decisions.',
      details: ['visible navigation', 'square blocks', 'strong call to action', 'minimal effects'],
    },
    modern: {
      name: 'Airy presentation page',
      layout: 'editorial',
      rhythm: 'Generous space, strong opening, calm examples, and content that is easy to read.',
      details: ['large image or preview', 'short blocks', 'soft transitions', 'clean form'],
    },
    'cyber-2036': {
      name: 'Interactive systems demo',
      layout: 'hud',
      rhythm: 'The website feels like a live tool: routes, states, panels, and motion that explains meaning.',
      details: ['live routes', 'status panels', 'quick choices', 'animated walkthrough'],
    },
    industrial: {
      name: 'Operational workboard',
      layout: 'workboard',
      rhythm: 'Denser layout for services, data, process, and an offer people can scan repeatedly.',
      details: ['process steps', 'checklists', 'status overview', 'robust contrast'],
    },
  },
};

const complexityByEpoch: Record<EpochId, Complexity> = {
  'retro-1996': 'lean',
  modern: 'balanced',
  'cyber-2036': 'advanced',
  industrial: 'balanced',
};

const epochCopy: Record<Locale, EpochOption[]> = {
  cs: [
    { id: 'retro-1996', label: 'Hravě retro', benefit: 'Jako rychlý katalog s výraznými odkazy.' },
    { id: 'modern', label: 'Čistý moderní', benefit: 'Vzdušný web s velkým prostorem pro značku.' },
    { id: 'cyber-2036', label: 'Futuristický', benefit: 'Interaktivní ukázka s panely a pohybem.' },
    { id: 'industrial', label: 'Robustní pracovní', benefit: 'Hutnější rozložení pro procesy a data.' },
  ],
  en: [
    { id: 'retro-1996', label: 'Playful retro', benefit: 'A fast catalogue with bold links.' },
    { id: 'modern', label: 'Clean modern', benefit: 'An airy website with room for the brand.' },
    { id: 'cyber-2036', label: 'Future-facing', benefit: 'An interactive preview with panels and motion.' },
    { id: 'industrial', label: 'Robust work-focused', benefit: 'A denser layout for process and data.' },
  ],
};

export function buildMatrixPresets(locale: Locale = defaultLocale): MatrixPreset[] {
  const copy = moduleCopy[locale];

  return (Object.keys(copy) as ModuleId[]).flatMap((moduleId) =>
    (Object.keys(epochTokens) as EpochId[]).map((epochId) => ({
      id: `${moduleId}-${epochId}`,
      selection: { moduleId, epochId },
      title: copy[moduleId].label,
      headline: copy[moduleId].headline,
      lead: copy[moduleId].lead,
      summary: copy[moduleId].summary,
      cta: copy[moduleId].cta,
      complexity: complexityByEpoch[epochId],
      proofTag: copy[moduleId].proofTag,
      proofPoints: copy[moduleId].proofPoints,
      preview: modulePreview[locale][moduleId],
      lifecycle: lifecycleCopy[locale][moduleId],
      design: epochDesign[locale][epochId],
      tokens: epochTokens[epochId],
    })),
  );
}

export function getModuleOptions(locale: Locale = defaultLocale): ModuleOption[] {
  const copy = moduleCopy[locale];

  return (Object.keys(copy) as ModuleId[]).map((id) => ({
    id,
    label: copy[id].label,
    benefit: copy[id].benefit,
    proofTag: copy[id].proofTag,
  }));
}

export function getEpochOptions(locale: Locale = defaultLocale): EpochOption[] {
  return epochCopy[locale];
}

export function getMatrixExamplePath(selection: MatrixSelection, locale: Locale = defaultLocale): string {
  const moduleSlug = matrixModuleSlugs[selection.moduleId];
  const styleSlug = matrixStyleSlugs[locale][selection.epochId];
  const prefix = locale === 'cs' ? '/ukazky' : '/en/examples';

  return `${prefix}/${moduleSlug}/${styleSlug}`;
}

export function getMatrixExampleRoutes(locale: Locale = defaultLocale): MatrixExampleRoute[] {
  return buildMatrixPresets(locale).map((preset) => {
    const { moduleId, epochId } = preset.selection;

    return {
      locale,
      moduleId,
      epochId,
      moduleSlug: matrixModuleSlugs[moduleId],
      styleSlug: matrixStyleSlugs[locale][epochId],
      path: getMatrixExamplePath(preset.selection, locale),
      preset,
    };
  });
}

export function getMatrixExampleRouteBySlugs(
  locale: Locale,
  moduleSlug: MatrixExampleModuleSlug,
  styleSlug: MatrixExampleStyleSlug,
): MatrixExampleRoute | undefined {
  return getMatrixExampleRoutes(locale).find(
    (route) => route.moduleSlug === moduleSlug && route.styleSlug === styleSlug,
  );
}

export const matrixPresets = buildMatrixPresets(defaultLocale);
export const moduleOptions = getModuleOptions(defaultLocale);
export const epochOptions = getEpochOptions(defaultLocale);
