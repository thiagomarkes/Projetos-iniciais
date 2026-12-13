'use client';
import Link from 'next/link';
import { useState } from 'react';
import { download } from '@/lib/admin';
import { supabase } from '@/lib/supabase-browser';

export default function Dashboard() {
  const [status, setStatus] = useState('');
  async function backup() {
    setStatus('Gerando…');
    const out: Record<string, unknown> = {};
    for (const t of ['settings', 'services', 'categories', 'works', 'work_media', 'testimonials', 'quotes']) {
      const { data, error } = await supabase().from(t).select('*').limit(10000);
      if (error) return setStatus(`Falha em ${t}: ${error.message}`);
      out[t] = data;
    }
    download(`backup-${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify(out, null, 2));
    setStatus('Backup baixado. Ele contém dados de clientes: guarde em local seguro.');
  }
  return (
    <>
      <h1>Bem-vindo ao painel</h1>
      <div className="card"><h2>Primeiros passos</h2>
        <ol style={{ paddingLeft: '1.2rem' }}>
          <li><Link href="/admin/configuracoes">Preencha os dados e textos da empresa</Link></li>
          <li><Link href="/admin/portfolio">Cadastre fotos e vídeos dos serviços</Link></li>
          <li><Link href="/admin/depoimentos">Publique avaliações reais, com autorização do cliente</Link></li>
        </ol>
      </div>
      <div className="card"><h2>Cópia de segurança</h2><p>Baixa textos, cadastros e orçamentos (as fotos e vídeos não entram).</p>
        <div className="actions"><button className="btn btn-outline" onClick={backup}>Baixar backup</button></div><p role="status">{status}</p></div>
    </>
  );
}
