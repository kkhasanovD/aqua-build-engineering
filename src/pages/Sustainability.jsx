import { Leaf, Recycle, Sprout, SunMedium, ThermometerSun, Waves } from 'lucide-react';
import { Reveal, CTA, useI18n } from '../shared.jsx';

export default function Sustainability() {
  const { lang, t } = useI18n();
  const hero = t.pageHero.sustainability;
  const labels = {
    en: ['Ecology protection', 'Renewable energy', 'Water conservation', 'Climate adaptation', 'Sustainable engineering', 'Sediment and lifecycle strategy'],
    uz: ['Ekologiyani himoya qilish', 'Qayta tiklanuvchi energiya', 'Suvni tejash', 'Iqlimga moslashuv', 'Barqaror muhandislik', 'Cho‘kindi va hayot sikli strategiyasi'],
    ru: ['Защита экологии', 'Возобновляемая энергия', 'Экономия воды', 'Адаптация к климату', 'Устойчивое проектирование', 'Стратегия осадков и жизненного цикла'],
  }[lang];
  const body = {
    en: 'Measured criteria, mitigation actions and monitoring obligations are embedded in the design record.',
    uz: 'O‘lchov mezonlari, kamaytirish choralari va monitoring majburiyatlari loyiha hujjatlariga kiritiladi.',
    ru: 'Измеримые критерии, меры снижения воздействия и мониторинг включаются в проектную документацию.',
  }[lang];
  const icons = [Leaf, SunMedium, Waves, ThermometerSun, Sprout, Recycle];
  const items = labels.map((text, index) => [icons[index], text]);
  return (
    <div className="page">
      <section className="page-hero sustainability-hero">
        <Reveal>
          <span className="eyebrow">{hero[0]}</span>
          <h1>{hero[1]}</h1>
          <p>{hero[2]}</p>
        </Reveal>
      </section>
      <section className="section sustainability-list">
        {items.map(([Icon, text]) => <Reveal className="sustainability-row" key={text}><Icon size={24} /><span>{text}</span><p>{body}</p></Reveal>)}
      </section>
      <CTA />
    </div>
  );
}
