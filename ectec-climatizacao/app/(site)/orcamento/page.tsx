import type { Metadata } from 'next';
import { QuoteForm } from '@/components/QuoteForm';
import { PageHead } from '@/components/ui';
import { getServices, getSettings } from '@/lib/data';

export const metadata: Metadata = { title: 'Solicitar orçamento', description: 'Peça um orçamento de instalação ou manutenção de ar-condicionado.', alternates: { canonical: '/orcamento' } };

export default async function Page({ searchParams }: { searchParams: Promise<{ servico?: string }> }) {
  const [{ servico }, s, services] = await Promise.all([searchParams, getSettings(), getServices()]);
  return (
    <>
      <PageHead title="Solicitar orçamento" text="Quanto mais detalhes, mais precisa será a resposta." />
      <section className="section tint"><div className="wrap narrow">
        <QuoteForm services={services.map((x) => x.title)} whatsapp={s.whatsapp} email={s.email} initialService={servico ?? ''} />
      </div></section>
    </>
  );
}
