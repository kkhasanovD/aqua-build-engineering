import { BookOpenText, Newspaper, TestTube2 } from 'lucide-react';
import { Reveal, CTA, setRoute, useI18n } from '../shared.jsx';

export default function News() {
  const { lang, t } = useI18n();
  const hero = t.pageHero.news;
  const posts = {
    en: [['Project news', 'New intake tower design approved for a mountain reservoir', 'A staged construction approach reduced temporary works during the wet season.'], ['Research', 'How climate-adjusted flood scenarios change spillway geometry', 'Our hydrology group compares routing approaches used in public infrastructure reviews.'], ['Innovation', 'Drone inspection for concrete, facades and earthworks', 'Field imagery is connected directly to maintenance tasks and BIM elements.']],
    uz: [['Loyiha yangiligi', 'Tog‘ suv ombori uchun suv olish minorasi tasdiqlandi', 'Bosqichma-bosqich qurilish yondashuvi yomg‘ir mavsumida vaqtinchalik ishlarni kamaytirdi.'], ['Tadqiqot', 'Iqlim ssenariylari suv tashlagichni qanday o‘zgartiradi', 'Gidrologiya guruhimiz jamoat infratuzilmasida qo‘llanadigan hisob yondashuvlarini solishtiradi.'], ['Innovatsiya', 'Beton, fasad va yer ishlari uchun dron inspeksiyasi', 'Maydon tasvirlari to‘g‘ridan-to‘g‘ri BIM elementlari va xizmat vazifalariga ulanadi.']],
    ru: [['Новости проекта', 'Утверждена водозаборная башня для горного водохранилища', 'Поэтапное строительство уменьшило временные работы в сезон дождей.'], ['Исследование', 'Как паводковые сценарии меняют водосброс', 'Наша гидрологическая группа сравнивает расчётные подходы для общественной инфраструктуры.'], ['Инновации', 'Инспекция дроном для бетона, фасадов и земляных работ', 'Полевые изображения связываются напрямую с BIM-элементами и задачами обслуживания.']],
  }[lang];
  return (
    <div className="page">
      <section className="page-hero news-hero">
        <Reveal>
          <span className="eyebrow">{hero[0]}</span>
          <h1>{hero[1]}</h1>
          <p>{hero[2]}</p>
        </Reveal>
      </section>
      <section className="section blog-grid">
        {posts.map(([type, title, text], i) => {
          const Icon = [Newspaper, BookOpenText, TestTube2][i];
          return <Reveal className="blog-card" key={title}><Icon size={23} /><span>{type}</span><h2>{title}</h2><p>{text}</p><button onClick={() => setRoute('contact')}>{t.actions.read}</button></Reveal>;
        })}
      </section>
      <CTA />
    </div>
  );
}
