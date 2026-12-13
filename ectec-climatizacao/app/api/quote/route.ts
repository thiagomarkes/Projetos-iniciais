import { createClient } from '@supabase/supabase-js';
import { createHash, randomUUID } from 'node:crypto';
import { NextResponse } from 'next/server';
import { imageType, MAX_PHOTOS, MAX_TOTAL_BYTES, parseQuote, quoteMessage } from '@/lib/quote';

export const runtime = 'nodejs';
const fail = (error: string, status: number) => NextResponse.json({ error }, { status });

export async function POST(req: Request) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const service = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !service) return fail('Registro indisponível.', 503);

  const origin = req.headers.get('origin');
  if (origin && new URL(origin).host !== req.headers.get('host')) return fail('Origem não permitida.', 400);
  if (Number(req.headers.get('content-length') ?? 0) > MAX_TOTAL_BYTES + 100_000) return fail('Envio grande demais.', 400);

  const form = await req.formData().catch(() => null);
  if (!form) return fail('Envio inválido.', 400);
  if (form.get('website')) return NextResponse.json({ ok: true }); // armadilha para robôs
  if (!form.get('consent')) return fail('É necessário autorizar o uso dos dados.', 400);
  const { data, errors } = parseQuote((k) => form.get(k));
  if (errors.length) return fail(errors[0], 400);

  const files = form.getAll('photos').filter((f): f is File => f instanceof File && f.size > 0);
  if (files.length > MAX_PHOTOS || files.reduce((n, f) => n + f.size, 0) > MAX_TOTAL_BYTES) return fail('Fotos acima do limite.', 400);
  const photos: { bytes: Uint8Array; ext: string; mime: string }[] = [];
  for (const f of files) {
    const bytes = new Uint8Array(await f.arrayBuffer());
    const type = imageType(bytes);
    if (!type) return fail('Envie apenas fotos JPG, PNG ou WEBP.', 400);
    photos.push({ bytes, ...type });
  }

  const db = createClient(url, service, { auth: { persistSession: false } });
  const ip = req.headers.get('x-real-ip') ?? req.headers.get('x-forwarded-for')?.split(',')[0] ?? 'desconhecido';
  const hash = createHash('sha256').update(ip + service).digest('hex');
  for (const [key, max, minutes] of [[hash, 5, 60], ['total', 100, 1440]] as const) {
    const { data: ok, error } = await db.rpc('register_hit', { p_key: key, p_max: max, p_minutes: minutes });
    if (error) return fail('Registro indisponível.', 503);
    if (!ok) return fail('Muitos envios. Tente mais tarde ou chame no WhatsApp.', 429);
  }

  const paths: string[] = [];
  for (const p of photos) {
    const path = `${randomUUID()}.${p.ext}`;
    const { error } = await db.storage.from('quotes').upload(path, p.bytes, { contentType: p.mime });
    if (error) console.error('Upload:', error.message); else paths.push(path);
  }
  const { error } = await db.from('quotes').insert({ ...data, photos: paths });
  if (error) {
    console.error('Orçamento:', error.message);
    if (paths.length) await db.storage.from('quotes').remove(paths);
    return fail('Não foi possível registrar.', 500);
  }
  const { data: settings } = await db.from('settings').select('data').eq('id', 1).maybeSingle();
  await notify(settings?.data?.email, data).catch((e) => console.error('E-mail:', e));
  return NextResponse.json({ ok: true });
}

async function notify(to: string | undefined, data: Parameters<typeof quoteMessage>[0]) {
  const { RESEND_API_KEY: key, RESEND_FROM: from } = process.env;
  if (!key || !from || !to) return;
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from, to, subject: 'Novo pedido de orçamento pelo site', text: quoteMessage(data) }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}`);
}
