import React from 'react';
import { Mail, MapPin, Phone, Send, Share2 } from 'lucide-react';
import { Reveal, WorldMap, useI18n } from '../shared.jsx';

export default function Contact() {
  const { lang, t } = useI18n();
  const hero = t.pageHero.contact;
  const [sent, setSent] = React.useState(false);
  const copy = {
    en: {
      fields: ['Project name', 'Email', 'Service needed', 'Message'],
      placeholders: ['Reservoir, building or stadium name', 'you@company.com', 'Reservoir, architecture, BIM...', 'Describe the site, capacity, area or construction goal.'],
      success: 'Your request is ready. Our project team will contact you soon.',
      contacts: [['Offices', 'Tashkent, Samarkand, Dubai, Zurich'], ['Phone', '+998 71 204 77 33'], ['Email', 'projects@aquabuild.engineering'], ['Social', 'LinkedIn, YouTube, Instagram']],
    },
    uz: {
      fields: ['Loyiha nomi', 'Email', 'Kerakli xizmat', 'Xabar'],
      placeholders: ['Suv ombori, bino yoki stadion nomi', 'you@company.com', 'Suv ombori, arxitektura, BIM...', 'Maydon, sig‘im, hudud yoki qurilish maqsadini yozing.'],
      success: 'So‘rovingiz tayyor. Loyiha jamoamiz tez orada siz bilan bog‘lanadi.',
      contacts: [['Ofislar', 'Toshkent, Samarqand, Dubay, Syurix'], ['Telefon', '+998 71 204 77 33'], ['Email', 'projects@aquabuild.engineering'], ['Ijtimoiy tarmoqlar', 'LinkedIn, YouTube, Instagram']],
    },
    ru: {
      fields: ['Название проекта', 'Email', 'Нужная услуга', 'Сообщение'],
      placeholders: ['Название водохранилища, здания или стадиона', 'you@company.com', 'Водохранилище, архитектура, BIM...', 'Опишите участок, мощность, площадь или цель строительства.'],
      success: 'Заявка готова. Наша проектная команда скоро свяжется с вами.',
      contacts: [['Офисы', 'Ташкент, Самарканд, Дубай, Цюрих'], ['Телефон', '+998 71 204 77 33'], ['Email', 'projects@aquabuild.engineering'], ['Соцсети', 'LinkedIn, YouTube, Instagram']],
    },
  }[lang];
  return (
    <div className="page">
      <section className="page-hero contact-hero">
        <Reveal>
          <span className="eyebrow">{hero[0]}</span>
          <h1>{hero[1]}</h1>
          <p>{hero[2]}</p>
        </Reveal>
      </section>
      <section className="section contact-layout">
        <Reveal><WorldMap /></Reveal>
        <Reveal>
          <form className="form contact-form">
            <label>{copy.fields[0]}<input placeholder={copy.placeholders[0]} /></label>
            <label>{copy.fields[1]}<input type="email" placeholder={copy.placeholders[1]} /></label>
            <label>{copy.fields[2]}<input placeholder={copy.placeholders[2]} /></label>
            <label>{copy.fields[3]}<textarea placeholder={copy.placeholders[3]} /></label>
            <button type="button" className="primary" onClick={() => setSent(true)}>{t.actions.send} <Send size={17} /></button>
            {sent && <p className="form-success">{copy.success}</p>}
          </form>
        </Reveal>
      </section>
      <section className="section office-grid">
        {[
          [MapPin, copy.contacts[0][0], copy.contacts[0][1]],
          [Phone, copy.contacts[1][0], copy.contacts[1][1]],
          [Mail, copy.contacts[2][0], copy.contacts[2][1]],
          [Share2, copy.contacts[3][0], copy.contacts[3][1]],
        ].map(([Icon, title, text]) => <Reveal className="mini-card" key={title}><Icon size={23} /><strong>{title}</strong><span>{text}</span></Reveal>)}
      </section>
    </div>
  );
}
