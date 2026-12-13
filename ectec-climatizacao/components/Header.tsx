'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { LuMenu, LuSnowflake, LuX } from 'react-icons/lu';

const links = [['/', 'Início'], ['/servicos', 'Serviços'], ['/portfolio', 'Portfólio'], ['/sobre', 'Sobre'], ['/depoimentos', 'Depoimentos'], ['/contato', 'Contato']];

export function Header({ name, logo }: { name: string; logo: string }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className="header">
      <div className="wrap">
        <Link href="/" className="brand" onClick={() => setOpen(false)}>
          {logo ? <img src={logo} alt="" /> : <LuSnowflake aria-hidden />}<span>{name}</span>
        </Link>
        <button type="button" className="menu-btn" aria-expanded={open} aria-controls="menu" aria-label="Menu" onClick={() => setOpen(!open)}>
          {open ? <LuX /> : <LuMenu />}
        </button>
        <nav id="menu" className={open ? 'open' : ''} aria-label="Principal">
          {links.map(([href, label]) => (
            <Link key={href} href={href} aria-current={path === href ? 'page' : undefined} onClick={() => setOpen(false)}>{label}</Link>
          ))}
          <Link href="/orcamento" className="btn btn-primary" onClick={() => setOpen(false)}>Orçamento</Link>
        </nav>
      </div>
    </header>
  );
}
