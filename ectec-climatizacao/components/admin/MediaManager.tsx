'use client';
import { useState } from 'react';
import { removeMedia, uploadMedia } from '@/lib/admin';
import { supabase } from '@/lib/supabase-browser';
import { youtubeId } from '@/lib/util';
import type { Media } from '@/lib/types';

export function MediaManager({ workId, media, reload }: { workId: string; media: Media[]; reload: () => void }) {
  const [stage, setStage] = useState<Media['stage']>('normal');
  const [link, setLink] = useState('');
  const [status, setStatus] = useState('');
  const insert = async (kind: Media['kind'], url: string) => {
    const { error } = await supabase().from('work_media').insert({ work_id: workId, kind, url, stage: kind === 'image' ? stage : 'normal', sort: Math.floor(Date.now() / 1000) });
    if (error) throw new Error(error.message);
  };
  const run = async (task: () => Promise<void>) => {
    setStatus('Enviando…');
    try { await task(); setStatus('Pronto.'); reload(); } catch (e) { setStatus((e as Error).message); }
  };

  return (
    <div>
      <div className="thumbs">
        {media.map((m) => (
          <div key={m.id}>
            {m.kind === 'image' ? <img src={m.url} alt="" /> : m.kind === 'video' ? <video src={m.url} preload="metadata" /> : <img src={`https://i.ytimg.com/vi/${youtubeId(m.url)}/mqdefault.jpg`} alt="Vídeo do YouTube" />}
            <div>{m.stage !== 'normal' && m.stage}</div>
            <button type="button" className="btn btn-danger small" onClick={() => confirm('Excluir este arquivo?') && run(async () => {
              const { error } = await supabase().from('work_media').delete().eq('id', m.id);
              if (error) throw new Error(error.message);
              await removeMedia([m.url]);
            })}>Excluir</button>
          </div>
        ))}
      </div>
      <div className="form">
        <label>Tipo da foto
          <select value={stage} onChange={(e) => setStage(e.target.value as Media['stage'])}>
            <option value="normal">Foto comum</option><option value="antes">Antes</option><option value="depois">Depois</option>
          </select>
        </label>
        <label>Fotos ou vídeo MP4
          <input type="file" multiple accept="image/jpeg,image/png,image/webp,video/mp4" onChange={(e) => {
            const input = e.target;
            const files = [...(input.files ?? [])];
            run(async () => { for (const f of files) await insert(f.type === 'video/mp4' ? 'video' : 'image', await uploadMedia(f)); input.value = ''; });
          }} />
        </label>
        <label>Link do YouTube<input type="url" value={link} onChange={(e) => setLink(e.target.value)} /></label>
        <button type="button" className="btn btn-outline" onClick={() => run(async () => {
          const id = youtubeId(link);
          if (!id) throw new Error('Link do YouTube não reconhecido.');
          await insert('youtube', `https://www.youtube.com/watch?v=${id}`);
          setLink('');
        })}>Adicionar vídeo</button>
      </div>
      <p role="status">{status}</p>
    </div>
  );
}
