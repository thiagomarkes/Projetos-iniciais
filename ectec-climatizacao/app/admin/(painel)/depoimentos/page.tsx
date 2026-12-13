'use client';
import { Crud } from '@/components/admin/Crud';
export default function Page() {
  return (
    <>
      <p className="card">Cadastre somente avaliações reais, com autorização do cliente para publicar o nome e a foto.</p>
      <Crud title="Depoimentos" table="testimonials" orderBy="review_date" ascending={false} labelKey="name"
        initial={{ name: '', photo_url: '', rating: null, comment: '', review_date: new Date().toLocaleDateString('en-CA'), published: true }}
        prepare={(r) => ({ ...r, rating: Number(r.rating) })}
        files={(r) => [r.photo_url]}
        fields={[
          { key: 'name', label: 'Nome do cliente', required: true },
          { key: 'rating', label: 'Nota', type: 'select', required: true, options: ['5', '4', '3', '2', '1'].map((n) => [n, `${n} estrela(s)`]) },
          { key: 'review_date', label: 'Data', type: 'date', required: true },
          { key: 'comment', label: 'Comentário', type: 'textarea', required: true },
          { key: 'photo_url', label: 'Foto (opcional)', type: 'image' },
          { key: 'published', label: 'Visível no site', type: 'checkbox' },
        ]} />
    </>
  );
}
