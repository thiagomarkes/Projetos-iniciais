'use client';
import Link from 'next/link';
import { useEffect, useState, type FormEvent } from 'react';
import { BTUS, EQUIPMENT, MAX_PHOTOS, MAX_TOTAL_BYTES, parseQuote, quoteMessage } from '@/lib/quote';
import { compressImage } from '@/lib/image';
import { waNumber } from '@/lib/util';

type Result = { message: string; saved: boolean; photos: number };

export function QuoteForm({ services, whatsapp, email }: { services: string[]; whatsapp: string; email: string }) {
  const [errors, setErrors] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const [service, setService] = useState('');
  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get('servico');
    if (wanted && services.includes(wanted)) setService(wanted);
  }, [services]);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const { data, errors } = parseQuote((k) => form.get(k));
    const files = form.getAll('photos').filter((f): f is File => f instanceof File && f.size > 0);
    if (files.length > MAX_PHOTOS) errors.push(`Envie no máximo ${MAX_PHOTOS} fotos.`);
    if (!form.get('consent')) errors.push('Autorize o uso dos dados para receber o orçamento.');
    setErrors(errors);
    if (errors.length) return;

    setBusy(true);
    try {
      const small = await Promise.all(files.map((f) => compressImage(f, 1600, 0.75)));
      if (small.reduce((n, f) => n + f.size, 0) > MAX_TOTAL_BYTES) { setErrors(['As fotos estão grandes demais. Envie menos fotos.']); return; }
      form.delete('photos');
      small.forEach((f) => form.append('photos', f));
      const res = await fetch('/api/quote', { method: 'POST', body: form });
      if (res.status === 400 || res.status === 429) {
        setErrors([(await res.json()).error]);
        return;
      }
      setResult({ message: quoteMessage(data), saved: res.ok, photos: files.length });
    } catch {
      setResult({ message: quoteMessage(data), saved: false, photos: files.length });
    } finally {
      setBusy(false);
    }
  }

  if (result) {
    const n = waNumber(whatsapp);
    return (
      <div className="card" role="status">
        <h2>{result.saved ? 'Solicitação recebida!' : 'Falta um passo'}</h2>
        <p>{result.saved ? 'Se quiser agilizar, envie também pelo WhatsApp.' : 'Para concluir, envie o pedido pelo WhatsApp ou por e-mail. Sem esse envio, ele não chega até nós.'}</p>
        {result.photos > 0 && <p>Para enviar as fotos pelo WhatsApp ou e-mail, anexe-as na própria conversa.</p>}
        <div className="actions">
          {n && <a className="btn btn-whats" target="_blank" rel="noopener noreferrer" href={`https://wa.me/${n}?text=${encodeURIComponent(result.message)}`}>Enviar pelo WhatsApp</a>}
          <a className="btn btn-outline" href={`mailto:${email}?subject=${encodeURIComponent('Pedido de orçamento')}&body=${encodeURIComponent(result.message)}`}>Enviar por e-mail</a>
        </div>
      </div>
    );
  }

  return (
    <form className="card form" onSubmit={submit} noValidate>
      <label>Nome completo *<input name="name" required maxLength={120} autoComplete="name" /></label>
      <label>Telefone/WhatsApp *<input name="phone" type="tel" required maxLength={30} autoComplete="tel" /></label>
      <label>E-mail<input name="email" type="email" maxLength={160} autoComplete="email" /></label>
      <label>Tipo de serviço *
        <select name="service" required value={service} onChange={(e) => setService(e.target.value)}>
          <option value="" disabled>Selecione</option>{services.map((s) => <option key={s}>{s}</option>)}
        </select>
      </label>
      <label>Tipo de equipamento *
        <select name="equipment" required defaultValue=""><option value="" disabled>Selecione</option>{EQUIPMENT.map((s) => <option key={s}>{s}</option>)}</select>
      </label>
      <label>Capacidade (BTUs)
        <select name="btus" defaultValue=""><option value="">Selecione</option>{BTUS.map((s) => <option key={s}>{s}</option>)}</select>
      </label>
      <label className="full">Endereço ou região do atendimento *<input name="region" required maxLength={200} autoComplete="street-address" /></label>
      <label className="full">Descrição do problema ou serviço *<textarea name="description" required rows={5} maxLength={2000} /></label>
      <label className="full">Fotos do equipamento (até {MAX_PHOTOS})<input name="photos" type="file" accept="image/jpeg,image/png,image/webp" multiple /></label>
      <label className="hp" aria-hidden="true">Não preencha<input name="website" tabIndex={-1} autoComplete="off" /></label>
      <label className="full check"><input type="checkbox" name="consent" /> <span>Autorizo o uso dos meus dados para contato sobre este orçamento, conforme a <Link href="/privacidade">Política de Privacidade</Link>.</span></label>
      {errors.length > 0 && <ul className="errors full" role="alert">{errors.map((e) => <li key={e}>{e}</li>)}</ul>}
      <button className="btn btn-primary full" disabled={busy}>{busy ? 'Enviando…' : 'Enviar solicitação'}</button>
    </form>
  );
}
