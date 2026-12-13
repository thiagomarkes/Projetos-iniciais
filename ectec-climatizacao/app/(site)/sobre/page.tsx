import type { Metadata } from 'next';
import { PageHead } from '@/components/ui';
import { getSettings } from '@/lib/data';

export const metadata: Metadata = { title: 'Sobre a empresa', description: 'Nossa história, experiência e compromisso com qualidade e segurança.', alternates: { canonical: '/sobre' } };

export default async function Page() {
  const s = await getSettings();
  const blocks = [['Experiência no segmento', s.experience_text], ['Compromisso com a qualidade', s.quality_text], ['Segurança na execução', s.safety_text], ['Atendimento personalizado', s.care_text], ['Satisfação do cliente', s.satisfaction_text]];
  return (
    <>
      <PageHead title="Sobre a empresa" text={s.intro_text} />
      <section className="section"><div className="wrap narrow"><h2>Nossa história</h2><p className="pre">{s.history_text}</p></div></section>
      <section className="section tint"><div className="wrap narrow profile">
        {s.owner_photo_url && <img src={s.owner_photo_url} alt={s.owner_name} />}
        <div><h2>{s.owner_name}</h2><p className="pre">{s.owner_text}</p></div>
      </div></section>
      <section className="section"><div className="wrap"><div className="grid">
        {blocks.map(([t, x]) => <div className="card" key={t}><h3>{t}</h3><p className="pre">{x}</p></div>)}
      </div></div></section>
    </>
  );
}
