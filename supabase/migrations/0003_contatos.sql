-- Mensagens recebidas pelo formulário de contato do site institucional.
--
-- Qualquer visitante (anon) pode INSERIR; ninguém além do service role/painel
-- do Supabase consegue LER — não há policy de select. Os dados ficam só para
-- responder à mensagem (ver /privacidade).

create table if not exists contato_site (
  id uuid primary key default gen_random_uuid(),
  nome text not null check (char_length(nome) between 2 and 120),
  email text not null check (char_length(email) between 5 and 254),
  assunto text not null check (char_length(assunto) <= 80),
  mensagem text not null check (char_length(mensagem) between 10 and 2000),
  consentimento boolean not null check (consentimento),
  criado_em timestamptz not null default now()
);

alter table contato_site enable row level security;

create policy contato_site_inserir on contato_site
  for insert to anon, authenticated
  with check (consentimento);
