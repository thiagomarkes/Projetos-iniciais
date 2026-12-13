'use client';
import { Crud } from '@/components/admin/Crud';
import { serviceIcons } from '@/components/icons';
import { slugify } from '@/lib/util';

export default function Page() {
  return <Crud title="Serviços" table="services" orderBy="sort" labelKey="title"
    initial={{ title: '', icon: 'wrench', summary: '', description: '', benefits: '', image_url: '', published: true, sort: 10 }}
    // o endereço (slug) é mantido na edição para não quebrar links do Google
    prepare={(r) => ({ ...r, slug: r.slug || slugify(r.title) })}
    files={(r) => [r.image_url]}
    fields={[
      { key: 'title', label: 'Nome do serviço', required: true },
      { key: 'icon', label: 'Ícone', type: 'select', required: true, options: Object.keys(serviceIcons).map((k) => [k, k]) },
      { key: 'summary', label: 'Resumo', type: 'textarea' },
      { key: 'description', label: 'Descrição', type: 'textarea' },
      { key: 'benefits', label: 'Benefícios (um por linha)', type: 'textarea' },
      { key: 'image_url', label: 'Imagem', type: 'image' },
      { key: 'sort', label: 'Ordem', type: 'number' },
      { key: 'published', label: 'Visível no site', type: 'checkbox' },
    ]} />;
}
