import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PageHead, ServiceDetail } from '@/components/ui';
import { getServices, getSettings } from '@/lib/data';

type Props = { params: Promise<{ slug: string }> };
const find = async (p: Props['params']) => { const { slug } = await p; return (await getServices()).find((s) => s.slug === slug); };

export async function generateStaticParams() {
  return (await getServices()).map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const [x, s] = await Promise.all([find(params), getSettings()]);
  return x ? { title: `${x.title} em ${s.city}`, description: x.summary, alternates: { canonical: `/servicos/${x.slug}` } } : {};
}
export default async function Page({ params }: Props) {
  const [x, s] = await Promise.all([find(params), getSettings()]);
  if (!x) notFound();
  return (<><PageHead title={x.title} text={x.summary} /><section className="section"><div className="wrap"><ServiceDetail s={x} whatsapp={s.whatsapp} /></div></section></>);
}
