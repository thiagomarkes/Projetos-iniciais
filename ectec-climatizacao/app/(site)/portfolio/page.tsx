import type { Metadata } from 'next';
import { Gallery } from '@/components/Gallery';
import { PageHead } from '@/components/ui';
import { getCategories, getWorks } from '@/lib/data';

export const metadata: Metadata = { title: 'Portfólio: fotos e vídeos', description: 'Fotos, vídeos e comparativos de antes e depois de serviços em ar-condicionado.', alternates: { canonical: '/portfolio' } };

export default async function Page() {
  const [works, categories] = await Promise.all([getWorks(), getCategories()]);
  return (<><PageHead title="Portfólio" text="Trabalhos executados, com fotos, vídeos e antes e depois." /><section className="section"><div className="wrap"><Gallery works={works} categories={categories} /></div></section></>);
}
