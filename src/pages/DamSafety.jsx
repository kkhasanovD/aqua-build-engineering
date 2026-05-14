import { AlertTriangle, Gauge, ListChecks, ScanLine, ShieldAlert, Waves } from 'lucide-react';
import { Reveal, CTA, useI18n } from '../shared.jsx';

export default function DamSafety() {
  const { lang, t } = useI18n();
  const hero = t.pageHero.safety;
  const text = {
    en: [['Crack monitoring', 'Movement tracking, visual classification and inspection response plans.'], ['Water pressure control', 'Piezometer networks, uplift thresholds and seepage action levels.'], ['Seismic analysis', 'Dynamic stability checks for earthworks, concrete and building structures.'], ['Risk management', 'Failure mode screening, design decisions and portfolio risk registers.'], ['Emergency planning', 'Inundation mapping, evacuation logic and authority coordination.'], ['Inspection systems', 'Field checklists, drone routes, defect history and maintenance planning.']],
    uz: [['Yoriqlar monitoringi', 'Siljish nazorati, vizual tasnif va inspeksiya javob rejalari.'], ['Suv bosimini nazorat qilish', 'Pyezometr tarmoqlari, ko‘tarilish bosimi chegaralari va sizot suvi darajalari.'], ['Seysmik tahlil', 'Yer ishlari, beton va bino konstruksiyalari uchun dinamik barqarorlik tekshiruvlari.'], ['Xavfni boshqarish', 'Nosozlik rejimlari, loyiha qarorlari va xavf reyestrlari.'], ['Favqulodda rejalashtirish', 'Suv bosish xaritalari, evakuatsiya mantiqi va idoralar bilan muvofiqlashtirish.'], ['Inspeksiya tizimlari', 'Maydon tekshiruvlari, dron marshrutlari, nuqson tarixi va texnik xizmat rejasi.']],
    ru: [['Мониторинг трещин', 'Контроль перемещений, визуальная классификация и планы реагирования.'], ['Контроль давления воды', 'Пьезометры, пороги подъёмного давления и уровни фильтрации.'], ['Сейсмический анализ', 'Динамическая проверка земляных работ, бетона и конструкций зданий.'], ['Управление рисками', 'Сценарии отказов, проектные решения и реестры рисков.'], ['Аварийное планирование', 'Карты затопления, логика эвакуации и координация с органами.'], ['Системы инспекции', 'Полевые чек-листы, маршруты дронов, история дефектов и планы обслуживания.']],
  }[lang];
  const icons = [ScanLine, Gauge, Waves, ShieldAlert, AlertTriangle, ListChecks];
  const items = text.map(([title, body], index) => [icons[index], title, body]);
  return (
    <div className="page">
      <section className="page-hero safety-hero">
        <Reveal>
          <span className="eyebrow">{hero[0]}</span>
          <h1>{hero[1]}</h1>
          <p>{hero[2]}</p>
        </Reveal>
      </section>
      <section className="section safety-grid">
        {items.map(([Icon, title, text]) => <Reveal className="safety-item" key={title}><Icon size={25} /><h2>{title}</h2><p>{text}</p></Reveal>)}
      </section>
      <CTA />
    </div>
  );
}
