'use client';
import { useEffect, useRef, useState } from 'react';
import { youtubeId } from '@/lib/util';
import type { Category, Media, Work } from '@/lib/types';

function BeforeAfter({ before, after, title }: { before: Media; after: Media; title: string }) {
  const [pos, setPos] = useState(50);
  return (
    <div className="compare">
      <img src={after.url} alt={`${title}: depois`} loading="lazy" />
      <img src={before.url} alt={`${title}: antes`} loading="lazy" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }} />
      <span className="tag left">Antes</span><span className="tag right">Depois</span>
      <span className="divider" style={{ left: `${pos}%` }} />
      <input type="range" min={0} max={100} value={pos} onChange={(e) => setPos(+e.target.value)} aria-label={`Comparar antes e depois: ${title}`} />
    </div>
  );
}

function Item({ m, title, zoom }: { m: Media; title: string; zoom: (url: string) => void }) {
  if (m.kind === 'video') return <video src={m.url} controls playsInline preload="metadata" />;
  if (m.kind === 'youtube') {
    const id = youtubeId(m.url);
    return id ? <iframe src={`https://www.youtube-nocookie.com/embed/${id}`} title={title} loading="lazy" allow="encrypted-media; picture-in-picture" allowFullScreen /> : null;
  }
  return <button type="button" className="zoom" onClick={() => zoom(m.url)} aria-label={`Ampliar foto: ${title}`}><img src={m.url} alt={title} loading="lazy" /></button>;
}

export function Gallery({ works, categories }: { works: Work[]; categories: Category[] }) {
  const [filter, setFilter] = useState('');
  const [open, setOpen] = useState<string | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => { if (open && !dialog.current?.open) dialog.current?.showModal(); }, [open]);

  const used = categories.filter((c) => works.some((w) => w.category_id === c.id));
  const shown = works.filter((w) => !filter || w.category_id === filter);
  if (!works.length) return <p className="empty">As fotos e os vídeos dos nossos trabalhos serão publicados aqui em breve.</p>;

  return (
    <>
      {used.length > 0 && (
        <div className="filters" role="group" aria-label="Filtrar por categoria">
          {[{ id: '', name: 'Todos' }, ...used].map((c) => (
            <button key={c.id} type="button" aria-pressed={filter === c.id} onClick={() => setFilter(c.id)}>{c.name}</button>
          ))}
        </div>
      )}
      <div className="grid">
        {shown.map((w) => {
          const before = w.work_media.find((m) => m.stage === 'antes' && m.kind === 'image');
          const after = w.work_media.find((m) => m.stage === 'depois' && m.kind === 'image');
          const pair = before && after;
          const rest = w.work_media.filter((m) => !pair || (m !== before && m !== after));
          return (
            <article key={w.id} className="card work">
              {pair && <BeforeAfter before={before} after={after} title={w.title} />}
              {rest.length > 0 && (
                <div className={`media-grid${rest.length === 1 ? ' one' : ''}`}>{rest.map((m) => <Item key={m.id} m={m} title={w.title} zoom={setOpen} />)}</div>
              )}
              <h3>{w.title}</h3>
              <p>{w.description}</p>
            </article>
          );
        })}
      </div>
      <dialog ref={dialog} className="lightbox" onClose={() => setOpen(null)} onClick={() => dialog.current?.close()}>
        {open && <img src={open} alt="Foto ampliada" />}
        <button type="button" className="btn btn-primary" autoFocus>Fechar</button>
      </dialog>
    </>
  );
}
