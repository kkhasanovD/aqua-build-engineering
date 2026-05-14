import { DraftingCompass, Factory, Mountain, Radar, ScanSearch, Waves } from 'lucide-react';
import { Reveal, CTA, useContent, useI18n } from '../shared.jsx';

const items = [
  ['Dam engineering', 'Concrete, RCC, earthfill and composite dam concepts, stability checks, detailing and tender design.', DraftingCompass],
  ['Spillway design', 'Gated and ungated spillways, stilling basins, energy dissipation and hydraulic capacity verification.', Waves],
  ['Flood analysis', 'PMF, climate-adjusted inflows, routing studies, breach modelling and flood consequence mapping.', Radar],
  ['Reservoir planning', 'Storage-yield analysis, sediment management, intake levels, operation rules and water balance.', Mountain],
  ['Geotechnical engineering', 'Foundation treatment, seepage, slope stability, grouting, borrow areas and instrumentation.', ScanSearch],
  ['Construction supervision', 'Site QA, design clarifications, contractor method review and commissioning support.', Factory],
];

export default function Services() {
  const { t } = useI18n();
  const { services } = useContent();
  const hero = t.pageHero.services;
  const translated = services.map(([title, text], index) => [title, text, items[index]?.[2] || DraftingCompass]);
  return (
    <div className="page">
      <section className="page-hero service-hero">
        <Reveal>
          <span className="eyebrow">{hero[0]}</span>
          <h1>{hero[1]}</h1>
          <p>{hero[2]}</p>
        </Reveal>
      </section>
      <section className="section service-catalog">
        {translated.map(([title, text, Icon]) => (
          <Reveal className="catalog-row" key={title}>
            <Icon size={24} />
            <h2>{title}</h2>
            <p>{text}</p>
          </Reveal>
        ))}
      </section>
      <section className="section diagram-section">
        <Reveal>
          <span className="eyebrow">{t.workflow.eyebrow}</span>
          <h2>{t.workflow.title}</h2>
        </Reveal>
        <Reveal className="diagram">
          {t.workflow.steps.map((step) => <span key={step}>{step}</span>)}
        </Reveal>
      </section>
      <CTA />
    </div>
  );
}
