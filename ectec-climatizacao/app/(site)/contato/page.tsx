import type { Metadata } from 'next';
import { LuClock, LuMail, LuMapPin, LuPhone, LuRoute, LuUser } from 'react-icons/lu';
import { PageHead, WhatsButton } from '@/components/ui';
import { getSettings } from '@/lib/data';
import { telLink } from '@/lib/util';

export const metadata: Metadata = { title: 'Contato e localização', alternates: { canonical: '/contato' } };

export default async function Page() {
  const s = await getSettings();
  const place = encodeURIComponent(s.map_query || `${s.address}, ${s.city} - ${s.state}`);
  const info = [
    [LuUser, 'Responsável', s.owner_name], [LuPhone, 'Telefone', s.phone], [LuMail, 'E-mail', s.email],
    [LuMapPin, 'Endereço', `${s.address}\n${s.city} - ${s.state}`], [LuClock, 'Horário', s.hours], [LuRoute, 'Área de atendimento', s.service_area],
  ] as const;
  return (
    <>
      <PageHead title="Contato" text={`${s.company_name}: fale com a gente.`} />
      <section className="section"><div className="wrap split top">
        <div>
          <ul className="info">{info.map(([Icon, label, value]) => <li key={label}><span className="icon"><Icon aria-hidden /></span><div><strong>{label}</strong><p className="pre">{value}</p></div></li>)}</ul>
          <div className="actions">
            <a className="btn btn-primary" href={telLink(s.phone)}>Ligar</a>
            <WhatsButton whatsapp={s.whatsapp} label="WhatsApp" />
            <a className="btn btn-outline" href={`mailto:${s.email}`}>Enviar e-mail</a>
            <a className="btn btn-outline" target="_blank" rel="noopener noreferrer" href={`https://www.google.com/maps/dir/?api=1&destination=${place}`}>Traçar rota</a>
          </div>
        </div>
        <iframe className="map" title="Mapa da localização" loading="lazy" src={`https://www.google.com/maps?q=${place}&output=embed`} />
      </div></section>
    </>
  );
}
