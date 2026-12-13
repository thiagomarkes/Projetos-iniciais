'use client';
/** Reduz e converte a foto para WEBP no navegador antes do envio. */
export async function compressImage(file: File, maxSide = 1920, quality = 0.82): Promise<File> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext('2d')!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  const encode = (type: string) => new Promise<Blob | null>((r) => canvas.toBlob(r, type, quality));
  let blob = await encode('image/webp');
  // O Safari (iPhone/iPad) não gera WEBP e devolve um PNG pesado: nesse caso usa JPG.
  if (blob?.type !== 'image/webp' && file.type === 'image/jpeg') blob = await encode('image/jpeg');
  if (!blob || blob.size >= file.size) return file;
  const ext = blob.type === 'image/jpeg' ? 'jpg' : blob.type.split('/')[1];
  return new File([blob], file.name.replace(/\.\w+$/, '') + '.' + ext, { type: blob.type });
}
