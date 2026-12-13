import type { Metadata } from 'next';
import { PageHead, Testimonials, WhatsButton } from '@/components/ui';
import { getSettings, getTestimonials } from '@/lib/data';

export const metadata: Metadata = { title: 'Depoimentos de clientes', alternates: { canonical: '/depoimentos' } };

export default async function Page() {
  const [s, items] = await Promise.all([getSettings(), getTestimonials()]);
  return (
    <>
      <PageHead title="Depoimentos" text="Avaliações de clientes atendidos." />
      <section className="section"><div className="wrap">
        {items.length ? <Testimonials items={items} /> : <p className="empty">Ainda não há avaliações publicadas.</p>}
        <p className="center"><WhatsButton whatsapp={s.whatsapp} label="Já é cliente? Envie sua avaliação" text="Olá! Quero avaliar o atendimento:" /></p>
      </div></section>
    </>
  );
}
