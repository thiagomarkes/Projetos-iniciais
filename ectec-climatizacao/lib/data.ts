import { createClient } from '@supabase/supabase-js';
import { defaultServices, defaultSettings } from './defaults';
import type { Category, Service, Settings, Testimonial, Work } from './types';

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
// Sem Supabase configurado, o site roda em modo demonstração com o conteúdo padrão.
const db = url && key ? createClient(url, key, { auth: { persistSession: false } }) : null;

function rows<T>(res: { data: unknown; error: { message: string } | null }): T[] {
  if (res.error) { console.error('Supabase:', res.error.message); throw new Error('Falha ao carregar o conteúdo.'); }
  return (res.data ?? []) as T[];
}

export async function getSettings(): Promise<Settings> {
  if (!db) return defaultSettings;
  const [row] = rows<{ data: Partial<Settings> }>(await db.from('settings').select('data').eq('id', 1));
  return { ...defaultSettings, ...row?.data };
}
export async function getServices(): Promise<Service[]> {
  if (!db) return defaultServices;
  return rows<Service>(await db.from('services').select('*').eq('published', true).order('sort'));
}
export async function getCategories(): Promise<Category[]> {
  if (!db) return [];
  return rows<Category>(await db.from('categories').select('*').order('sort'));
}
export async function getWorks(limit = 100): Promise<Work[]> {
  if (!db) return [];
  const list = rows<Work>(await db.from('works').select('*, work_media(*)').eq('published', true)
    .order('created_at', { ascending: false }).limit(limit));
  return list.map((w) => ({ ...w, work_media: [...w.work_media].sort((a, b) => a.sort - b.sort) }));
}
export async function getTestimonials(): Promise<Testimonial[]> {
  if (!db) return [];
  return rows<Testimonial>(await db.from('testimonials').select('*').eq('published', true).order('review_date', { ascending: false }));
}
