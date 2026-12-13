// Gera supabase/02-conteudo-inicial.sql a partir de lib/defaults.ts
import { writeFileSync } from 'node:fs';
import { defaultServices, defaultSettings } from '../lib/defaults';

const q = (v: string) => `'${v.replace(/'/g, "''")}'`;
const services = defaultServices.map((s) =>
  `(${[s.slug, s.title, s.icon, s.summary, s.description, s.benefits].map(q).join(', ')}, ${s.sort})`);
writeFileSync('supabase/02-conteudo-inicial.sql',
`-- Execute depois do 01-schema.sql
insert into public.settings (id, data) values (1, ${q(JSON.stringify(defaultSettings))}::jsonb);

insert into public.services (slug, title, icon, summary, description, benefits, sort) values
${services.join(',\n')};

insert into public.categories (name, sort) values ('Instalação', 1), ('Manutenção', 2), ('Higienização', 3), ('Comercial', 4);
`);
