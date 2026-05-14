import { Bot, Cpu, DatabaseZap, Plane, RadioTower, Satellite } from 'lucide-react';
import { Reveal, CTA, useI18n } from '../shared.jsx';

const icons = [Bot, Plane, Satellite, RadioTower, DatabaseZap, Cpu];

export default function Technologies() {
  const { t } = useI18n();
  const hero = t.pageHero.technologies;
  return (
    <div className="page">
      <section className="page-hero tech-hero">
        <Reveal>
          <span className="eyebrow">{hero[0]}</span>
          <h1>{hero[1]}</h1>
          <p>{hero[2]}</p>
        </Reveal>
      </section>
      <section className="section tech-grid">
        {t.techItems.map(([title, text], index) => {
          const Icon = icons[index];
          return <Reveal className="tech-card" key={title}><Icon size={24} /><h2>{title}</h2><p>{text}</p></Reveal>;
        })}
      </section>
      <section className="section chart-section">
        <Reveal>
          <h2>{t.chartTitle}</h2>
          <p>{t.chartText}</p>
        </Reveal>
        <Reveal className="chart-card">
          {[62, 78, 45, 88, 71, 94, 67].map((h, i) => <span key={i} style={{ height: `${h}%` }} />)}
        </Reveal>
      </section>
      <CTA />
    </div>
  );
}
