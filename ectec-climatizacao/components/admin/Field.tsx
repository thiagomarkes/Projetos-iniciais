'use client';
import { useState } from 'react';
import { uploadMedia } from '@/lib/admin';

export type FieldDef = {
  key: string; label: string;
  type?: 'text' | 'textarea' | 'number' | 'date' | 'checkbox' | 'select' | 'image';
  options?: [string, string][]; required?: boolean;
};

export function Field({ def, value, onChange }: { def: FieldDef; value: unknown; onChange: (v: unknown) => void }) {
  const [status, setStatus] = useState('');
  const { type = 'text', label, required } = def;
  const text = value == null ? '' : String(value);

  if (type === 'checkbox')
    return <label className="check full"><input type="checkbox" checked={!!value} onChange={(e) => onChange(e.target.checked)} /> {label}</label>;
  if (type === 'image')
    return (
      <div className="full">
        <label>{label}
          <input type="file" accept="image/jpeg,image/png,image/webp" onChange={async (e) => {
            const file = e.target.files?.[0];
            if (!file) return;
            setStatus('Enviando…');
            try { onChange(await uploadMedia(file)); setStatus('Enviada. Clique em Salvar.'); }
            catch (err) { setStatus((err as Error).message); }
          }} />
        </label>
        {text && <div className="thumbs"><div><img src={text} alt="" /><button type="button" className="btn btn-danger small" onClick={() => onChange('')}>Remover</button></div></div>}
        <p role="status">{status}</p>
      </div>
    );
  return (
    <label className={type === 'textarea' ? 'full' : ''}>{label}
      {type === 'textarea' ? <textarea rows={4} value={text} required={required} onChange={(e) => onChange(e.target.value)} />
        : type === 'select' ? (
          <select value={text} required={required} onChange={(e) => onChange(e.target.value || null)}>
            <option value="">—</option>{def.options?.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>
        ) : <input type={type} value={text} required={required} onChange={(e) => onChange(type === 'number' ? Number(e.target.value) : e.target.value)} />}
    </label>
  );
}
