'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { supabase } from '@/lib/supabase-browser';

const links = [['/admin', 'Início'], ['/admin/orcamentos', 'Orçamentos'], ['/admin/portfolio', 'Portfólio'], ['/admin/categorias', 'Categorias'], ['/admin/servicos', 'Serviços'], ['/admin/depoimentos', 'Depoimentos'], ['/admin/configuracoes', 'Empresa e textos']];

export default function Layout({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  return (
    <div className="admin">
      <aside>
        {links.map(([href, label]) => <Link key={href} href={href} aria-current={path === href ? 'page' : undefined}>{label}</Link>)}
        <a href="/" target="_blank">Ver site ↗</a>
        <button onClick={async () => { await supabase().auth.signOut(); location.assign('/admin/login'); }}>Sair</button>
      </aside>
      <main>{children}</main>
    </div>
  );
}
