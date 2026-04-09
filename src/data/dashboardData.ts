export type PeriodKey = '30d' | '90d' | '180d' | '360d'
export type SectionId = 'dashboard' | 'scores' | 'segmentation' | 'strategies'
export type PageId =
  | 'overview'
  | 'demographics'
  | 'channels'
  | 'response'
  | 'payment'
  | 'risk'
  | 'objectives'
  | 'explanatory'
  | 'negotiable'
  | 'resistant'
  | 'direct'
  | 'explanatoryStrategy'
  | 'negotiation'
  | 'firm'

export interface NavigationGroup {
  id: SectionId
  label: string
  pages: { id: PageId; label: string }[]
}

export interface PageMeta {
  section: SectionId
  title: string
  eyebrow: string
  description: string
}

export interface TrendPoint {
  label: string
  value: number
}

export interface BarPoint {
  label: string
  value: number
  color: string
  note?: string
}

export interface SlicePoint {
  label: string
  value: number
  color: string
}

export interface OverviewSnapshot {
  kpis: {
    totalClients: number
    totalInCollection: number
    openValue: number
    analyzedByAi: number
    delinquencyRate: number
  }
  trend: TrendPoint[]
  channels: BarPoint[]
  gender: SlicePoint[]
  ages: BarPoint[]
  highlights: string[]
  alerts: string[]
}

export interface ScoreSnapshot {
  average: number
  secondary: number
  trend: TrendPoint[]
  distribution: BarPoint[]
  insights: string[]
  highlights: { label: string; value: string; tone: 'up' | 'down' | 'neutral' }[]
}

export interface SegmentProfile {
  id: PageId
  label: string
  accent: string
  summary: string
  typicalBehavior: string
  idealAction: string
  stats: Record<
    PeriodKey,
    {
      count: number
      share: number
      averageTicket: number
      expectedLift: number
    }
  >
  distribution: BarPoint[]
  signals: string[]
}

export interface StrategyProfile {
  id: PageId
  label: string
  accent: string
  summary: string
  tags: string[]
  outcomes: string[]
  stats: Record<
    PeriodKey,
    {
      cases: number
      share: number
      expectedResult: number
      avgTime: string
    }
  >
  cadence: TrendPoint[]
}

export const periodOptions: { id: PeriodKey | 'all'; label: string }[] = [
  { id: '30d', label: '30 dias' },
  { id: '90d', label: '90 dias' },
  { id: '180d', label: '180 dias' },
  { id: '360d', label: '360 dias' },
  { id: 'all', label: 'Todo o período' },
]

export const navigation: NavigationGroup[] = [
  {
    id: 'dashboard',
    label: 'Dashboard geral',
    pages: [
      { id: 'overview', label: 'Visão geral' },
      { id: 'demographics', label: 'Demografia' },
      { id: 'channels', label: 'Canais' },
    ],
  },
  {
    id: 'scores',
    label: 'Scores',
    pages: [
      { id: 'response', label: 'Resposta' },
      { id: 'payment', label: 'Pagamento' },
      { id: 'risk', label: 'Risco' },
    ],
  },
  {
    id: 'segmentation',
    label: 'Segmentação',
    pages: [
      { id: 'objectives', label: 'Objetivos' },
      { id: 'explanatory', label: 'Explicativos' },
      { id: 'negotiable', label: 'Negociáveis' },
      { id: 'resistant', label: 'Resistentes' },
    ],
  },
  {
    id: 'strategies',
    label: 'Estratégias',
    pages: [
      { id: 'direct', label: 'Direta' },
      { id: 'explanatoryStrategy', label: 'Explicativa' },
      { id: 'negotiation', label: 'Negociação' },
      { id: 'firm', label: 'Firme' },
    ],
  },
]

export const pageMeta: Record<PageId, PageMeta> = {
  overview: {
    section: 'dashboard',
    title: 'Visão geral da carteira',
    eyebrow: 'Carteira viva',
    description:
      'Panorama executivo da inadimplência, canais de contato e leitura demográfica com IA aplicada à jornada de cobrança.',
  },
  demographics: {
    section: 'dashboard',
    title: 'Recortes demográficos',
    eyebrow: 'Leitura de perfil',
    description:
      'Faixas etárias, gênero e padrões de atraso combinados para revelar os grupos com maior chance de resposta.',
  },
  channels: {
    section: 'dashboard',
    title: 'Orquestração de canais',
    eyebrow: 'Canais ativos',
    description:
      'Comparativo entre WhatsApp, SMS, e-mail e voz com sinais de abertura, resposta e conversão por janela de contato.',
  },
  response: {
    section: 'scores',
    title: 'Score de resposta',
    eyebrow: 'Propensão de contato',
    description:
      'Mostra quais perfis tendem a abrir, responder e manter diálogo com a régua adaptativa.',
  },
  payment: {
    section: 'scores',
    title: 'Score de pagamento',
    eyebrow: 'Propensão de liquidação',
    description:
      'Consolida intenção de pagamento, velocidade esperada e elasticidade a descontos por perfil.',
  },
  risk: {
    section: 'scores',
    title: 'Score de risco',
    eyebrow: 'Risco operacional',
    description:
      'Sinaliza clientes com alta resistência, risco de churn e deterioração acelerada da carteira.',
  },
  objectives: {
    section: 'segmentation',
    title: 'Objetivos e resolutivos',
    eyebrow: 'Cluster comportamental',
    description:
      'Clientes que entendem rápido, valorizam objetividade e tendem a resolver o débito sem grande fricção.',
  },
  explanatory: {
    section: 'segmentation',
    title: 'Precisam de explicação',
    eyebrow: 'Cluster comportamental',
    description:
      'Perfis que reagem melhor quando recebem contexto, decomposição da dívida e clareza sobre consequências.',
  },
  negotiable: {
    section: 'segmentation',
    title: 'Negociáveis',
    eyebrow: 'Cluster comportamental',
    description:
      'Grupo sensível a parcelamento, prazo e flexibilidade, com alto ganho quando a abordagem é calibrada.',
  },
  resistant: {
    section: 'segmentation',
    title: 'Resistentes',
    eyebrow: 'Cluster comportamental',
    description:
      'Clientes com baixa resposta, maior atraso e necessidade de trilha mais firme ou próxima ação diferente.',
  },
  direct: {
    section: 'strategies',
    title: 'Abordagem direta',
    eyebrow: 'Estratégia recomendada',
    description:
      'Mensagens curtas, claras e orientadas à ação imediata para perfis com alto score de resposta e baixa fricção.',
  },
  explanatoryStrategy: {
    section: 'strategies',
    title: 'Abordagem explicativa',
    eyebrow: 'Estratégia recomendada',
    description:
      'Régua com contexto, detalhamento e reforço de confiança para reduzir objeções e ampliar adesão.',
  },
  negotiation: {
    section: 'strategies',
    title: 'Negociação assistida',
    eyebrow: 'Estratégia recomendada',
    description:
      'Combina simulação de parcelas, ancoragem de acordo e timing ideal para destravar clientes negociáveis.',
  },
  firm: {
    section: 'strategies',
    title: 'Abordagem firme',
    eyebrow: 'Estratégia recomendada',
    description:
      'Cadência mais incisiva, mudança de canal e escalonamento operacional para casos de maior resistência.',
  },
}

export const overviewByPeriod: Record<PeriodKey, OverviewSnapshot> = {
  '30d': {
    kpis: {
      totalClients: 18420,
      totalInCollection: 5240,
      openValue: 3840000,
      analyzedByAi: 17890,
      delinquencyRate: 7.8,
    },
    trend: [
      { label: '01 abr', value: 6.4 },
      { label: '05 abr', value: 6.7 },
      { label: '09 abr', value: 6.6 },
      { label: '13 abr', value: 7.0 },
      { label: '17 abr', value: 7.2 },
      { label: '21 abr', value: 7.1 },
      { label: '25 abr', value: 7.5 },
      { label: '30 abr', value: 7.8 },
    ],
    channels: [
      { label: 'WhatsApp', value: 48, color: '#4431A0', note: 'Maior taxa de resposta' },
      { label: 'SMS', value: 19, color: '#6B5AE0', note: 'Acelera clientes de atraso curto' },
      { label: 'E-mail', value: 17, color: '#9186F5', note: 'Bom para perfil explicativo' },
      { label: 'Voz', value: 16, color: '#D9D4FF', note: 'Usado em escalonamento' },
    ],
    gender: [
      { label: 'Masculino', value: 49, color: '#4431A0' },
      { label: 'Feminino', value: 46, color: '#8B7CF8' },
      { label: 'Outro / não informado', value: 5, color: '#D8D3FF' },
    ],
    ages: [
      { label: '18-24', value: 8, color: '#E7E2FF' },
      { label: '25-34', value: 27, color: '#C7BCFF' },
      { label: '35-44', value: 31, color: '#8B7CF8' },
      { label: '45-54', value: 22, color: '#5A47CF' },
      { label: '55+', value: 12, color: '#4431A0' },
    ],
    highlights: [
      '84% da carteira ativa já passou por leitura comportamental.',
      'WhatsApp converte 1,8x mais rápido que e-mail nos atrasos de até 15 dias.',
      'Faixa 35-44 concentra o maior saldo em aberto e a melhor resposta a mensagens objetivas.',
    ],
    alerts: [
      '317 clientes migraram de atraso curto para risco elevado nos últimos 10 dias.',
      'Perfis resistentes cresceram 1,2 p.p. na última semana da janela.',
    ],
  },
  '90d': {
    kpis: {
      totalClients: 22160,
      totalInCollection: 6810,
      openValue: 9710000,
      analyzedByAi: 21440,
      delinquencyRate: 8.6,
    },
    trend: [
      { label: 'jan', value: 7.1 },
      { label: 'fev', value: 7.4 },
      { label: 'mar', value: 7.9 },
      { label: 'abr', value: 8.1 },
      { label: 'mai', value: 8.4 },
      { label: 'jun', value: 8.2 },
      { label: 'jul', value: 8.5 },
      { label: 'ago', value: 8.6 },
    ],
    channels: [
      { label: 'WhatsApp', value: 44, color: '#4431A0', note: 'Sustenta volume e velocidade' },
      { label: 'E-mail', value: 21, color: '#6B5AE0', note: 'Importante em explicativos' },
      { label: 'SMS', value: 18, color: '#9186F5', note: 'Reforço de urgência' },
      { label: 'Voz', value: 17, color: '#D9D4FF', note: 'Escalonamento final' },
    ],
    gender: [
      { label: 'Masculino', value: 48, color: '#4431A0' },
      { label: 'Feminino', value: 47, color: '#8B7CF8' },
      { label: 'Outro / não informado', value: 5, color: '#D8D3FF' },
    ],
    ages: [
      { label: '18-24', value: 9, color: '#E7E2FF' },
      { label: '25-34', value: 25, color: '#C7BCFF' },
      { label: '35-44', value: 29, color: '#8B7CF8' },
      { label: '45-54', value: 24, color: '#5A47CF' },
      { label: '55+', value: 13, color: '#4431A0' },
    ],
    highlights: [
      'IA cobriu 96,7% da carteira elegível com classificação e próxima melhor ação.',
      'Clientes com atraso entre 16 e 30 dias tiveram maior ganho com cadência explicativa.',
      'A combinação WhatsApp + SMS recuperou 22% mais que canal único nessa janela.',
    ],
    alerts: [
      'Alta concentração de ticket elevado na faixa 45-54 exige ritmo de contato mais fino.',
      'Cresceu a sensibilidade a parcelamento em perfis negociáveis de ticket médio.',
    ],
  },
  '180d': {
    kpis: {
      totalClients: 29780,
      totalInCollection: 9120,
      openValue: 14950000,
      analyzedByAi: 28640,
      delinquencyRate: 9.3,
    },
    trend: [
      { label: 'nov', value: 7.2 },
      { label: 'dez', value: 7.5 },
      { label: 'jan', value: 8.0 },
      { label: 'fev', value: 8.3 },
      { label: 'mar', value: 8.7 },
      { label: 'abr', value: 8.9 },
      { label: 'mai', value: 9.1 },
      { label: 'jun', value: 9.3 },
    ],
    channels: [
      { label: 'WhatsApp', value: 42, color: '#4431A0', note: 'Continua dominante' },
      { label: 'E-mail', value: 23, color: '#6B5AE0', note: 'Ganha força em jornadas longas' },
      { label: 'SMS', value: 17, color: '#9186F5', note: 'Reforço de urgência e lembrança' },
      { label: 'Voz', value: 18, color: '#D9D4FF', note: 'Escalonamento para resistência' },
    ],
    gender: [
      { label: 'Masculino', value: 47, color: '#4431A0' },
      { label: 'Feminino', value: 47, color: '#8B7CF8' },
      { label: 'Outro / não informado', value: 6, color: '#D8D3FF' },
    ],
    ages: [
      { label: '18-24', value: 10, color: '#E7E2FF' },
      { label: '25-34', value: 24, color: '#C7BCFF' },
      { label: '35-44', value: 27, color: '#8B7CF8' },
      { label: '45-54', value: 25, color: '#5A47CF' },
      { label: '55+', value: 14, color: '#4431A0' },
    ],
    highlights: [
      'A régua adaptativa preservou estabilidade mesmo com expansão de 34% do saldo em aberto.',
      'Ticket alto se concentra em jornadas longas com necessidade de negociação assistida.',
      'Clusters explicativos e resistentes somam mais da metade do valor total em cobrança.',
    ],
    alerts: [
      'Resistência elevada cresce de forma consistente após 45 dias de atraso.',
      'Voz e e-mail passaram a ser mais relevantes nas recuperações acima de R$ 8 mil.',
    ],
  },
  '360d': {
    kpis: {
      totalClients: 36240,
      totalInCollection: 10890,
      openValue: 21800000,
      analyzedByAi: 34720,
      delinquencyRate: 10.1,
    },
    trend: [
      { label: 'jul', value: 7.4 },
      { label: 'set', value: 7.9 },
      { label: 'nov', value: 8.2 },
      { label: 'jan', value: 8.7 },
      { label: 'mar', value: 9.1 },
      { label: 'mai', value: 9.4 },
      { label: 'jul', value: 9.8 },
      { label: 'jun', value: 10.1 },
    ],
    channels: [
      { label: 'WhatsApp', value: 40, color: '#4431A0', note: 'Canal-base da operação' },
      { label: 'E-mail', value: 24, color: '#6B5AE0', note: 'Sustenta jornadas longas' },
      { label: 'SMS', value: 17, color: '#9186F5', note: 'Reforço de urgência' },
      { label: 'Voz', value: 19, color: '#D9D4FF', note: 'Escalonamento em tickets altos' },
    ],
    gender: [
      { label: 'Masculino', value: 47, color: '#4431A0' },
      { label: 'Feminino', value: 46, color: '#8B7CF8' },
      { label: 'Outro / não informado', value: 7, color: '#D8D3FF' },
    ],
    ages: [
      { label: '18-24', value: 10, color: '#E7E2FF' },
      { label: '25-34', value: 23, color: '#C7BCFF' },
      { label: '35-44', value: 26, color: '#8B7CF8' },
      { label: '45-54', value: 26, color: '#5A47CF' },
      { label: '55+', value: 15, color: '#4431A0' },
    ],
    highlights: [
      'A IA cobriu 95,8% da carteira anual com leitura de score, segmento e próxima melhor ação.',
      'Estratégias de negociação e escalonamento ganharam peso ao longo do último ano.',
      'Faixas 35-54 seguem concentrando o maior valor em aberto e a maior oportunidade de recuperação.',
    ],
    alerts: [
      'A pressão em jornadas longas elevou a necessidade de voz e e-mail em tickets de maior valor.',
      'Casos resistentes cresceram ao longo do ano e pedem mais espaço para cadências firmes.',
    ],
  },
}

export const responseScores: Record<PeriodKey, ScoreSnapshot> = {
  '30d': {
    average: 81,
    secondary: 63,
    trend: [
      { label: 'sem 1', value: 74 },
      { label: 'sem 2', value: 76 },
      { label: 'sem 3', value: 78 },
      { label: 'sem 4', value: 81 },
    ],
    distribution: [
      { label: '0-20', value: 7, color: '#E7E2FF' },
      { label: '21-40', value: 11, color: '#D2CAFF' },
      { label: '41-60', value: 19, color: '#B3A7FF' },
      { label: '61-80', value: 28, color: '#7D6CF1' },
      { label: '81-100', value: 35, color: '#4431A0' },
    ],
    insights: [
      'Resposta acima de 80 concentra clientes com atraso até 14 dias e ticket médio de R$ 1,9 mil.',
      'Mensagens enviadas entre 9h e 11h elevaram o score em 6 pontos para o cluster objetivo.',
      'Quando a IA muda o canal no terceiro toque, a recuperação sobe sem pressionar a resistência.',
    ],
    highlights: [
      { label: 'Resposta média', value: '81/100', tone: 'up' },
      { label: 'Tendência', value: '+4,8 pts', tone: 'up' },
      { label: 'Resistência latente', value: '63/100', tone: 'neutral' },
    ],
  },
  '90d': {
    average: 78,
    secondary: 66,
    trend: [
      { label: 'jan', value: 70 },
      { label: 'fev', value: 72 },
      { label: 'mar', value: 75 },
      { label: 'abr', value: 78 },
    ],
    distribution: [
      { label: '0-20', value: 8, color: '#E7E2FF' },
      { label: '21-40', value: 14, color: '#D2CAFF' },
      { label: '41-60', value: 22, color: '#B3A7FF' },
      { label: '61-80', value: 31, color: '#7D6CF1' },
      { label: '81-100', value: 25, color: '#4431A0' },
    ],
    insights: [
      'O score segue forte, mas cai em jornadas acima de 30 dias sem reforço explicativo.',
      'A combinação de assunto claro e CTA reduz tempo de resposta em carteiras B2B.',
      'Perfis 45+ reagem melhor a mensagens com menos urgência e mais previsibilidade.',
    ],
    highlights: [
      { label: 'Resposta média', value: '78/100', tone: 'up' },
      { label: 'Mudança trimestral', value: '+6,1 pts', tone: 'up' },
      { label: 'Cluster crítico', value: '12%', tone: 'down' },
    ],
  },
  '180d': {
    average: 74,
    secondary: 69,
    trend: [
      { label: 'nov', value: 68 },
      { label: 'jan', value: 69 },
      { label: 'mar', value: 72 },
      { label: 'jun', value: 74 },
    ],
    distribution: [
      { label: '0-20', value: 10, color: '#E7E2FF' },
      { label: '21-40', value: 17, color: '#D2CAFF' },
      { label: '41-60', value: 24, color: '#B3A7FF' },
      { label: '61-80', value: 29, color: '#7D6CF1' },
      { label: '81-100', value: 20, color: '#4431A0' },
    ],
    insights: [
      'A resposta ainda melhora ao longo do semestre, mas o ganho marginal cai após 45 dias.',
      'Carteiras antigas exigem rotas de canal mais sofisticadas e menos repetição de abordagem.',
      'Clientes resistentes puxam a dispersão do score e pedem priorização operacional.',
    ],
    highlights: [
      { label: 'Resposta média', value: '74/100', tone: 'neutral' },
      { label: 'Ganho semestral', value: '+5,3 pts', tone: 'up' },
      { label: 'Baixa resposta', value: '27%', tone: 'down' },
    ],
  },
  '360d': {
    average: 71,
    secondary: 73,
    trend: [
      { label: 'tri 1', value: 66 },
      { label: 'tri 2', value: 68 },
      { label: 'tri 3', value: 70 },
      { label: 'tri 4', value: 71 },
    ],
    distribution: [
      { label: '0-20', value: 12, color: '#E7E2FF' },
      { label: '21-40', value: 19, color: '#D2CAFF' },
      { label: '41-60', value: 25, color: '#B3A7FF' },
      { label: '61-80', value: 27, color: '#7D6CF1' },
      { label: '81-100', value: 17, color: '#4431A0' },
    ],
    insights: [
      'Ao longo de 360 dias, a resposta melhora com roteiros menos repetitivos e mudança de canal mais cedo.',
      'Clientes de maior atraso pedem combinação entre contexto, prova de saída e CTA mais firme.',
      'A carteira anual amplia a dispersão do score e exige priorização mais seletiva.',
    ],
    highlights: [
      { label: 'Resposta média', value: '71/100', tone: 'neutral' },
      { label: 'Ganho anual', value: '+7,2 pts', tone: 'up' },
      { label: 'Baixa resposta', value: '31%', tone: 'down' },
    ],
  },
}

export const paymentScores: Record<PeriodKey, ScoreSnapshot> = {
  '30d': {
    average: 74,
    secondary: 38,
    trend: [
      { label: 'sem 1', value: 65 },
      { label: 'sem 2', value: 69 },
      { label: 'sem 3', value: 72 },
      { label: 'sem 4', value: 74 },
    ],
    distribution: [
      { label: 'Baixa', value: 15, color: '#E7E2FF' },
      { label: 'Média', value: 34, color: '#C7BCFF' },
      { label: 'Boa', value: 29, color: '#9186F5' },
      { label: 'Alta', value: 22, color: '#4431A0' },
    ],
    insights: [
      'Pagamento acelera quando há proposta de parcelamento já no segundo toque para clientes negociáveis.',
      'O ticket entre R$ 1 mil e R$ 3 mil apresenta a melhor relação entre resposta e liquidação.',
      'A diferença entre score de resposta e score de pagamento mostra espaço para uma régua menos genérica.',
    ],
    highlights: [
      { label: 'Score médio', value: '74/100', tone: 'up' },
      { label: 'Elasticidade a acordo', value: '38%', tone: 'neutral' },
      { label: 'Liquidação em 7 dias', value: '26%', tone: 'up' },
    ],
  },
  '90d': {
    average: 71,
    secondary: 41,
    trend: [
      { label: 'jan', value: 63 },
      { label: 'fev', value: 67 },
      { label: 'mar', value: 69 },
      { label: 'abr', value: 71 },
    ],
    distribution: [
      { label: 'Baixa', value: 18, color: '#E7E2FF' },
      { label: 'Média', value: 36, color: '#C7BCFF' },
      { label: 'Boa', value: 27, color: '#9186F5' },
      { label: 'Alta', value: 19, color: '#4431A0' },
    ],
    insights: [
      'Perfis explicativos melhoram o score quando o valor é decomposto e os próximos passos ficam claros.',
      'A janela de maior fechamento está entre o terceiro e o quinto contato com CTA explícito.',
      'Negociação assistida supera desconto linear em tíquetes mais altos.',
    ],
    highlights: [
      { label: 'Score médio', value: '71/100', tone: 'up' },
      { label: 'Potencial de acordo', value: '41%', tone: 'up' },
      { label: 'Pagamento sem contato humano', value: '32%', tone: 'neutral' },
    ],
  },
  '180d': {
    average: 68,
    secondary: 46,
    trend: [
      { label: 'nov', value: 60 },
      { label: 'jan', value: 63 },
      { label: 'mar', value: 66 },
      { label: 'jun', value: 68 },
    ],
    distribution: [
      { label: 'Baixa', value: 21, color: '#E7E2FF' },
      { label: 'Média', value: 38, color: '#C7BCFF' },
      { label: 'Boa', value: 24, color: '#9186F5' },
      { label: 'Alta', value: 17, color: '#4431A0' },
    ],
    insights: [
      'Carteiras antigas dependem mais de acordo estruturado do que de lembrete simples.',
      'O gap entre intenção e liquidação cresce quando a jornada fica sem próxima ação explícita.',
      'Casos acima de R$ 8 mil pedem mix entre explicação, prova de confiança e oferta modulada.',
    ],
    highlights: [
      { label: 'Score médio', value: '68/100', tone: 'neutral' },
      { label: 'Potencial negociável', value: '46%', tone: 'up' },
      { label: 'Alta inadimplência', value: '18%', tone: 'down' },
    ],
  },
  '360d': {
    average: 64,
    secondary: 52,
    trend: [
      { label: 'tri 1', value: 58 },
      { label: 'tri 2', value: 60 },
      { label: 'tri 3', value: 62 },
      { label: 'tri 4', value: 64 },
    ],
    distribution: [
      { label: 'Baixa', value: 24, color: '#E7E2FF' },
      { label: 'Média', value: 39, color: '#C7BCFF' },
      { label: 'Boa', value: 22, color: '#9186F5' },
      { label: 'Alta', value: 15, color: '#4431A0' },
    ],
    insights: [
      'Na janela de 360 dias, a negociação assistida passa a ter mais peso que lembretes simples.',
      'Tickets altos e jornadas longas respondem melhor quando o acordo aparece cedo e com opções claras.',
      'A carteira anual aumenta o valor potencial, mas alonga a conversão média sem uma régua calibrada.',
    ],
    highlights: [
      { label: 'Score médio', value: '64/100', tone: 'neutral' },
      { label: 'Potencial negociável', value: '52%', tone: 'up' },
      { label: 'Alta inadimplência', value: '21%', tone: 'down' },
    ],
  },
}

export const riskScores: Record<PeriodKey, ScoreSnapshot> = {
  '30d': {
    average: 386,
    secondary: 512,
    trend: [
      { label: 'sem 1', value: 298 },
      { label: 'sem 2', value: 332 },
      { label: 'sem 3', value: 361 },
      { label: 'sem 4', value: 386 },
    ],
    distribution: [
      { label: 'Baixo risco', value: 41, color: '#D9D4FF' },
      { label: 'Moderado', value: 31, color: '#A99CF9' },
      { label: 'Alto', value: 18, color: '#6B5AE0' },
      { label: 'Crítico', value: 10, color: '#4431A0' },
    ],
    insights: [
      '386 clientes estão em alto risco e pedem mudança de cadência ou canal imediatamente.',
      'A resistência elevada aparece em 512 casos com histórico de não resposta em canais digitais.',
      'A combinação atraso longo + ticket elevado representa o maior risco de degradação da carteira.',
    ],
    highlights: [
      { label: 'Alto risco', value: '386 clientes', tone: 'down' },
      { label: 'Resistência elevada', value: '512 casos', tone: 'down' },
      { label: 'Casos recuperáveis', value: '68%', tone: 'up' },
    ],
  },
  '90d': {
    average: 514,
    secondary: 702,
    trend: [
      { label: 'jan', value: 402 },
      { label: 'fev', value: 438 },
      { label: 'mar', value: 476 },
      { label: 'abr', value: 514 },
    ],
    distribution: [
      { label: 'Baixo risco', value: 38, color: '#D9D4FF' },
      { label: 'Moderado', value: 32, color: '#A99CF9' },
      { label: 'Alto', value: 20, color: '#6B5AE0' },
      { label: 'Crítico', value: 10, color: '#4431A0' },
    ],
    insights: [
      'Perfis resistentes cresceram junto com o valor médio das dívidas em atraso.',
      'O risco sobe mais rápido quando a régua repete o mesmo CTA em três contatos seguidos.',
      'Os casos críticos respondem melhor após troca de canal acompanhada de linguagem mais firme.',
    ],
    highlights: [
      { label: 'Alto risco', value: '514 clientes', tone: 'down' },
      { label: 'Resistência elevada', value: '702 casos', tone: 'down' },
      { label: 'Mudança de canal efetiva', value: '31%', tone: 'up' },
    ],
  },
  '180d': {
    average: 688,
    secondary: 986,
    trend: [
      { label: 'nov', value: 497 },
      { label: 'jan', value: 552 },
      { label: 'mar', value: 621 },
      { label: 'jun', value: 688 },
    ],
    distribution: [
      { label: 'Baixo risco', value: 34, color: '#D9D4FF' },
      { label: 'Moderado', value: 31, color: '#A99CF9' },
      { label: 'Alto', value: 23, color: '#6B5AE0' },
      { label: 'Crítico', value: 12, color: '#4431A0' },
    ],
    insights: [
      'O risco crítico já concentra parcela relevante do valor total em aberto.',
      'Casos antigos precisam de combinação entre firmeza, prova de saída e priorização comercial.',
      'Quanto mais tardia a mudança de estratégia, maior a erosão do potencial de recuperação.',
    ],
    highlights: [
      { label: 'Alto risco', value: '688 clientes', tone: 'down' },
      { label: 'Resistência elevada', value: '986 casos', tone: 'down' },
      { label: 'Janela de recuperação', value: '19 dias', tone: 'neutral' },
    ],
  },
  '360d': {
    average: 842,
    secondary: 1184,
    trend: [
      { label: 'tri 1', value: 612 },
      { label: 'tri 2', value: 688 },
      { label: 'tri 3', value: 761 },
      { label: 'tri 4', value: 842 },
    ],
    distribution: [
      { label: 'Baixo risco', value: 31, color: '#D9D4FF' },
      { label: 'Moderado', value: 30, color: '#A99CF9' },
      { label: 'Alto', value: 25, color: '#6B5AE0' },
      { label: 'Crítico', value: 14, color: '#4431A0' },
    ],
    insights: [
      'A visão anual mostra aumento constante de clientes que pedem escalonamento e mudança de canal.',
      'Casos com resistência elevada passam a carregar boa parte do valor total em aberto.',
      'Quanto mais longo o atraso, maior a importância da próxima ação diferente para preservar recuperabilidade.',
    ],
    highlights: [
      { label: 'Alto risco', value: '842 clientes', tone: 'down' },
      { label: 'Resistência elevada', value: '1.184 casos', tone: 'down' },
      { label: 'Janela de recuperação', value: '24 dias', tone: 'neutral' },
    ],
  },
}

export const segmentProfiles: Record<
  Extract<PageId, 'objectives' | 'explanatory' | 'negotiable' | 'resistant'>,
  SegmentProfile
> = {
  objectives: {
    id: 'objectives',
    label: 'Objetivos e resolutivos',
    accent: '#4431A0',
    summary: 'Respondem com rapidez e resolvem quando a mensagem é curta, clara e prática.',
    typicalBehavior: 'Baixa fricção, boa leitura de CTA e maior velocidade até o pagamento.',
    idealAction: 'Contato enxuto, link direto de pagamento e lembrete de consequência positiva.',
    stats: {
      '30d': { count: 1360, share: 26, averageTicket: 1890, expectedLift: 18 },
      '90d': { count: 1712, share: 25, averageTicket: 2140, expectedLift: 17 },
      '180d': { count: 2265, share: 25, averageTicket: 2410, expectedLift: 16 },
      '360d': { count: 2794, share: 24, averageTicket: 2580, expectedLift: 15 },
    },
    distribution: [
      { label: 'Resposta alta', value: 82, color: '#4431A0' },
      { label: 'Pagamento até 7 dias', value: 44, color: '#8B7CF8' },
      { label: 'Sensível a urgência', value: 31, color: '#D8D3FF' },
    ],
    signals: ['Preferem objetividade', 'Aceitam CTA imediato', 'Baixa necessidade de contexto'],
  },
  explanatory: {
    id: 'explanatory',
    label: 'Precisam de explicação',
    accent: '#5A47CF',
    summary: 'Precisam entender o porquê, o valor e o impacto para avançar com segurança.',
    typicalBehavior: 'Leem mais, clicam em detalhes e respondem melhor quando há transparência.',
    idealAction: 'Mensagem com decomposição da dívida, prazo, contexto e próximo passo claro.',
    stats: {
      '30d': { count: 1265, share: 24, averageTicket: 2240, expectedLift: 21 },
      '90d': { count: 1685, share: 25, averageTicket: 2480, expectedLift: 23 },
      '180d': { count: 2380, share: 26, averageTicket: 2780, expectedLift: 24 },
      '360d': { count: 3012, share: 27, averageTicket: 3120, expectedLift: 25 },
    },
    distribution: [
      { label: 'Engaja com contexto', value: 79, color: '#5A47CF' },
      { label: 'Pagamento após esclarecimento', value: 39, color: '#A99CF9' },
      { label: 'Sensível a confiança', value: 52, color: '#E4E0FF' },
    ],
    signals: ['Pedem clareza', 'Precisam confiar', 'Respondem melhor a detalhamento'],
  },
  negotiable: {
    id: 'negotiable',
    label: 'Negociáveis',
    accent: '#7D6CF1',
    summary: 'Têm intenção de resolver, mas dependem de flexibilidade para converter.',
    typicalBehavior: 'Questionam parcelas, vencimento e desconto; respondem bem a simulações.',
    idealAction: 'Oferecer acordo assistido com cenários simples e urgência moderada.',
    stats: {
      '30d': { count: 1520, share: 29, averageTicket: 2670, expectedLift: 27 },
      '90d': { count: 1954, share: 29, averageTicket: 3010, expectedLift: 29 },
      '180d': { count: 2617, share: 29, averageTicket: 3470, expectedLift: 31 },
      '360d': { count: 3368, share: 31, averageTicket: 3920, expectedLift: 33 },
    },
    distribution: [
      { label: 'Abertura a parcelamento', value: 84, color: '#7D6CF1' },
      { label: 'Fechamento com simulação', value: 46, color: '#BEB5FF' },
      { label: 'Sensível a desconto', value: 33, color: '#E5E1FF' },
    ],
    signals: ['Querem flexibilidade', 'Compararam opções', 'Alta resposta à oferta assistida'],
  },
  resistant: {
    id: 'resistant',
    label: 'Resistentes',
    accent: '#1D255A',
    summary: 'Exigem mudança de abordagem, canal ou escalonamento para evitar erosão da carteira.',
    typicalBehavior: 'Baixa resposta, maior atraso e pouca tolerância a mensagens repetitivas.',
    idealAction: 'Cadência mais firme com mudança de canal, reforço de consequência e próxima ação distinta.',
    stats: {
      '30d': { count: 1095, share: 21, averageTicket: 3140, expectedLift: 14 },
      '90d': { count: 1459, share: 21, averageTicket: 3520, expectedLift: 15 },
      '180d': { count: 1858, share: 20, averageTicket: 3960, expectedLift: 16 },
      '360d': { count: 2241, share: 18, averageTicket: 4380, expectedLift: 17 },
    },
    distribution: [
      { label: 'Não resposta digital', value: 73, color: '#1D255A' },
      { label: 'Mudança de canal necessária', value: 55, color: '#6D77C7' },
      { label: 'Escalonamento recomendado', value: 28, color: '#D8DDF9' },
    ],
    signals: ['Reagem a mudança de canal', 'Tolerância baixa à repetição', 'Pedem próxima ação diferente'],
  },
}

export const strategyProfiles: Record<
  Extract<PageId, 'direct' | 'explanatoryStrategy' | 'negotiation' | 'firm'>,
  StrategyProfile
> = {
  direct: {
    id: 'direct',
    label: 'Abordagem direta',
    accent: '#4431A0',
    summary: 'Curta, objetiva e com chamada para ação imediata.',
    tags: ['CTA único', 'Baixo atrito', 'Alta velocidade'],
    outcomes: ['Melhor para atraso curto', 'Converte rápido em WhatsApp', 'Baixa necessidade de contexto'],
    stats: {
      '30d': { cases: 1540, share: 29, expectedResult: 36, avgTime: '1,8 dia' },
      '90d': { cases: 1934, share: 28, expectedResult: 34, avgTime: '2,1 dias' },
      '180d': { cases: 2520, share: 28, expectedResult: 32, avgTime: '2,4 dias' },
      '360d': { cases: 3018, share: 27, expectedResult: 30, avgTime: '2,8 dias' },
    },
    cadence: [
      { label: 'Toque 1', value: 38 },
      { label: 'Toque 2', value: 31 },
      { label: 'Toque 3', value: 19 },
      { label: 'Toque 4', value: 12 },
    ],
  },
  explanatoryStrategy: {
    id: 'explanatoryStrategy',
    label: 'Abordagem explicativa',
    accent: '#5A47CF',
    summary: 'Explica contexto, detalha valor e reduz insegurança antes do CTA.',
    tags: ['Mais contexto', 'Construção de confiança', 'Valor detalhado'],
    outcomes: ['Reduz objeção', 'Aumenta compreensão', 'Funciona bem em e-mail e WhatsApp'],
    stats: {
      '30d': { cases: 1284, share: 24, expectedResult: 28, avgTime: '2,9 dias' },
      '90d': { cases: 1710, share: 25, expectedResult: 30, avgTime: '3,2 dias' },
      '180d': { cases: 2336, share: 26, expectedResult: 31, avgTime: '3,5 dias' },
      '360d': { cases: 2956, share: 27, expectedResult: 32, avgTime: '3,9 dias' },
    },
    cadence: [
      { label: 'Contexto', value: 24 },
      { label: 'Detalhe', value: 33 },
      { label: 'Reforço', value: 27 },
      { label: 'CTA', value: 16 },
    ],
  },
  negotiation: {
    id: 'negotiation',
    label: 'Negociação assistida',
    accent: '#7D6CF1',
    summary: 'Simula acordo, ancora parcelas e oferece o melhor formato para fechar.',
    tags: ['Parcelamento', 'Âncora de acordo', 'Simulação assistida'],
    outcomes: ['Maior ticket', 'Boa resposta em clientes flexíveis', 'Aumenta conversão com timing certo'],
    stats: {
      '30d': { cases: 980, share: 19, expectedResult: 33, avgTime: '3,4 dias' },
      '90d': { cases: 1312, share: 19, expectedResult: 35, avgTime: '3,8 dias' },
      '180d': { cases: 1778, share: 19, expectedResult: 37, avgTime: '4,1 dias' },
      '360d': { cases: 2258, share: 20, expectedResult: 39, avgTime: '4,6 dias' },
    },
    cadence: [
      { label: 'Proposta', value: 18 },
      { label: 'Ajuste', value: 29 },
      { label: 'Fechamento', value: 36 },
      { label: 'Confirmação', value: 17 },
    ],
  },
  firm: {
    id: 'firm',
    label: 'Abordagem firme',
    accent: '#1D255A',
    summary: 'Cadência mais incisiva para preservar recuperabilidade em casos resistentes.',
    tags: ['Escalonamento', 'Troca de canal', 'Próxima ação diferente'],
    outcomes: ['Recupera casos difíceis', 'Evita repetição improdutiva', 'Sinaliza urgência real'],
    stats: {
      '30d': { cases: 734, share: 14, expectedResult: 19, avgTime: '4,2 dias' },
      '90d': { cases: 1044, share: 15, expectedResult: 21, avgTime: '4,6 dias' },
      '180d': { cases: 1486, share: 16, expectedResult: 22, avgTime: '5,1 dias' },
      '360d': { cases: 1852, share: 17, expectedResult: 24, avgTime: '5,6 dias' },
    },
    cadence: [
      { label: 'Digital', value: 26 },
      { label: 'Mudança de canal', value: 31 },
      { label: 'Escalonamento', value: 25 },
      { label: 'Reentrada', value: 18 },
    ],
  },
}
