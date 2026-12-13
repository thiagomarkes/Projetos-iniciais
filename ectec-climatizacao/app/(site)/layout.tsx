import type { Metadata } from 'next';
import Link from 'next/link';
import { FaWhatsapp } from 'react-icons/fa6';
import { Header } from '@/components/Header';
import { getSettings } from '@/lib/data';
import { lines, telLink, waLink } from '@/lib/util';

export const revalidate = 60; // alterações do painel aparecem em até 1 minuto

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSettings();
  return {
    title: { default: `Ar-condicionado em ${s.city} | ${s.company_name}`, template: `%s | ${s.company_name}` },
    description: `Instalação, manutenção e higienização de ar-condicionado em ${s.city} - ${s.state}. Solicite um orçamento.`,
    keywords: ['instalação de ar-condicionado', 'manutenção de ar-condicionado', 'limpeza de ar-condicionado', 'ar-condicionado split', `ar-condicionado ${s.city}`],
    // imagem que aparece ao compartilhar o link no WhatsApp e nas redes sociais
    openGraph: { type: 'website', locale: 'pt_BR', siteName: s.company_name, images: [s.hero_image_url || `${process.env.NEXT_PUBLIC_SITE_URL ?? ''}/og.png`] },
  };
}

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const s = await getSettings();
  const jsonLd = {
    '@context': 'https://schema.org', '@type': 'HVACBusiness', name: s.company_name,
    url: process.env.NEXT_PUBLIC_SITE_URL, telephone: s.phone, email: s.email,
    image: s.hero_image_url || `${process.env.NEXT_PUBLIC_SITE_URL ?? ''}/og.png`,
    sameAs: s.google_url ? [s.google_url] : undefined, logo: s.logo_url || undefined, areaServed: s.service_area,
    address: { '@type': 'PostalAddress', streetAddress: s.address, addressLocality: s.city, addressRegion: s.state, addressCountry: 'BR' },
  };
  return (
    <>
      <a className="skip" href="#conteudo">Pular para o conteúdo</a>
      <Header name={s.company_name} logo={s.logo_url} />
      <main id="conteudo">{children}</main>
      <footer className="footer">
        <div className="wrap">
          <div><h2>{s.company_name}</h2><p>{s.hero_text}</p></div>
          <div><h2>Contato</h2><p><a href={telLink(s.phone)}>{s.phone}</a><br /><a href={`mailto:${s.email}`}>{s.email}</a><br />{s.address}<br />{s.city} - {s.state}
          {s.google_url && <><br /><a href={s.google_url} target="_blank" rel="noopener noreferrer">Veja a empresa no Google</a></>}</p></div>
          <div><h2>Horário</h2><p>{lines(s.hours).map((h) => <span key={h}>{h}<br /></span>)}Atendemos: {s.service_area}</p></div>
        </div>
        <p className="wrap legal">© {new Date().getFullYear()} {s.company_name} · <Link href="/privacidade">Privacidade</Link></p>
      </footer>
      <a className="float-whats" href={waLink(s.whatsapp)} target="_blank" rel="noopener noreferrer" aria-label="Conversar pelo WhatsApp"><FaWhatsapp aria-hidden /></a>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
    </>
  );
}
