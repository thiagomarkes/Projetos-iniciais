import Link from 'next/link';
import { FaWhatsapp } from 'react-icons/fa6';
import { LuStar } from 'react-icons/lu';
import { ServiceIcon } from './icons';
import { lines, waLink } from '@/lib/util';
import type { Service, Testimonial } from '@/lib/types';

export function WhatsButton({ whatsapp, text, label = 'Solicitar orçamento pelo WhatsApp' }: { whatsapp: string; text?: string; label?: string }) {
  const href = waLink(whatsapp, text);
  return (
    <a className="btn btn-whats" href={href} {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
      <FaWhatsapp aria-hidden /> {label}
    </a>
  );
}

export function PageHead({ title, text }: { title: string; text: string }) {
  return (
    <section className="page-head"><div className="wrap"><h1>{title}</h1><p>{text}</p></div></section>
  );
}

export function ServiceCard({ s }: { s: Service }) {
  return (
    <article className="card reveal">
      <span className="icon"><ServiceIcon name={s.icon} /></span>
      <h3>{s.title}</h3>
      <p>{s.summary}</p>
      <Link className="more" href={`/servicos/${s.slug}`}>Saiba mais<span className="sr-only"> sobre {s.title}</span> →</Link>
    </article>
  );
}

export function ServiceDetail({ s, whatsapp }: { s: Service; whatsapp: string }) {
  return (
    <div className="split">
      <div className="media-box">
        {s.image_url ? <img src={s.image_url} alt={s.title} loading="lazy" /> : <span className="media-icon"><ServiceIcon name={s.icon} /></span>}
      </div>
      <div>
        <p>{s.description}</p>
        <ul className="checks">{lines(s.benefits).map((b) => <li key={b}>{b}</li>)}</ul>
        <div className="actions">
          <Link className="btn btn-primary" href={`/orcamento?servico=${encodeURIComponent(s.title)}`}>Solicitar orçamento</Link>
          <WhatsButton whatsapp={whatsapp} label="WhatsApp" text={`Olá! Gostaria de um orçamento para: ${s.title}.`} />
        </div>
      </div>
    </div>
  );
}

export function Testimonials({ items }: { items: Testimonial[] }) {
  return (
    <div className="grid">
      {items.map((t) => (
        <figure key={t.id} className="card reveal">
          <div className="stars" role="img" aria-label={`Nota ${t.rating} de 5`}>
            {[1, 2, 3, 4, 5].map((n) => <LuStar key={n} className={n <= t.rating ? 'on' : ''} aria-hidden />)}
          </div>
          <blockquote>{t.comment}</blockquote>
          <figcaption>
            {t.photo_url && <img src={t.photo_url} alt="" width={44} height={44} loading="lazy" />}
            <span><strong>{t.name}</strong><br />{t.review_date.split('-').reverse().join('/')}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
