'use client';
import { useEffect, useState, type FormEvent } from 'react';
import { Field, type FieldDef } from '@/components/admin/Field';
import { defaultSettings } from '@/lib/defaults';
import { supabase } from '@/lib/supabase-browser';

const f = (key: string, label: string, type?: FieldDef['type']): FieldDef => ({ key, label, type });
const groups: [string, FieldDef[]][] = [
  ['Empresa', [f('company_name', 'Nome da empresa'), f('owner_name', 'Profissional responsável'), f('logo_url', 'Logotipo', 'image'), f('owner_photo_url', 'Foto do responsável', 'image')]],
  ['Contato e localização', [f('phone', 'Telefone comercial'), f('whatsapp', 'WhatsApp (com DDD)'), f('email', 'E-mail'), f('google_url', 'Link da empresa no Google'), f('address', 'Endereço completo'), f('city', 'Cidade'), f('state', 'Estado (UF)'), f('hours', 'Horário de funcionamento', 'textarea'), f('service_area', 'Área de atendimento'), f('map_query', 'Local no mapa (opcional: nome no Google ou latitude,longitude)')]],
  ['Página inicial', [f('hero_title', 'Frase de impacto'), f('hero_text', 'Texto do banner', 'textarea'), f('hero_image_url', 'Imagem do banner', 'image'), f('intro_text', 'Apresentação', 'textarea')]],
  ['Sobre', [f('history_text', 'História', 'textarea'), f('owner_text', 'Sobre o responsável', 'textarea'), f('experience_text', 'Experiência', 'textarea'), f('quality_text', 'Qualidade', 'textarea'), f('safety_text', 'Segurança', 'textarea'), f('care_text', 'Atendimento', 'textarea'), f('satisfaction_text', 'Satisfação', 'textarea')]],
];

export default function Page() {
  const [data, setData] = useState<Record<string, string> | null>(null);
  const [status, setStatus] = useState('');
  useEffect(() => {
    supabase().from('settings').select('data').eq('id', 1).maybeSingle().then(({ data, error }) => {
      if (error) setStatus(error.message); else setData({ ...defaultSettings, ...data?.data });
    });
  }, []);
  async function save(e: FormEvent) {
    e.preventDefault();
    const { error } = await supabase().from('settings').upsert({ id: 1, data });
    setStatus(error ? `Não foi possível salvar: ${error.message}` : 'Salvo. O site é atualizado em até 1 minuto.');
  }
  if (!data) return <p>{status || 'Carregando…'}</p>;
  return (
    <form onSubmit={save}>
      <h1>Empresa e textos</h1>
      {groups.map(([title, fields]) => (
        <fieldset key={title} className="card form"><legend><strong>{title}</strong></legend>
          {fields.map((d) => <Field key={d.key} def={d} value={data[d.key]} onChange={(v) => setData((c) => ({ ...c!, [d.key]: String(v ?? '') }))} />)}
        </fieldset>
      ))}
      <button className="btn btn-primary">Salvar alterações</button>
      <p role="status">{status}</p>
    </form>
  );
}
