import { Award, Building2, Clock3, Compass, UsersRound } from 'lucide-react';
import { Reveal, CTA, useI18n } from '../shared.jsx';

const timeline = [
  ['2008', 'Founded as a hydrology and geotechnical design studio for mountain reservoirs.'],
  ['2013', 'Delivered the first international RCC dam review and lender due-diligence package.'],
  ['2018', 'Opened digital delivery practice for BIM, GIS and sensor-integrated safety programs.'],
  ['2026', 'Operating across six regions with specialist teams for climate adaptation and dam safety.'],
];

export default function About() {
  const { lang, t } = useI18n();
  const hero = t.pageHero.about;
  const copy = {
    en: {
      mission: 'Mission and values',
      missionText: 'We design reservoirs, buildings and stadiums with one principle: every decision must be safe, buildable and clear for the client, contractor and city.',
      values: ['Evidence before opinion', 'Integrated engineering teams', 'Regulatory-grade documentation', 'Constructability from day one'],
      team: 'Engineering team',
      teamTitle: 'Architectural, hydraulic, structural and construction specialists working in one model.',
      certs: 'Certificates and international experience',
      certText: 'Quality systems, BIM delivery, environmental review capability and lender-facing technical reporting for water and building projects.',
      roles: ['Chief Civil Engineer', 'Architecture Lead', 'BIM Delivery Manager', 'Construction Consultant'],
    },
    uz: {
      mission: 'Missiya va qadriyatlar',
      missionText: 'Suv omborlari, binolar va stadionlarni bitta tamoyil bilan loyihalaymiz: har bir qaror xavfsiz, qurilishi mumkin va buyurtmachi uchun tushunarli bo‘lishi kerak.',
      values: ['Dalil fikrdan oldin', 'Yagona muhandislik jamoasi', 'Me’yoriy hujjatlar sifati', 'Qurilish imkoniyati birinchi kundan'],
      team: 'Muhandislik jamoasi',
      teamTitle: 'Arxitektura, gidrotexnika va qurilish jamoasi bitta BIM modelda ishlaydi.',
      certs: 'Sertifikatlar va xalqaro tajriba',
      certText: 'Sifat tizimlari, BIM yetkazib berish, ekologik tahlil va suv hamda bino loyihalari uchun texnik hisobotlar.',
      roles: ['Bosh qurilish muhandisi', 'Arxitektura rahbari', 'BIM yetkazib berish menejeri', 'Qurilish konsultanti'],
    },
    ru: {
      mission: 'Миссия и ценности',
      missionText: 'Мы проектируем водохранилища, здания и стадионы по одному принципу: каждое решение должно быть безопасным, реализуемым и понятным для клиента, подрядчика и города.',
      values: ['Сначала доказательства', 'Единая инженерная команда', 'Документация нормативного уровня', 'Строимость с первого дня'],
      team: 'Инженерная команда',
      teamTitle: 'Архитектура, гидротехника и строительство работают в одной BIM-модели.',
      certs: 'Сертификаты и международный опыт',
      certText: 'Системы качества, BIM-доставка, экологическая экспертиза и технические отчёты для водных и строительных проектов.',
      roles: ['Главный инженер', 'Руководитель архитектуры', 'BIM-менеджер', 'Консультант по строительству'],
    },
  }[lang];
  return (
    <div className="page">
      <section className="page-hero about-hero">
        <Reveal>
          <span className="eyebrow">{hero[0]}</span>
          <h1>{hero[1]}</h1>
          <p>{hero[2]}</p>
        </Reveal>
      </section>
      <section className="section two-column">
        <Reveal>
          <h2>{copy.mission}</h2>
          <p>{copy.missionText}</p>
        </Reveal>
        <div className="value-grid">
          {[
            [Compass, copy.values[0]],
            [UsersRound, copy.values[1]],
            [Award, copy.values[2]],
            [Building2, copy.values[3]],
          ].map(([Icon, text]) => <Reveal className="mini-card" key={text}><Icon size={22} /><span>{text}</span></Reveal>)}
        </div>
      </section>
      <section className="section team-band">
        <Reveal>
          <span className="eyebrow">{copy.team}</span>
          <h2>{copy.teamTitle}</h2>
        </Reveal>
        {copy.roles.map((role, index) => (
          <Reveal className="team-member" key={role}>
            <img src={`https://i.pravatar.cc/220?img=${index + 12}`} alt={`${role} portrait`} loading="lazy" />
            <strong>{role}</strong>
            <span>{['Dr. Elias Morgen', 'Nadia Karimova', 'Tomas Iversen', 'Amina Bekele'][index]}</span>
          </Reveal>
        ))}
      </section>
      <section className="section certs">
        <Reveal>
          <h2>{copy.certs}</h2>
          <p>{copy.certText}</p>
        </Reveal>
        <Reveal className="certificate-wall">
          {['ISO 9001 QA', 'ICOLD practice', 'FIDIC advisory', 'IFC E&S review', 'BIM Level 2'].map((item) => <span key={item}>{item}</span>)}
        </Reveal>
      </section>
      <section className="section timeline">
        {timeline.map(([year, text]) => (
          <Reveal className="timeline-item" key={year}>
            <Clock3 size={20} />
            <strong>{year}</strong>
            <p>{text}</p>
          </Reveal>
        ))}
      </section>
      <CTA />
    </div>
  );
}
