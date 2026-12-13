'use client';
import { useCallback, useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase-browser';
import { QUOTE_FIELDS } from '@/lib/quote';
import { waNumber } from '@/lib/util';

type Quote = Record<string, any>;

export default function Page() {
  const [rows, setRows] = useState<Quote[] | null>(null);
  const [error, setError] = useState('');
  const load = useCallback(async () => {
    const { data, error } = await supabase().from('quotes').select('*').order('created_at', { ascending: false }).limit(200);
    if (error) setError(error.message); else setRows(data);
  }, []);
  useEffect(() => { load(); }, [load]);
  const check = (e: { message: string } | null) => { if (e) setError(e.message); else load(); };
  async function openPhoto(path: string) {
    const tab = window.open('', '_blank');
    const { data, error } = await supabase().storage.from('quotes').createSignedUrl(path, 300);
    if (error || !tab) { tab?.close(); return setError('Não foi possível abrir a foto.'); }
    tab.location.href = data.signedUrl;
  }
  async function remove(q: Quote) {
    if (!confirm(`Excluir o pedido de ${q.name}?`)) return;
    if (q.photos.length) await supabase().storage.from('quotes').remove(q.photos);
    check((await supabase().from('quotes').delete().eq('id', q.id)).error);
  }
  return (
    <>
      <h1>Orçamentos</h1>
      {error && <p className="errors" role="alert">{error}</p>}
      {rows?.length === 0 && <p className="empty">Nenhuma solicitação recebida.</p>}
      {rows?.map((q) => (
        <article className="card" key={q.id}>
          <div className="row"><strong>{q.name}</strong><span>{new Date(q.created_at).toLocaleString('pt-BR')}</span></div>
          {Object.entries(QUOTE_FIELDS).slice(1).map(([k, [label]]) => q[k] && <p key={k} className="pre"><b>{label}:</b> {q[k]}</p>)}
          <div className="actions">
            {q.photos.map((p: string, i: number) => <button key={p} className="btn btn-outline small" onClick={() => openPhoto(p)}>Foto {i + 1}</button>)}
            <a className="btn btn-whats small" target="_blank" rel="noopener noreferrer" href={`https://wa.me/${waNumber(q.phone)}`}>Responder</a>
            <select style={{ width: 'auto' }} aria-label="Situação" value={q.status} onChange={async (e) => check((await supabase().from('quotes').update({ status: e.target.value }).eq('id', q.id)).error)}>
              <option>novo</option><option>em contato</option><option>concluído</option>
            </select>
            <button className="btn btn-danger small" onClick={() => remove(q)}>Excluir</button>
          </div>
        </article>
      ))}
    </>
  );
}
