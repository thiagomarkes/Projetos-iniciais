// Banco de mentira, só para os testes: devolve um trabalho de exemplo para a galeria.
import { createServer } from 'node:http';
const img = (c) => 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300"><rect width="400" height="300" fill="${c}"/></svg>`);
const media = (id, kind, stage, url) => ({ id, work_id: 'w1', kind, stage, url, sort: Number(id) });
const data = {
  services: [{ id: 's1', slug: 'manutencao-preventiva', title: 'Manutenção preventiva', icon: 'wrench', summary: 'Teste', description: 'Teste', benefits: 'Teste', image_url: '', published: true, sort: 1 }],
  categories: [{ id: 'c1', name: 'Instalação', sort: 1 }],
  works: [{ id: 'w1', title: 'Trabalho de teste', description: 'Teste', category_id: 'c1', published: true, created_at: '2026-01-01',
    work_media: [media('1', 'image', 'antes', img('gray')), media('2', 'image', 'depois', img('teal')), media('3', 'image', 'normal', img('navy'))] }],
};
createServer((req, res) => {
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(data[new URL(req.url, 'http://x').pathname.split('/').pop()] ?? []));
}).listen(54321);
