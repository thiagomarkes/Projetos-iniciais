'use client';
import { useEffect, useState } from 'react';
import { Crud } from '@/components/admin/Crud';
import { MediaManager } from '@/components/admin/MediaManager';
import { supabase } from '@/lib/supabase-browser';
import type { Category, Media } from '@/lib/types';

export default function Page() {
  const [categories, setCategories] = useState<Category[]>([]);
  useEffect(() => { supabase().from('categories').select('*').order('sort').then(({ data }) => setCategories(data ?? [])); }, []);
  return <Crud title="Portfólio" table="works" select="*, work_media(*)" orderBy="created_at" ascending={false} labelKey="title"
    initial={{ title: '', description: '', category_id: null, published: true }}
    files={(r) => (r.work_media as Media[]).map((m) => m.url)}
    extra={(r, reload) => <MediaManager workId={r.id} media={r.work_media} reload={reload} />}
    fields={[
      { key: 'title', label: 'Título do trabalho', required: true },
      { key: 'category_id', label: 'Categoria', type: 'select', options: categories.map((c) => [c.id, c.name]) },
      { key: 'description', label: 'Descrição', type: 'textarea' },
      { key: 'published', label: 'Visível no site', type: 'checkbox' },
    ]} />;
}
