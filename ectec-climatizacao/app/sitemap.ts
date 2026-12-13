import type { MetadataRoute } from 'next';
import { getServices } from '@/lib/data';

export const revalidate = 3600;

export const dynamic = 'force-static';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
  const pages = ['', '/servicos', '/portfolio', '/sobre', '/depoimentos', '/orcamento', '/contato'];
  const services = (await getServices()).map((s) => `/servicos/${s.slug}`);
  // No GitHub Pages os endereços terminam com barra.
  const slash = process.env.PAGES_BASE_PATH ? '/' : '';
  return [...pages, ...services].map((p) => ({ url: base + p + slash }));
}
