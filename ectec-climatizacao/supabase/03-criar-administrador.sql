-- 1) Em Authentication > Users, clique em "Add user" e crie o usuário do proprietário.
-- 2) Troque o e-mail abaixo e execute.
insert into public.admins (user_id) select id from auth.users where email = 'proprietario@seudominio.com.br';
