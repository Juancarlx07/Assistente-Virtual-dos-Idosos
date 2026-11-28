# Patanhia: página de vendas

Landing page de uma marca de banho e tosa para cães com leva e traz, em Duque de Caxias, RJ. Um cão por vez. Site estático em HTML, CSS e JS puros, sem dependências nem build obrigatório. Idioma: português do Brasil.

## Estrutura

- `index.html`: marcação da página, os ícones SVG (`<symbol>`) no começo, as janelas legais e a página Sobre (`<dialog>`) perto do fim.
- `css/styles.css`: todo o estilo. Os tokens da marca ficam em `:root` no topo.
- `js/app.js`: todo o comportamento, dentro de uma função anônima. As constantes de configuração estão no começo.
- `assets/fonts` e `assets/img`: fontes e imagens.
- `scripts/build.py`: gera `dist/patanhia.html`, um arquivo único com tudo embutido, para enviar ao cliente ou publicar.
- `docs/`: guia de tom de voz, de fotografia e os tokens oficiais da marca (`patanhia-tokens.css`).

Para ver a página: `python3 -m http.server 8000` e abrir `http://localhost:8000`. Para gerar o arquivo único: `python3 scripts/build.py`.

## Regras da marca (manual Patanhia)

- Cores: oliva dominante, creme e areia como fundos, terracota só para ação e destaque, mostarda só como acento pequeno. Nunca terracota como texto sobre oliva.
- Fontes: Fraunces 700/800 nos títulos (provisória, no lugar da Briston) e Alegreya Sans no texto. Itálico 500 para a voz afetiva.
- Sem sombras. Sem patinha decorativa. Sem emoji em títulos. Botões em pílula, cantos de 16 px em fotos e cartões.
- O nome "patanhia" aparece só como arquivo de lettering (`logo-h` e `logo-assinatura.svg`), nunca como texto digitado em fonte comum. No texto corrido, escreva "Patanhia".
- Tom de voz: leia `docs/tom-de-voz.md`. Frases curtas, "você", ponto final em vez de exclamação, "cão" ou o nome dele.
- Movimento contido: uma entrada autoral no hero. Transições com `--ease-out`, `scale(.97)` no `:active`, hover só com `(hover:hover)`, e respeite `prefers-reduced-motion`.
- Contraste mínimo de 4,5:1 no texto.

## O que o cliente precisa trocar antes de publicar

Tudo isto hoje é fictício ou provisório:

- Em `js/app.js`: `WHATSAPP` (hoje `5521900000000`, número fictício) e o objeto `TRACK` (IDs do Google Analytics e do Meta Pixel, vazios por padrão; o aviso de cookies só aparece quando algum ID está preenchido).
- Em `index.html`: CNPJ `00.000.000/0001-00`, e-mails `contato@` e `privacidade@exemplo.com` (fictícios), link do Instagram, bairros atendidos, horários, números da seção "agenda" (31 de 40, 9 horários livres, nota 4,9 em 312 avaliações) e a tabela "Se fosse avulso" (preços avulsos ilustrativos).
- Depoimentos: os três blocos têm `data-placeholder` e usam pessoas fictícias (Ana Ribeiro, Bruno Costa e Carla Mendes), com iniciais no lugar de foto. Para uso real, só entram textos e fotos de clientes reais, com autorização por escrito. Nunca invente falas sob rosto de pessoa real.
- Página Sobre (`#dlg-sobre`): a história é genérica. Há um comentário marcando onde entra a história real e a foto da equipe.
- Textos legais (`#dlg-privacidade`, `#dlg-termos`): são um modelo. Um advogado precisa revisar, em especial o item 9 dos termos (acidentes) e o direito de desistir do plano em 7 dias. As regras de tolerância, taxa de deslocamento e prazo de guarda de dados são padrões a confirmar.
- Fotos: o manual pede tutor e cão juntos, em descanso. As atuais mostram só os cães.

## Decisões em aberto

- Nome da marca: Patanhia ou Pet Companhia.
- Gatos: a marca é só de cães e as menções a gatos foram removidas do FAQ e dos termos. Se o cliente atender gatos, é preciso reintroduzir a pergunta do FAQ e a linha de vacinas nos termos.
- Licença da Briston para trocar a Fraunces (uma linha no `@font-face`, em `css/styles.css`).
- Os pedidos do formulário só vão para o WhatsApp, não ficam guardados. Se o cliente quiser uma lista, é preciso um serviço de apoio.

## Convenções ao editar

- Mude cores e espaçamentos pelos tokens (`--oliva-500`, `--creme-100`, `--terracota-700` e os apelidos `--linho`, `--folha`, `--ink`). Não coloque cores soltas.
- Janelas (política, termos, Sobre) são `<dialog class="legal-dlg">` abertas por links com `data-legal="privacidade|termos|sobre|cookies"` ou pelo hash da URL (`#sobre`).
- Qualquer link ou botão do WhatsApp usa a classe `js-wa`, e o JS monta o endereço. Para uma mensagem própria, use `data-msg="..."`.
- Depois de editar, teste em 1440 e 390 de largura e confira o console. Rode `python3 scripts/build.py` antes de entregar o arquivo único.

## Modo portfólio

Esta cópia é um projeto de portfólio. WhatsApp, e-mails (`@exemplo.com`), CNPJ, preços e depoimentos são fictícios de propósito, e a faixa `.demo-bar` no topo e a linha no rodapé avisam isso. Antes de usar com um cliente real, remova a faixa (`.demo-bar` no `index.html` e no CSS), a frase no `.legal` do rodapé e o `top:50px`/`top:46px` do `.site-header`, que volta a `14px`/`10px`.
