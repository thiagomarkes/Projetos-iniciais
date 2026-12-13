'use client';
import { Crud } from '@/components/admin/Crud';
export default function Page() {
  return <Crud title="Categorias" table="categories" orderBy="sort" labelKey="name" initial={{ name: '', sort: 10 }}
    fields={[{ key: 'name', label: 'Nome', required: true }, { key: 'sort', label: 'Ordem', type: 'number' }]} />;
}
