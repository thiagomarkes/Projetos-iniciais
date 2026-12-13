'use client';
import { useCallback, useEffect, useState, type FormEvent, type ReactNode } from 'react';
import { removeMedia } from '@/lib/admin';
import { supabase } from '@/lib/supabase-browser';
import { Field, type FieldDef } from './Field';

type Row = Record<string, any>;
type Props = {
  title: string; table: string; fields: FieldDef[]; initial: Row;
  orderBy: string; ascending?: boolean; labelKey: string; select?: string;
  prepare?: (row: Row) => Row;
  files?: (row: Row) => (string | null | undefined)[];
  extra?: (row: Row, reload: () => void) => ReactNode;
};

export function Crud({ title, table, fields, initial, orderBy, ascending = true, labelKey, select = '*', prepare, files, extra }: Props) {
  const [rows, setRows] = useState<Row[]>([]);
  const [edit, setEdit] = useState<Row | null>(null);
  const [message, setMessage] = useState('');

  const load = useCallback(async () => {
    const { data, error } = await supabase().from(table).select(select).order(orderBy, { ascending });
    if (error) setMessage(`Erro ao carregar: ${error.message}`); else setRows((data ?? []) as Row[]);
  }, [table, select, orderBy, ascending]);
  useEffect(() => { load(); }, [load]);

  async function save(e: FormEvent) {
    e.preventDefault();
    const row = prepare ? prepare(edit!) : edit!;
    const values = Object.fromEntries(fields.map((f) => [f.key, row[f.key]]));
    if (row.slug !== undefined) values.slug = row.slug;
    const q = supabase().from(table);
    const { error } = row.id ? await q.update(values).eq('id', row.id) : await q.insert(values);
    if (error) return setMessage(`Não foi possível salvar: ${error.message}`);
    setMessage('Salvo. O site é atualizado em até 1 minuto.');
    setEdit(null);
    load();
  }
  async function remove(row: Row) {
    if (!confirm(`Excluir "${row[labelKey]}"? Não é possível desfazer.`)) return;
    const { error } = await supabase().from(table).delete().eq('id', row.id);
    if (error) return setMessage(`Não foi possível excluir: ${error.message}`);
    await removeMedia(files?.(row) ?? []);
    setMessage('Excluído.');
    load();
  }

  return (
    <>
      <div className="row"><h1>{title}</h1><button className="btn btn-primary" onClick={() => setEdit({ ...initial })}>Adicionar</button></div>
      <p role="status">{message}</p>
      {edit && (
        <form className="card form" onSubmit={save}>
          {fields.map((f) => <Field key={f.key} def={f} value={edit[f.key]} onChange={(v) => setEdit((cur) => ({ ...cur!, [f.key]: v }))} />)}
          <div className="actions full">
            <button className="btn btn-primary">Salvar</button>
            <button type="button" className="btn btn-outline" onClick={() => setEdit(null)}>Cancelar</button>
          </div>
        </form>
      )}
      {!rows.length && <p className="empty">Nenhum item cadastrado.</p>}
      {rows.map((row) => (
        <div className="card" key={row.id}>
          <div className="row">
            <strong>{row[labelKey]}{row.published === false && ' (oculto)'}</strong>
            <span className="row">
              <button className="btn btn-outline small" onClick={() => { setEdit(row); scrollTo(0, 0); }}>Editar</button>
              <button className="btn btn-danger small" onClick={() => remove(row)}>Excluir</button>
            </span>
          </div>
          {extra?.(row, load)}
        </div>
      ))}
    </>
  );
}
