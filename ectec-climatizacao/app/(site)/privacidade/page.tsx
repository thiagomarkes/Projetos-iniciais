import type { Metadata } from 'next';
import { PageHead } from '@/components/ui';
import { getSettings } from '@/lib/data';

export const metadata: Metadata = { title: 'Política de Privacidade' };

export default async function Page() {
  const s = await getSettings();
  return (
    <>
      <PageHead title="Política de Privacidade" text="Como tratamos os dados enviados pelo site." />
      <section className="section"><div className="wrap narrow">
        <h2>Dados coletados</h2><p>Os informados no formulário de orçamento: nome, telefone, e-mail, endereço ou região, dados do equipamento, descrição e fotos.</p>
        <h2>Finalidade</h2><p>Responder ao pedido, elaborar o orçamento e prestar o serviço. Os dados não são vendidos.</p>
        <h2>Armazenamento</h2><p>Ficam em provedores de hospedagem e banco de dados contratados, com acesso restrito à administração da empresa.</p>
        <h2>Seus direitos</h2><p>Você pode pedir acesso, correção ou exclusão dos seus dados pelo e-mail {s.email} (Lei nº 13.709/2018, LGPD).</p>
      </div></section>
    </>
  );
}
