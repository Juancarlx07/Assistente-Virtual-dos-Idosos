# Site institucional — lacunas de informação

O site (`/`, `/privacidade`) usa **somente** o que o repositório comprova. Todo
conteúdo editável está em `src/site/conteudo.ts`; campos vazios (`null`/`[]`)
fazem a seção ou o item correspondente **não aparecer**.

## Pendências (preencher em `src/site/conteudo.ts`)

| Item | Estado |
|---|---|
| Nome definitivo da marca | "Gestos de Carinho" é provisório (README) |
| Razão social e CNPJ | ausente (rodapé e privacidade) |
| E-mail, WhatsApp, telefone, endereço | ausentes — o formulário grava na tabela `contato_site` |
| Redes sociais | ausentes |
| Missão e visão | não definidas (só há "princípios") |
| Ano de fundação / história | ausente |
| Cases, depoimentos autorizados, clientes, parceiros, certificações | inexistentes — não inventados |
| Preço / planos | indefinidos (ver `modelo-negocio.md`); site não cita valores |
| Identidade visual (logo, fotos institucionais) | não fornecidos; logotipo é tipográfico provisório e não há fotos |
| Política de privacidade | rascunho; precisa de revisão jurídica, controlador e prazos de retenção |
| Domínio público | defina `NEXT_PUBLIC_APP_URL` (canonical, sitemap, Open Graph) |
| Imagem Open Graph | ausente |

## Para ativar o formulário de contato

Aplicar `supabase/migrations/0003_contatos.sql` (insert anônimo; sem leitura
pública). Leia as mensagens pelo painel do Supabase.
