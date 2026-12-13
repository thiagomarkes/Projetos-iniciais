import { digits } from './util';

export const EQUIPMENT = ['Split Hi-Wall', 'Split Inverter', 'Multi Split', 'Cassete', 'Piso-teto', 'Janela', 'Não sei informar'];
export const BTUS = ['7.000', '9.000', '12.000', '18.000', '24.000', '30.000', '36.000', '48.000 ou mais', 'Não sei informar'];
export const MAX_PHOTOS = 3;
export const MAX_TOTAL_BYTES = 4 * 1024 * 1024;

export const QUOTE_FIELDS = {
  name: ['Nome completo', 120], phone: ['Telefone/WhatsApp', 30], email: ['E-mail', 160], service: ['Serviço', 120],
  equipment: ['Equipamento', 60], btus: ['Capacidade (BTUs)', 30], region: ['Endereço ou região', 200], description: ['Descrição', 2000],
} as const;
export type QuoteData = Record<keyof typeof QUOTE_FIELDS, string>;

export function parseQuote(get: (k: string) => unknown): { data: QuoteData; errors: string[] } {
  const data = {} as QuoteData;
  const errors: string[] = [];
  for (const [key, [label, max]] of Object.entries(QUOTE_FIELDS)) {
    const raw = get(key);
    const value = typeof raw === 'string' ? raw.trim() : '';
    if (!value && key !== 'email' && key !== 'btus') errors.push(`Preencha o campo "${label}".`);
    if (value.length > max) errors.push(`O campo "${label}" está muito longo.`);
    data[key as keyof QuoteData] = value;
  }
  const d = digits(data.phone).length;
  if (data.phone && (d < 10 || d > 13)) errors.push('Informe um telefone com DDD.');
  if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.push('Informe um e-mail válido.');
  return { data, errors };
}

export const quoteMessage = (q: QuoteData) =>
  ['Olá! Solicito um orçamento.', ...Object.entries(QUOTE_FIELDS)
    .filter(([k]) => q[k as keyof QuoteData])
    .map(([k, [label]]) => `*${label}:* ${q[k as keyof QuoteData]}`)].join('\n');

/** Confere o conteúdo do arquivo, sem confiar no nome ou no tipo informado pelo navegador. */
export function imageType(b: Uint8Array): { ext: string; mime: string } | null {
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return { ext: 'jpg', mime: 'image/jpeg' };
  if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) return { ext: 'png', mime: 'image/png' };
  const ascii = (from: number) => String.fromCharCode(...b.slice(from, from + 4));
  if (ascii(0) === 'RIFF' && ascii(8) === 'WEBP') return { ext: 'webp', mime: 'image/webp' };
  return null;
}
