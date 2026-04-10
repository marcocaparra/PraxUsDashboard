export type PeriodKey = '30d' | '90d' | '180d' | '360d'
export type SectionId = 'nextActions' | 'dashboard' | 'scores' | 'segmentation' | 'strategies'
export type PageId =
  | 'nextActions'
  | 'overview'
  | 'demographics'
  | 'channels'
  | 'response'
  | 'payment'
  | 'risk'
  | 'confused'
  | 'evasive'
  | 'cautious'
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
  ticketRange: string
  delayRange: string
  tension: string
  landingConnection: string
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

export interface NextActionMetric {
  label: string
  value: string
  detail: string
  tone: 'primary' | 'neutral' | 'deep'
}

export interface NextActionItem {
  title: string
  trigger: string
  recommendation: string
  expectedImpact: string
  urgency: 'Agora' | 'Esta semana' | 'Monitorar'
  accent: string
}

export interface NextActionExperiment {
  title: string
  copy: string
}

export interface NextActionSnapshot {
  heroTitle: string
  heroSummary: string
  heroTags: string[]
  metrics: NextActionMetric[]
  actions: NextActionItem[]
  experiments: NextActionExperiment[]
  connectedSignals: string[]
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
    id: 'nextActions',
    label: 'Próximas ações',
    pages: [{ id: 'nextActions', label: 'Próxima melhor ação' }],
  },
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
      { id: 'confused', label: 'Confusa' },
      { id: 'evasive', label: 'Evasiva' },
      { id: 'cautious', label: 'Receosa' },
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
  nextActions: {
    section: 'nextActions',
    title: 'Próxima melhor ação',
    eyebrow: 'Descubra qual é a melhor ação pra tomar',
    description:
      'Camada acionável que cruza inadimplência, score, canal e persona para dizer o que a operação deve fazer agora.',
  },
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
  confused: {
    section: 'segmentation',
    title: 'Persona confusa',
    eyebrow: 'Persona comportamental',
    description:
      'Clientes que ainda não entenderam bem a origem da cobrança, o valor ou o caminho de pagamento e pedem explicação guiada.',
  },
  evasive: {
    section: 'segmentation',
    title: 'Persona evasiva',
    eyebrow: 'Persona comportamental',
    description:
      'Perfis que conhecem a dívida, mas evitam o contato por desgaste anterior, atrito com a empresa ou baixa disposição para reabrir conversa.',
  },
  cautious: {
    section: 'segmentation',
    title: 'Persona receosa',
    eyebrow: 'Persona comportamental',
    description:
      'Clientes que até querem resolver, mas precisam de prova de confiança para acreditar que a cobrança e o link são legítimos.',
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
      'Combina simulação de parcelas, ancoragem de acordo e timing ideal para destravar clientes receosos ou evasivos com potencial real de conversão.',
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
      { label: 'E-mail', value: 17, color: '#9186F5', note: 'Bom para personas que pedem mais contexto' },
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
      'Faixa 35-44 concentra o maior saldo em aberto e responde melhor quando a mensagem reduz dúvida logo no início.',
    ],
    alerts: [
      '317 clientes migraram de atraso curto para risco elevado nos últimos 10 dias.',
      'Perfis evasivos cresceram 1,2 p.p. na última semana da janela.',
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
      { label: 'E-mail', value: 21, color: '#6B5AE0', note: 'Importante quando a persona pede mais clareza' },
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
      'Clientes com atraso entre 16 e 30 dias tiveram maior ganho com cadência de clareza e prova de confiança.',
      'A combinação WhatsApp + SMS recuperou 22% mais que canal único nessa janela.',
    ],
    alerts: [
      'Alta concentração de ticket elevado na faixa 45-54 exige ritmo de contato mais fino.',
      'Cresceu a sensibilidade a acordo em perfis evasivos de ticket médio.',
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
      'Personas evasiva e confusa somam mais da metade do valor total em cobrança.',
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
      'Casos evasivos cresceram ao longo do ano e pedem mais espaço para cadências firmes e troca de canal.',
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
      'Mensagens enviadas entre 9h e 11h elevaram o score em 6 pontos para a persona confusa.',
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
      'O score segue forte, mas cai em jornadas acima de 30 dias sem reforço de clareza e confiança.',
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
      'Clientes evasivos puxam a dispersão do score e pedem priorização operacional.',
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
      'Pagamento acelera quando há proposta de acordo já no segundo toque para clientes evasivos com abertura comercial.',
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
      'Personas confusas melhoram o score quando o valor é decomposto e os próximos passos ficam claros.',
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
      { label: 'Potencial de acordo', value: '46%', tone: 'up' },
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
      { label: 'Potencial de acordo', value: '52%', tone: 'up' },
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
      'Perfis evasivos cresceram junto com o valor médio das dívidas em atraso.',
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
  Extract<PageId, 'confused' | 'evasive' | 'cautious'>,
  SegmentProfile
> = {
  confused: {
    id: 'confused',
    label: 'Confusa',
    accent: '#4431A0',
    summary: 'Quer entender de onde vem a cobrança, por que está sendo acionada e como pode pagar sem se perder no processo.',
    typicalBehavior: 'Lê a mensagem, mas trava quando falta contexto, decomposição do valor ou passo a passo muito claro.',
    idealAction: 'Abrir com contexto simples, detalhar origem da cobrança e guiar o próximo passo com CTA único.',
    ticketRange: 'R$ 4 mil a R$ 5 mil',
    delayRange: '10 a 20 dias',
    tension: 'Dúvida sobre origem, valor e caminho de pagamento.',
    landingConnection: 'Amostras vivas conectadas à landing ajudam a testar roteiro de clareza e decomposição do valor.',
    stats: {
      '30d': { count: 1720, share: 33, averageTicket: 4280, expectedLift: 22 },
      '90d': { count: 2238, share: 33, averageTicket: 4460, expectedLift: 24 },
      '180d': { count: 2982, share: 32, averageTicket: 4680, expectedLift: 25 },
      '360d': { count: 3474, share: 31, averageTicket: 4920, expectedLift: 26 },
    },
    distribution: [
      { label: 'Engaja quando há contexto', value: 83, color: '#4431A0' },
      { label: 'Pede decomposição do valor', value: 61, color: '#8B7CF8' },
      { label: 'Converte após passo a passo', value: 47, color: '#D8D3FF' },
    ],
    signals: ['Pergunta de onde vem a dívida', 'Precisa de explicação simples', 'Responde melhor a CTA guiado'],
  },
  evasive: {
    id: 'evasive',
    label: 'Evasiva',
    accent: '#5A47CF',
    summary: 'Sabe que existe uma pendência, mas evita contato por trauma anterior, fricção com a empresa ou desgaste relacional.',
    typicalBehavior: 'Ignora os primeiros toques, posterga resposta e melhora quando a régua muda canal e reduz repetição.',
    idealAction: 'Trocar o canal, reconhecer o atrito com linguagem adulta e oferecer reentrada com proposta objetiva.',
    ticketRange: 'R$ 6 mil a R$ 15 mil',
    delayRange: '50 a 70 dias',
    tension: 'Evita contato por atrito prévio e baixa tolerância a mensagens repetidas.',
    landingConnection: 'Os exemplos vivos sincronizados com a landing ajudam a validar os gatilhos de reentrada e desgaste.',
    stats: {
      '30d': { count: 1840, share: 35, averageTicket: 9180, expectedLift: 18 },
      '90d': { count: 2445, share: 36, averageTicket: 9620, expectedLift: 20 },
      '180d': { count: 3360, share: 37, averageTicket: 10140, expectedLift: 22 },
      '360d': { count: 4251, share: 38, averageTicket: 10880, expectedLift: 24 },
    },
    distribution: [
      { label: 'Exige mudança de canal', value: 78, color: '#5A47CF' },
      { label: 'Reentra após reconhecimento de atrito', value: 49, color: '#A99CF9' },
      { label: 'Satura com repetição de CTA', value: 66, color: '#E4E0FF' },
    ],
    signals: ['Evita responder no WhatsApp', 'Melhora com voz ou canal alternativo', 'Precisa de reentrada sem pressão cega'],
  },
  cautious: {
    id: 'cautious',
    label: 'Receosa',
    accent: '#7D6CF1',
    summary: 'Quer resolver, mas trava quando não enxerga prova de legitimidade, segurança do link e confiança na abordagem.',
    typicalBehavior: 'Pergunta se é golpe, valida domínio, compara mensagem com histórico e só avança quando sente proteção.',
    idealAction: 'Começar com prova de legitimidade, assinatura da marca, domínio validado e CTA de segurança antes do pagamento.',
    ticketRange: 'R$ 1,5 mil a R$ 2,5 mil',
    delayRange: '5 a 15 dias',
    tension: 'Medo de golpe e desconfiança sobre a autenticidade da cobrança.',
    landingConnection: 'Jaqueline, Gabriela e Maurício aparecem como amostras sincronizadas para mostrar continuidade com a landing.',
    stats: {
      '30d': { count: 1680, share: 32, averageTicket: 1960, expectedLift: 26 },
      '90d': { count: 2107, share: 31, averageTicket: 2080, expectedLift: 28 },
      '180d': { count: 2728, share: 30, averageTicket: 2190, expectedLift: 29 },
      '360d': { count: 3479, share: 31, averageTicket: 2340, expectedLift: 31 },
    },
    distribution: [
      { label: 'Valida domínio antes de clicar', value: 81, color: '#7D6CF1' },
      { label: 'Converte após prova de segurança', value: 58, color: '#BEB5FF' },
      { label: 'Reage a assinatura de marca', value: 62, color: '#E5E1FF' },
    ],
    signals: ['Pergunta se o link é oficial', 'Confia quando vê prova de marca', 'Responde melhor a proteção e transparência'],
  },
}

export const nextActionPlansByPeriod: Record<PeriodKey | 'all', NextActionSnapshot> = {
  '30d': {
    heroTitle: 'Quatro movimentos já podem reduzir a fricção da carteira curta.',
    heroSummary:
      'A IA leu aumento de inadimplência leve, bons sinais em WhatsApp e insegurança crescente em perfis receosos. A próxima melhor ação é ajustar clareza e confiança antes de escalar pressão.',
    heroTags: ['Próximas ações'],
    metrics: [
      { label: 'Frentes priorizadas', value: '4', detail: 'Ações acionáveis agora', tone: 'primary' },
      { label: 'Persona crítica', value: 'Receosa', detail: 'Mais sensível a prova de legitimidade', tone: 'deep' },
      { label: 'Canal líder', value: 'WhatsApp', detail: 'Ainda sustenta a melhor resposta', tone: 'neutral' },
      { label: 'Janela dominante', value: '5 a 20 dias', detail: 'Onde o ajuste tem ganho mais rápido', tone: 'neutral' },
    ],
    actions: [
      {
        title: 'Reforçar prova de legitimidade nas cobranças iniciais',
        trigger: 'Receosos validam o link antes de clicar e estão travando pagamentos de baixo ticket.',
        recommendation: 'Inserir assinatura de marca, domínio oficial e frase de segurança já no primeiro toque digital.',
        expectedImpact: 'Reduz objeção de golpe e aumenta clique qualificado nas primeiras 24h.',
        urgency: 'Agora',
        accent: '#7D6CF1',
      },
      {
        title: 'Desmembrar a cobrança para perfis confusos',
        trigger: 'Boa parte da carteira curta ainda pergunta de onde veio o valor e como pagar.',
        recommendation: 'Adicionar decomposição simples da dívida e CTA guiado em uma única linha de ação.',
        expectedImpact: 'Eleva compreensão e evita abandono antes do pagamento.',
        urgency: 'Agora',
        accent: '#4431A0',
      },
      {
        title: 'Segurar voz e preservar WhatsApp para atraso curto',
        trigger: 'O canal principal ainda performa bem e escalonamento cedo reduz eficiência.',
        recommendation: 'Manter digital como primeiro eixo e só mudar canal quando houver dois sinais reais de fricção.',
        expectedImpact: 'Preserva velocidade sem elevar custo operacional.',
        urgency: 'Esta semana',
        accent: '#5A47CF',
      },
      {
        title: 'Monitorar primeiros sinais de evasão',
        trigger: 'Casos com histórico de atrito começam a sumir após o segundo toque repetido.',
        recommendation: 'Marcar fuga leve e preparar reentrada com linguagem menos genérica.',
        expectedImpact: 'Evita que a carteira curta migre cedo para risco desnecessário.',
        urgency: 'Monitorar',
        accent: '#1D255A',
      },
    ],
    experiments: [
      { title: 'Teste A/B de prova de segurança', copy: 'Comparar CTA com e sem frase de legitimidade no primeiro toque receoso.' },
      { title: 'Micro-roteiro de clareza', copy: 'Testar versão com “origem + valor + como pagar” para personas confusas.' },
    ],
    connectedSignals: [
      'A IA já saiu do modo “só relatório” e está priorizando o que deve ser ajustado agora.',
      'Os exemplos vivos sincronizados com a landing ajudam a validar clareza, medo de golpe e fuga de contato.',
      'O ganho mais rápido está em reduzir dúvida antes de aumentar pressão.',
    ],
  },
  '90d': {
    heroTitle: 'A carteira trimestral pede ajuste de canal, confiança e reentrada.',
    heroSummary:
      'Com inadimplência em 8,6% e crescimento dos casos de risco, a IA indica menos repetição de CTA e mais decisões por persona. O foco agora é não deixar WhatsApp carregar sozinho jornadas que já precisam de mudança.',
    heroTags: ['Próximas ações'],
    metrics: [
      { label: 'Frentes priorizadas', value: '5', detail: 'Ações com impacto imediato', tone: 'primary' },
      { label: 'Maior alerta', value: 'Evasiva', detail: 'Exige reentrada e troca de canal', tone: 'deep' },
      { label: 'Risco em alta', value: '514 casos', detail: 'Clientes já pedem ação diferente', tone: 'neutral' },
      { label: 'Canal a revisar', value: 'WhatsApp', detail: 'Perde força quando repete CTA', tone: 'neutral' },
    ],
    actions: [
      {
        title: 'Migrar evasivos para voz assistida e e-mail de reabertura',
        trigger: 'Perfis evasivos estão acumulando 50 a 70 dias de atraso e ignorando cadência digital repetitiva.',
        recommendation: 'Trocar o terceiro toque por voz assistida ou e-mail com reconhecimento de atrito e proposta objetiva.',
        expectedImpact: 'Recupera diálogo em casos que já não respondem ao canal dominante.',
        urgency: 'Agora',
        accent: '#5A47CF',
      },
      {
        title: 'Criar trilha de confiança antes da cobrança para receosos',
        trigger: 'Baixo ticket continua travando quando falta legitimidade explícita do contato.',
        recommendation: 'Abrir a jornada com prova de marca e só depois exibir link ou instrução de pagamento.',
        expectedImpact: 'Aumenta clique e pagamento sem elevar pressão comercial.',
        urgency: 'Agora',
        accent: '#7D6CF1',
      },
      {
        title: 'Descer o nível de abstração para personas confusas',
        trigger: 'Mensagens muito genéricas fazem a pessoa voltar para perguntas básicas.',
        recommendation: 'Trocar mensagens amplas por roteiros com origem, valor, parcela possível e passo seguinte.',
        expectedImpact: 'Acelera entendimento e reduz atrito logo no início da conversa.',
        urgency: 'Esta semana',
        accent: '#4431A0',
      },
      {
        title: 'Marcar repetição improdutiva como evento de risco',
        trigger: 'O score de risco sobe quando o mesmo CTA é repetido por três contatos seguidos.',
        recommendation: 'Usar a terceira tentativa como gatilho de mudança de canal ou mudança de argumento.',
        expectedImpact: 'Diminui erosão do potencial de recuperação.',
        urgency: 'Esta semana',
        accent: '#1D255A',
      },
      {
        title: 'Monitorar concentração de atraso em 45-54 anos',
        trigger: 'A faixa 45-54 concentra saldo alto e responde pior quando a régua acelera demais.',
        recommendation: 'Aplicar cadência mais previsível e menos urgente para esse recorte.',
        expectedImpact: 'Melhora resposta sem criar resistência desnecessária.',
        urgency: 'Monitorar',
        accent: '#6D77C7',
      },
    ],
    experiments: [
      { title: 'Reentrada com reconhecimento de atrito', copy: 'Comparar abertura neutra versus abertura que admite desgaste anterior em evasivos.' },
      { title: 'CTA de segurança progressiva', copy: 'Testar fluxo em duas etapas para receosos antes de expor link final.' },
    ],
    connectedSignals: [
      'A decisão recomendada muda por persona, não por média da carteira.',
      'O dashboard agora já entrega o próximo movimento esperado pelo time comercial.',
      'As amostras vivas que aparecem na narrativa também sustentam a coerência com a landing.',
    ],
  },
  '180d': {
    heroTitle: 'Semestre pede menos insistência cega e mais roteamento por valor e confiança.',
    heroSummary:
      'Na janela de 180 dias, a IA vê crescimento consistente de risco e alongamento de jornada. O próximo passo é separar melhor quem precisa de explicação, quem precisa de reentrada e quem precisa de prova de segurança.',
    heroTags: ['Próximas ações'],
    metrics: [
      { label: 'Frentes priorizadas', value: '5', detail: 'Ações com impacto estrutural', tone: 'primary' },
      { label: 'Maior ticket', value: 'Evasiva', detail: 'Valor alto e atraso longo', tone: 'deep' },
      { label: 'Pressão de risco', value: '688 casos', detail: 'Clientes em alto risco', tone: 'neutral' },
      { label: 'Ganho mais limpo', value: 'Receosa', detail: 'Confiança ainda converte rápido', tone: 'neutral' },
    ],
    actions: [
      {
        title: 'Escalonar evasivos por valor e histórico de atrito',
        trigger: 'Evasivos concentram tíquete alto e pouca tolerância a toque digital repetido.',
        recommendation: 'Separar evasivos com histórico comercial ruim e enviar para trilha humana ou voz com proposta objetiva.',
        expectedImpact: 'Recupera valor alto antes que a janela piore.',
        urgency: 'Agora',
        accent: '#1D255A',
      },
      {
        title: 'Formalizar bloco fixo de legitimidade para receosos',
        trigger: 'Mesmo com atraso menor, receosos seguem bloqueando avanço quando a confiança é baixa.',
        recommendation: 'Padronizar prova de legitimidade no topo de todas as jornadas digitais sensíveis.',
        expectedImpact: 'Reduz dúvida e preserva conversão em tíquete baixo e médio.',
        urgency: 'Agora',
        accent: '#7D6CF1',
      },
      {
        title: 'Reescrever trilha confusa para linguagem operacional',
        trigger: 'Perfis confusos seguem travando quando a mensagem fala em abstração e não em passo concreto.',
        recommendation: 'Transformar cobrança em instrução direta: origem, valor, prazo, ação e suporte.',
        expectedImpact: 'Encurta tempo até resposta útil.',
        urgency: 'Esta semana',
        accent: '#4431A0',
      },
      {
        title: 'Usar score para impedir repetição improdutiva',
        trigger: 'Casos de risco pioram quando a régua insiste sem variar argumento ou canal.',
        recommendation: 'Criar trava automática para trocar linguagem ou canal após sinal de queda de resposta.',
        expectedImpact: 'Preserva recuperabilidade e reduz desperdício operacional.',
        urgency: 'Esta semana',
        accent: '#5A47CF',
      },
      {
        title: 'Monitorar concentração em faixas 45-54 e 55+',
        trigger: 'A dívida longa com valor mais alto fica mais densa nesses recortes.',
        recommendation: 'Cruzar faixa etária com persona antes de definir cadência final.',
        expectedImpact: 'Gera operação menos genérica e mais segura.',
        urgency: 'Monitorar',
        accent: '#6D77C7',
      },
    ],
    experiments: [
      { title: 'Fila humana seletiva', copy: 'Testar escalonamento manual apenas para evasivos de alto ticket e risco crescente.' },
      { title: 'Template de legitimidade persistente', copy: 'Comparar prova de segurança fixa versus contextualizada ao canal.' },
    ],
    connectedSignals: [
      'A IA passa a decidir com base em fricção real e não só em score médio.',
      'O semestre mostra que clareza, reentrada e confiança precisam operar juntas.',
      'Os nomes usados na narrativa da landing agora também amarram a leitura de persona aqui dentro.',
    ],
  },
  '360d': {
    heroTitle: 'Na visão anual, a próxima melhor ação é proteger recuperabilidade antes do desgaste total.',
    heroSummary:
      'A carteira anual amplia valor, risco e cansaço operacional. A IA recomenda parar a repetição, elevar inteligência de canal e usar persona como gatilho de decisão antes que o caso escale de vez.',
    heroTags: ['Próximas ações'],
    metrics: [
      { label: 'Frentes priorizadas', value: '5', detail: 'Ações de preservação da carteira', tone: 'primary' },
      { label: 'Risco máximo', value: '842 casos', detail: 'Casos em alto risco', tone: 'deep' },
      { label: 'Persona mais cara', value: 'Evasiva', detail: 'Tíquete alto e baixa resposta', tone: 'neutral' },
      { label: 'Janela sensível', value: '50+ dias', detail: 'Onde repetir custa mais caro', tone: 'neutral' },
    ],
    actions: [
      {
        title: 'Interromper repetição improdutiva em evasivos anuais',
        trigger: 'A carteira longa aumenta o desgaste e piora a chance de reentrada quando a régua insiste no mesmo formato.',
        recommendation: 'Usar mudança de canal como padrão após queda de resposta e disparar trilha humana para alto valor.',
        expectedImpact: 'Segura perda de recuperabilidade em casos caros.',
        urgency: 'Agora',
        accent: '#1D255A',
      },
      {
        title: 'Ancorar confiança em toda cobrança sensível',
        trigger: 'Receosos continuam reagindo ao medo de golpe, mesmo na visão anual.',
        recommendation: 'Padronizar elementos de legitimidade em todos os toques, inclusive nos de reativação.',
        expectedImpact: 'Evita bloqueio emocional em dívidas que ainda são pagáveis.',
        urgency: 'Agora',
        accent: '#7D6CF1',
      },
      {
        title: 'Redesenhar a primeira mensagem para confusos',
        trigger: 'Sem clareza, a persona confusa adiciona ruído e atrasa o começo da conversa.',
        recommendation: 'Começar com contexto operacional e CTA didático, reduzindo qualquer ambiguidade.',
        expectedImpact: 'Acelera resposta útil em jornadas que ainda têm espaço para recuperação.',
        urgency: 'Esta semana',
        accent: '#4431A0',
      },
      {
        title: 'Usar scores como gatilho de reordenação, não só de leitura',
        trigger: 'O risco cresce continuamente ao longo do ano e não pode virar só relatório.',
        recommendation: 'Quando risco e evasão sobem juntos, mover o caso automaticamente para trilha de ação diferente.',
        expectedImpact: 'Transforma score em decisão operacional real.',
        urgency: 'Esta semana',
        accent: '#5A47CF',
      },
      {
        title: 'Monitorar erosão por faixa etária e valor',
        trigger: 'Faixas mais maduras carregam mais saldo e respondem mal à urgência genérica.',
        recommendation: 'Cruzar valor, persona e faixa etária antes de acionar estratégia final.',
        expectedImpact: 'Gera trilha mais precisa e menos desperdício de contato.',
        urgency: 'Monitorar',
        accent: '#6D77C7',
      },
    ],
    experiments: [
      { title: 'Gatilho automático de mudança de canal', copy: 'Testar uma regra que troca o canal assim que risco e evasão sobem juntos.' },
      { title: 'Ranking de confiança por template', copy: 'Medir quais aberturas elevam legitimidade percebida em jornadas longas.' },
    ],
    connectedSignals: [
      'A leitura anual reforça a tese de que a IA deve sugerir a próxima ação, não só mostrar o dado.',
      'Clareza, confiança e reentrada continuam sendo os três eixos que conectam landing e dashboard.',
      'O ganho maior agora vem de decidir cedo o próximo movimento, antes de aumentar a pressão.',
    ],
  },
  all: {
    heroTitle: 'A IA já prioriza as decisões que mais preservam conversão e recuperabilidade.',
    heroSummary:
      'Quando juntamos as quatro janelas, o padrão fica claro: receosos pedem legitimidade, confusos pedem explicação guiada e evasivos pedem mudança real de canal. A próxima melhor ação é operar por persona, não por média.',
    heroTags: ['Próximas ações'],
    metrics: [
      { label: 'Frentes priorizadas', value: '5', detail: 'Leitura consolidada de 4 janelas', tone: 'primary' },
      { label: 'Persona mais crítica', value: 'Evasiva', detail: 'Maior valor e maior desgaste', tone: 'deep' },
      { label: 'Ganho rápido', value: 'Receosa', detail: 'Confiança ainda responde cedo', tone: 'neutral' },
      { label: 'Ajuste estrutural', value: 'Confusa', detail: 'Clareza precisa virar padrão', tone: 'neutral' },
    ],
    actions: [
      {
        title: 'Padronizar legitimidade em toda a régua',
        trigger: 'Receosos aparecem em todas as janelas e bloqueiam conversão por medo de golpe.',
        recommendation: 'Usar domínio oficial, assinatura de marca e prova de segurança como bloco fixo da jornada.',
        expectedImpact: 'Reduz travas emocionais e aumenta clique qualificado.',
        urgency: 'Agora',
        accent: '#7D6CF1',
      },
      {
        title: 'Transformar clareza em camada base para confusos',
        trigger: 'A persona confusa segue pedindo explicação simples antes de agir.',
        recommendation: 'Descrever origem, valor e forma de pagamento antes de qualquer urgência forte.',
        expectedImpact: 'Melhora entendimento e reduz perguntas repetidas.',
        urgency: 'Agora',
        accent: '#4431A0',
      },
      {
        title: 'Mover evasivos para trilha de reentrada e canal alternativo',
        trigger: 'Evasivos concentram tíquete mais alto e pioram quando o canal não muda.',
        recommendation: 'Criar regra fixa de mudança de canal e reentrada assistida para desgaste comercial.',
        expectedImpact: 'Preserva valor alto e reduz fuga prolongada.',
        urgency: 'Esta semana',
        accent: '#1D255A',
      },
      {
        title: 'Usar score como disparador de ação e não só de leitura',
        trigger: 'Risco sobe junto com repetição improdutiva e canal mal escolhido.',
        recommendation: 'Amarrar score, persona e canal para disparar automaticamente a próxima ação.',
        expectedImpact: 'Dá ao time comercial uma IA realmente executiva.',
        urgency: 'Esta semana',
        accent: '#5A47CF',
      },
      {
        title: 'Monitorar coerência entre dashboard e landing',
        trigger: 'A narrativa do produto depende de mostrar exemplos vivos consistentes nos dois ambientes.',
        recommendation: 'Manter as amostras vivas conectadas entre simulação de persona, landing e dashboard.',
        expectedImpact: 'Fortalece demo, marketing e operação em uma mesma leitura.',
        urgency: 'Monitorar',
        accent: '#6D77C7',
      },
    ],
    experiments: [
      { title: 'Orquestração por persona', copy: 'Testar uma régua que muda template, canal e CTA com base na persona detectada.' },
      { title: 'Próxima ação automática', copy: 'Comparar operação guiada por dado versus operação guiada por recomendação pronta da IA.' },
    ],
    connectedSignals: [
      'O dashboard deixa claro o que agir agora, não só o que aconteceu.',
      'Gabriela, Jaqueline e Maurício aparecem como amostras vivas que conectam dashboard e landing sem travar a leitura visual.',
      'A principal melhoria da suíte é fazer score, canal e persona virarem movimento operacional de verdade.',
    ],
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
    summary: 'Cadência mais incisiva para preservar recuperabilidade em casos evasivos ou tickets altos que já saturaram o WhatsApp.',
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
