import type { Metadata } from 'next';
import { PageHead, ServiceDetail } from '@/components/ui';
import { getServices, getSettings } from '@/lib/data';

export const metadata: Metadata = { title: 'Serviços de ar-condicionado', description: 'Instalação, manutenção preventiva e corretiva, higienização, diagnóstico e reinstalação de ar-condicionado.', alternates: { canonical: '/servicos' } };

export default async function Page() {
  const [s, services] = await Promise.all([getSettings(), getServices()]);
  return (
    <>
      <PageHead title="Serviços" text="Soluções em climatização para residências e comércios." />
      {services.map((x, i) => (
        <section key={x.id} id={x.slug} className={`section${i % 2 ? ' tint' : ''}`}><div className="wrap"><h2>{x.title}</h2><ServiceDetail s={x} whatsapp={s.whatsapp} /></div></section>
      ))}
    </>
  );
}
