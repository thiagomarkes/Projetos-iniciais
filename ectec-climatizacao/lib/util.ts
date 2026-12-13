export const digits = (v: string) => v.replace(/\D/g, '');

/** Número no formato internacional para o wa.me (assume Brasil quando há só DDD + número). */
export function waNumber(v: string) {
  const d = digits(v);
  if (d.length < 10) return '';
  return d.length <= 11 ? `55${d}` : d;
}
export function waLink(whatsapp: string, text = 'Olá! Gostaria de solicitar um orçamento.') {
  const n = waNumber(whatsapp);
  return n ? `https://wa.me/${n}?text=${encodeURIComponent(text)}` : '/orcamento';
}
export const telLink = (v: string) => `tel:${digits(v)}`;

export function youtubeId(url: string): string | null {
  const m = url.match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:[^#]*&)?v=|embed\/|shorts\/|live\/))([\w-]{11})(?![\w-])/);
  return m ? m[1] : null;
}
export const slugify = (v: string) =>
  v.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const lines = (v: string) => v.split('\n').map((l) => l.trim()).filter(Boolean);
