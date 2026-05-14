import { BriefcaseBusiness, GraduationCap, HardHat, Send } from 'lucide-react';
import { Reveal, CTA, setRoute, useI18n } from '../shared.jsx';

export default function Careers() {
  const { lang, t } = useI18n();
  const hero = t.pageHero.careers;
  const copy = {
    en: {
      jobs: [['Senior Civil Engineer', 'Tashkent / hybrid'], ['Architectural BIM Specialist', 'Samarkand / project-based'], ['Internship Program', 'Summer engineering cohort']],
      formTitle: 'Application form',
      formText: 'Share your discipline, project background and the type of technical work you want to grow into.',
      fields: ['Full name', 'Email', 'Role interest', 'Message'],
      placeholders: ['Name and surname', 'engineer@example.com', 'Architecture, BIM, hydrology...', 'Tell us about your strongest project.'],
    },
    uz: {
      jobs: [['Yetakchi qurilish muhandisi', 'Toshkent / gibrid'], ['Arxitektura BIM mutaxassisi', 'Samarqand / loyiha asosida'], ['Amaliyot dasturi', 'Yozgi muhandislik guruhi']],
      formTitle: 'Ariza shakli',
      formText: 'Yo‘nalishingiz, loyiha tajribangiz va qaysi texnik ishda rivojlanmoqchi ekaningizni yozing.',
      fields: ['To‘liq ism', 'Email', 'Qiziqayotgan lavozim', 'Xabar'],
      placeholders: ['Ism va familiya', 'engineer@example.com', 'Arxitektura, BIM, gidrologiya...', 'Eng kuchli loyihangiz haqida yozing.'],
    },
    ru: {
      jobs: [['Ведущий инженер-строитель', 'Ташкент / гибрид'], ['Архитектурный BIM-специалист', 'Самарканд / проектная работа'], ['Программа стажировки', 'Летняя инженерная группа']],
      formTitle: 'Форма заявки',
      formText: 'Расскажите о своей специализации, опыте проектов и направлении, в котором хотите расти.',
      fields: ['Полное имя', 'Email', 'Интересующая роль', 'Сообщение'],
      placeholders: ['Имя и фамилия', 'engineer@example.com', 'Архитектура, BIM, гидрология...', 'Расскажите о вашем сильном проекте.'],
    },
  }[lang];
  return (
    <div className="page">
      <section className="page-hero careers-hero">
        <Reveal>
          <span className="eyebrow">{hero[0]}</span>
          <h1>{hero[1]}</h1>
          <p>{hero[2]}</p>
        </Reveal>
      </section>
      <section className="section job-list">
        {[
          [HardHat, copy.jobs[0][0], copy.jobs[0][1]],
          [BriefcaseBusiness, copy.jobs[1][0], copy.jobs[1][1]],
          [GraduationCap, copy.jobs[2][0], copy.jobs[2][1]],
        ].map(([Icon, title, place]) => <Reveal className="job-row" key={title}><Icon size={24} /><h2>{title}</h2><span>{place}</span><button onClick={() => setRoute('contact')}>{t.actions.apply}</button></Reveal>)}
      </section>
      <section className="section application-form">
        <Reveal>
          <h2>{copy.formTitle}</h2>
          <p>{copy.formText}</p>
        </Reveal>
        <Reveal>
          <form className="form">
            <label>{copy.fields[0]}<input placeholder={copy.placeholders[0]} /></label>
            <label>{copy.fields[1]}<input type="email" placeholder={copy.placeholders[1]} /></label>
            <label>{copy.fields[2]}<input placeholder={copy.placeholders[2]} /></label>
            <label>{copy.fields[3]}<textarea placeholder={copy.placeholders[3]} /></label>
            <button type="button" className="primary" onClick={() => setRoute('contact')}>{t.actions.apply} <Send size={17} /></button>
          </form>
        </Reveal>
      </section>
      <CTA />
    </div>
  );
}
