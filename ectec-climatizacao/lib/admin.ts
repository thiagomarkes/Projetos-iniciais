'use client';
import { supabase } from './supabase-browser';
import { compressImage } from './image';

const ALLOWED = ['image/jpeg', 'image/png', 'image/webp', 'video/mp4'];

export async function uploadMedia(file: File): Promise<string> {
  if (file.type === 'video/quicktime') throw new Error('Vídeo em formato MOV (iPhone). Publique no YouTube e cole o link, ou converta para MP4.');
  if (!ALLOWED.includes(file.type)) throw new Error('Use JPG, PNG, WEBP ou MP4.');
  const ready = file.type.startsWith('image/') ? await compressImage(file) : file;
  if (ready.size > 50 * 1024 * 1024) throw new Error('Arquivo acima de 50 MB. Para vídeos longos, use o YouTube.');
  const path = `${crypto.randomUUID()}.${ready.name.split('.').pop()!.toLowerCase()}`;
  const db = supabase();
  const { error } = await db.storage.from('media').upload(path, ready, { contentType: ready.type, cacheControl: '31536000' });
  if (error) throw new Error(error.message);
  return db.storage.from('media').getPublicUrl(path).data.publicUrl;
}

export async function removeMedia(urls: (string | null | undefined)[]) {
  const paths = urls.map((u) => u?.split('/storage/v1/object/public/media/')[1]).filter((p): p is string => !!p);
  if (paths.length) await supabase().storage.from('media').remove(paths);
}

export function download(name: string, content: string, type = 'application/json') {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([content], { type }));
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 10_000);
}
