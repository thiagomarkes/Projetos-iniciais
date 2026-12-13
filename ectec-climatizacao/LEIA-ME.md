# Site para empresa de ar-condicionado

Next.js + TypeScript + Supabase (banco, login e arquivos) + ícones Lucide. Estilos em `app/globals.css`.

## 1. Testar no computador
Instale o Node.js 20 ou mais recente e, dentro desta pasta:

    npm install
    npm run dev

Abra http://localhost:3000. Sem o Supabase configurado, o site abre em modo demonstração (painel desativado).

## 2. Configurar o Supabase
1. Crie um projeto em supabase.com.
2. No **SQL Editor**, execute `supabase/01-schema.sql` e depois `supabase/02-conteudo-inicial.sql`.
3. Em **Authentication > Users**, crie o usuário do proprietário (com senha forte).
4. Troque o e-mail em `supabase/03-criar-administrador.sql` e execute.
5. Em Authentication, desative o cadastro de novos usuários.
6. Copie `.env.example` para `.env.local` e preencha (Project Settings > API). A chave `service_role` é secreta.

## 3. Publicar
Importe o repositório do GitHub em um serviço de hospedagem para Next.js (ex.: Vercel), informando a pasta
`ectec-climatizacao` como diretório raiz (Root Directory),
cadastre as mesmas variáveis do `.env.local` e conecte o domínio.
Atenção: o plano gratuito da Vercel é restrito a uso não comercial, e projetos gratuitos do Supabase são pausados
quando ficam sem uso. Confira os planos atuais antes de colocar no ar.

## 4. Uso diário (painel em /admin)
- **Empresa e textos:** nome, logo, telefones, endereço, horários, banner e textos.
- **Portfólio:** crie o trabalho, salve e depois envie fotos/vídeos. Para antes e depois, marque o tipo antes de enviar cada foto.
- **Orçamentos:** pedidos recebidos, com fotos e situação.
- **Início:** backup dos dados (baixe todo mês e guarde em local seguro). Fotos e vídeos devem ser guardados à parte.

## 5. Antes de divulgar
- [ ] Trocar todos os textos entre colchetes e os dados de exemplo.
- [ ] Revisar os textos dos serviços e os diferenciais (`app/(site)/page.tsx`) para refletir o que a empresa faz.
- [ ] Publicar somente fotos e depoimentos autorizados.
- [ ] Testar o formulário, o WhatsApp e o mapa.
- [ ] Criar o Perfil da Empresa no Google e enviar `/sitemap.xml` no Google Search Console.

## E-mail automático (opcional)
Preencha `RESEND_API_KEY` e `RESEND_FROM` (remetente de um domínio verificado no resend.com).
