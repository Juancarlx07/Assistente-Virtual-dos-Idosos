/**
 * Conteúdo do site institucional — ÚNICO arquivo a editar para atualizar textos.
 *
 * Regra: só consta aqui o que o repositório (README, docs/, regras do motor)
 * comprova. Tudo que a empresa ainda não informou está `null` ou `[]`, e o site
 * simplesmente NÃO exibe a seção/campo correspondente. Para publicar um dado,
 * preencha-o aqui. Lista completa de pendências: docs/site-lacunas.md.
 */

export const empresa = {
  /** Nome provisório (README). Troque quando houver nome definitivo. */
  nome: 'Gestos de Carinho',
  nomeProvisorio: true,
  /** Razão social e CNPJ — pendente. */
  razaoSocial: null as string | null,
  cnpj: null as string | null,
  /** Ano de fundação — pendente (não aparece no site se nulo). */
  fundacao: null as number | null,
  /** URL pública definitiva — vem de NEXT_PUBLIC_APP_URL. */
  descricaoCurta:
    'Lembramos e sugerimos; você decide e personaliza. Pequenos gestos genuínos, no momento certo.',
};

/** Canais de contato — pendentes. Preencha para exibi-los no site. */
export const contatos = {
  email: null as string | null, // ex.: 'contato@seudominio.com.br'
  /** Somente dígitos com DDI/DDD, ex.: '5511999999999'. */
  whatsapp: null as string | null,
  telefone: null as string | null,
  endereco: null as string | null,
  redes: [] as { nome: string; url: string }[], // ex.: { nome: 'Instagram', url: '...' }
};

export const navegacao = [
  { rotulo: 'Sobre', href: '#sobre' },
  { rotulo: 'Como funciona', href: '#solucoes' },
  { rotulo: 'Diferenciais', href: '#diferenciais' },
  { rotulo: 'Validação', href: '#confianca' },
  { rotulo: 'Contato', href: '#contato' },
];

export const hero = {
  selo: 'Em fase de validação',
  titulo: 'Carinho constante, sem perder o toque pessoal.',
  subtitulo:
    'Quando a rotina aperta, o carinho é o primeiro a ficar para depois. A gente lembra e sugere o gesto certo na semana certa; a parte que importa — o que você diz e como diz — continua sendo sua.',
  ctaPrincipal: { rotulo: 'Começar agora', href: '/entrar' },
  ctaSecundario: { rotulo: 'Fale com a gente', href: '#contato' },
};

export const sobre = {
  titulo: 'Constância é uma forma de cuidado',
  paragrafos: [
    'A maioria das pessoas quer demonstrar carinho com frequência. O que falta, quase sempre, não é vontade: é lembrar na hora certa e saber o que fazer sem parecer exagero.',
    'Criamos um serviço que tira esse peso da cabeça. A cada semana, sugerimos até três gestos para as pessoas que você ama, cada um com uma justificativa curta. Você escolhe, escreve a parte pessoal e só então o gesto fica pronto.',
    'Estamos na fase de entender, com pessoas reais, se isso ajuda de verdade — e dizemos isso com transparência. Só automatizamos o que provamos que não tira a autenticidade do gesto.',
  ],
  /** Missão e visão ainda não foram definidas pela empresa. */
  missao: null as string | null,
  visao: null as string | null,
  valoresTitulo: 'Princípios inegociáveis',
  valores: [
    {
      nome: 'Carinho genuíno',
      texto:
        'O sistema só sugere. Um gesto só fica “pronto” depois que você acrescenta algo seu.',
    },
    {
      nome: 'Consentimento',
      texto:
        'Dados da pessoa querida só entram com a permissão dela, que pode ver, editar e apagar tudo.',
    },
    {
      nome: 'Sem vigilância',
      texto: 'Nada de localização, redes sociais ou conversas. Nunca.',
    },
    {
      nome: 'Transparência',
      texto: 'Fica claro o que é lembrado, por quê e como remover.',
    },
  ],
};

export type Solucao = {
  id: string;
  nome: string;
  descricao: string;
  problema: string;
  beneficios: string[];
  diferencial: string;
  cta: { rotulo: string; href: string };
};

export const solucoes: Solucao[] = [
  {
    id: 'lembretes',
    nome: 'Lembretes semanais',
    descricao:
      'Toda semana você recebe até três sugestões de gestos, com a data certa e o motivo de cada uma.',
    problema: 'Esquecer datas e deixar o carinho para “quando der”.',
    beneficios: [
      'Datas importantes avisadas dentro de uma janela de antecedência',
      'Gestos leves “sem data” quando faz tempo desde o último',
      'Ciclos de consumo (ex.: algo que está acabando) viram gestos úteis',
    ],
    diferencial: 'No máximo três por semana: constância, não pressão.',
    cta: { rotulo: 'Quero testar', href: '/entrar' },
  },
  {
    id: 'curadoria',
    nome: 'Curadoria de gestos',
    descricao:
      'Carta, flor, presente ou experiência: cada sugestão vem com a justificativa de por que foi escolhida.',
    problema: 'Não saber o que fazer sem soar genérico ou exagerado.',
    beneficios: [
      'Respeita o que a pessoa marcou como “evitar” ou alergia',
      'Evita repetir o mesmo tipo de gesto usado há pouco',
      'Inclui gestos que não custam nada, como uma carta ou uma frase',
    ],
    diferencial: 'O valor está na curadoria e no lembrete, não em empurrar compras.',
    cta: { rotulo: 'Ver na prática', href: '/entrar' },
  },
  {
    id: 'personalizacao',
    nome: 'Toque pessoal obrigatório',
    descricao:
      'Antes de marcar um gesto como pronto, você escreve algo seu: uma frase, uma lembrança.',
    problema: 'O medo de o gesto parecer “terceirizado”.',
    beneficios: [
      'O gesto continua sendo seu, de ponta a ponta',
      'A ferramenta ajuda a expressar o que você já sente',
      'Histórico dos gestos para variar ao longo do tempo',
    ],
    diferencial: 'Sem o elemento pessoal, o gesto simplesmente não fica pronto.',
    cta: { rotulo: 'Começar', href: '/entrar' },
  },
  {
    id: 'portal',
    nome: 'Portal de consentimento',
    descricao:
      'A pessoa querida recebe um link próprio para autorizar, informar preferências e apagar o que quiser.',
    problema: 'Usar dados de alguém sem que essa pessoa saiba ou concorde.',
    beneficios: [
      'Consentimento explícito antes de qualquer sugestão',
      'Ela vê, edita e remove as próprias informações a qualquer momento',
      'Revogar o consentimento interrompe as sugestões para ela',
    ],
    diferencial: 'Privacidade desenhada desde o início, não como adendo.',
    cta: { rotulo: 'Saiba mais sobre privacidade', href: '/privacidade' },
  },
];

export const diferenciais = {
  titulo: 'Por que somos diferentes de um app de lembretes',
  itens: [
    {
      titulo: 'Personalização como regra',
      texto:
        'O gesto só é concluído com um elemento escrito por você. É uma trava do produto, não uma sugestão.',
    },
    {
      titulo: 'Consentimento verificável',
      texto:
        'Nenhuma sugestão é gerada para quem não concedeu consentimento — e ele pode ser revogado pela própria pessoa.',
    },
    {
      titulo: 'Zero vigilância',
      texto:
        'Não usamos localização, redes sociais nem conversas. O que sabemos é só o que a pessoa escolheu contar.',
    },
    {
      titulo: 'Sugestões explicadas',
      texto:
        'Cada sugestão traz a justificativa curta de por que apareceu, para você avaliar em vez de apenas aceitar.',
    },
    {
      titulo: 'Preferências respeitadas',
      texto:
        'O que a pessoa marcou como “evitar” ou alergia é filtrado antes de qualquer sugestão aparecer.',
    },
    {
      titulo: 'Validar antes de automatizar',
      texto:
        'Primeiro testamos à mão com pessoas reais; só depois investimos em automação.',
    },
  ],
};

/**
 * Cases, depoimentos, clientes, parceiros, certificações e premiações:
 * NÃO existem ainda. Não invente. Quando houver dados autorizados, preencha
 * e as seções passam a aparecer.
 */
export const cases: { titulo: string; contexto: string; resultado?: string }[] = [];
export const depoimentos: { texto: string; autor: string; funcao?: string }[] = [];
export const parceiros: { nome: string; url?: string }[] = [];
export const certificacoes: { nome: string; emissor?: string }[] = [];

/**
 * Transparência de validação (docs/validacao.md). São METAS que definimos para
 * decidir se seguimos — não resultados obtidos.
 */
export const validacao = {
  titulo: 'Confiança se constrói mostrando o critério',
  intro:
    'Ainda não temos clientes, cases nem depoimentos para mostrar, e preferimos dizer isso a inventar. O que podemos mostrar é como decidimos se o produto merece existir. Estas são metas, não resultados.',
  hipoteses: [
    {
      numero: '01',
      titulo: 'A dor é real',
      meta: '60% ou mais das pessoas entrevistadas descrevem, sem indução, o esquecimento como problema.',
      como: 'Entrevistas com 15 a 20 pessoas de perfis variados.',
    },
    {
      numero: '02',
      titulo: 'Vale pagar pela curadoria',
      meta: 'Pelo menos 1 em cada 3 aceita pagar um valor simbólico, com cobrança real.',
      como: 'Protótipo manual por 3 a 4 semanas com 5 a 8 pessoas.',
    },
    {
      numero: '03',
      titulo: 'O gesto continua autêntico',
      meta: 'Nota média de autenticidade de 8/10 ou mais, e personalização na maioria dos gestos.',
      como: 'Perguntas a quem envia e, com consentimento, a quem recebe.',
    },
  ],
  regraDeParada:
    'Se a dor ou a autenticidade não se confirmarem, não automatizamos: reposicionamos o produto.',
};

export const ctaFinal = {
  titulo: 'Quer que o carinho deixe de depender da memória?',
  texto:
    'Crie sua conta, convide uma pessoa querida a dar o consentimento e receba as primeiras sugestões da semana.',
  ctaPrincipal: { rotulo: 'Criar minha conta', href: '/entrar' },
  ctaSecundario: { rotulo: 'Tirar uma dúvida', href: '#contato' },
};

export const contatoTexto = {
  titulo: 'Fale com a gente',
  texto:
    'Dúvidas, parcerias ou interesse em participar dos testes? Escreva e respondemos por e-mail.',
  assuntos: [
    'Quero participar dos testes',
    'Dúvida sobre o serviço',
    'Privacidade e meus dados',
    'Parcerias',
    'Outro assunto',
  ],
};
