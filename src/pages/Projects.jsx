import { MapPinned, Rotate3D } from 'lucide-react';
import { ProjectCard, Reveal, CTA, useContent, useI18n } from '../shared.jsx';

export default function Projects() {
  const { lang, t } = useI18n();
  const { projects } = useContent();
  const hero = t.pageHero.projects;
  const more = [
    {
      title: { en: 'Smart Water Management System', uz: 'Aqlli suv boshqaruvi tizimi', ru: 'Система умного управления водой' }[lang],
      country: { en: 'Morocco', uz: 'Marokash', ru: 'Марокко' }[lang],
      year: '2025',
      height: { en: '14 basins', uz: '14 havza', ru: '14 бассейнов' }[lang],
      volume: { en: 'GIS + sensors', uz: 'GIS + sensorlar', ru: 'GIS + датчики' }[lang],
      image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1600&q=80',
    },
    {
      title: { en: 'Flood Protection System', uz: 'Toshqindan himoya tizimi', ru: 'Система защиты от паводков' }[lang],
      country: { en: 'Netherlands', uz: 'Niderlandiya', ru: 'Нидерланды' }[lang],
      year: '2022',
      height: { en: '11 m', uz: '11 m', ru: '11 м' }[lang],
      volume: { en: 'Delta reach', uz: 'Delta hududi', ru: 'Участок дельты' }[lang],
      image: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1600&q=80',
    },
  ];
  const all = [...projects, ...more];
  const mapCopy = {
    en: {
      title: 'Portfolio locations',
      text: 'Reservoirs, public buildings and stadium programs coordinated across Uzbekistan and international reference projects.',
      pins: ['Tashkent', 'Samarkand', 'Bukhara', 'Chimgan', 'Fergana'],
    },
    uz: {
      title: 'Portfolio joylashuvi',
      text: 'Suv omborlari, jamoat binolari va stadion dasturlari O‘zbekiston bo‘ylab hamda xalqaro tajriba loyihalarida muvofiqlashtiriladi.',
      pins: ['Toshkent', 'Samarqand', 'Buxoro', 'Chimgan', 'Farg‘ona'],
    },
    ru: {
      title: 'География портфолио',
      text: 'Водохранилища, общественные здания и стадионы координируются по Узбекистану и международным референс-проектам.',
      pins: ['Ташкент', 'Самарканд', 'Бухара', 'Чимган', 'Фергана'],
    },
  }[lang];
  const mapPins = [
    [72, 92], [49, 150], [32, 146], [69, 70], [82, 118],
  ];
  return (
    <div className="page">
      <section className="page-hero projects-hero">
        <Reveal>
          <span className="eyebrow">{hero[0]}</span>
          <h1>{hero[1]}</h1>
          <p>{hero[2]}</p>
        </Reveal>
      </section>
      <section className="section project-showcase">
        {all.map((project) => <ProjectCard project={project} key={project.title} />)}
      </section>
      <section className="section two-column">
        <Reveal className="project-location-card">
          <div className="project-location-head">
            <MapPinned size={26} />
            <div>
              <h2>{mapCopy.title}</h2>
              <p>{mapCopy.text}</p>
            </div>
          </div>
          <div className="project-location-map" aria-label={mapCopy.title}>
            <svg viewBox="0 0 720 320" role="img">
              <defs>
                <linearGradient id="projectUzFill" x1="80" y1="70" x2="650" y2="260" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#C9E9F7" stopOpacity="0.92" />
                  <stop offset="0.52" stopColor="#5FB4D9" stopOpacity="0.62" />
                  <stop offset="1" stopColor="#1376A6" stopOpacity="0.76" />
                </linearGradient>
              </defs>
              <path className="uz-shadow" d="M44 170L88 142L148 148L178 124L246 134L286 104L356 116L392 96L462 104L500 78L556 96L602 80L674 118L646 152L694 176L642 202L588 190L548 218L488 208L454 238L384 230L344 258L280 238L238 250L188 216L130 222L96 196L48 202Z" />
              <path className="uz-shape project-uz-shape" d="M44 160L88 132L148 138L178 114L246 124L286 94L356 106L392 86L462 94L500 68L556 86L602 70L674 108L646 142L694 166L642 192L588 180L548 208L488 198L454 228L384 220L344 248L280 228L238 240L188 206L130 212L96 186L48 192Z" />
              <path className="uz-river" d="M100 177C186 156 248 174 326 154C410 132 472 137 548 116C590 104 630 103 674 116" />
              <path className="uz-route" d="M230 148C300 145 392 152 490 136C565 124 640 104 672 94" />
              <path className="uz-route route-secondary" d="M604 92C566 130 492 196 396 228" />
              {mapPins.map(([x, y], index) => (
                <g className="uz-city" transform={`translate(${x * 7.2} ${y})`} key={mapCopy.pins[index]}>
                  <circle className="city-pulse" r="18" />
                  <circle className="city-dot" r="7" />
                  <text x="16" y="4">{mapCopy.pins[index]}</text>
                </g>
              ))}
            </svg>
            <div className="project-map-stats">
              <span>5</span>
              <strong>{lang === 'ru' ? 'ключевых регионов' : lang === 'uz' ? 'asosiy hudud' : 'key regions'}</strong>
            </div>
          </div>
        </Reveal>
        <Reveal className="preview-3d">
          <Rotate3D size={28} />
          <h2>{t.projectPreview.title}</h2>
          <p>{t.projectPreview.text}</p>
        </Reveal>
      </section>
      <CTA />
    </div>
  );
}
