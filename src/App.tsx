import { Children, type ReactNode, startTransition, useEffect, useState } from 'react'
import { Bell, ChevronRight, CircleDashed } from 'lucide-react'

import { MobileSidebarButton, Sidebar } from './components/Sidebar'
import {
  AreaChart,
  BarList,
  DistributionBars,
  DonutCard,
  InsightList,
  MetricCard,
  PeriodPills,
  SectionBadge,
  SectionIntro,
  SpotlightCard,
  StatPillGrid,
  Surface,
} from './components/dashboard-ui'
import {
  navigation,
  nextActionPlansByPeriod,
  overviewByPeriod,
  pageMeta,
  paymentScores,
  periodOptions,
  responseScores,
  riskScores,
  segmentProfiles,
  strategyProfiles,
  type PageId,
  type PeriodKey,
  type SectionId,
} from './data/dashboardData'
import { formatCurrency, formatInteger, formatPercent } from './lib/format'

const expandedByDefault: Record<SectionId, boolean> = {
  nextActions: false,
  dashboard: true,
  scores: false,
  segmentation: false,
  strategies: false,
}

function joinClassNames(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(' ')
}

function MobileRail({
  children,
  className,
  itemClassName,
}: {
  children: ReactNode
  className?: string
  itemClassName?: string
}) {
  return (
    <div className={joinClassNames('mobile-rail w-full min-w-0 max-w-full gap-4 md:grid', className)}>
      {Children.toArray(children).map((child, index) => (
        <div key={index} className={joinClassNames('mobile-rail-item max-w-full md:min-w-0', itemClassName)}>
          {child}
        </div>
      ))}
    </div>
  )
}

type PeriodFilter = PeriodKey | 'all'

const basePeriods: PeriodKey[] = ['30d', '90d', '180d', '360d']

function sum(values: number[]) {
  return values.reduce((total, value) => total + value, 0)
}

function average(values: number[], digits = 0) {
  if (!values.length) return 0
  const factor = 10 ** digits
  return Math.round((sum(values) / values.length) * factor) / factor
}

function aggregateTrendSeries(seriesList: Array<{ label: string; value: number }[]>) {
  const base = seriesList[seriesList.length - 1] ?? []
  return base.map((point) => {
    const values = seriesList
      .map((series) => series.find((p) => p.label === point.label)?.value)
      .filter((v): v is number => v !== undefined)
    return { label: point.label, value: average(values.length ? values : [point.value], 1) }
  })
}

function aggregateBars<T extends { label: string; value: number; color: string; note?: string }>(
  seriesList: T[][],
): T[] {
  const base = seriesList[seriesList.length - 1] ?? []
  return base.map((point, index) => ({
    ...point,
    value: average(seriesList.map((series) => series[index]?.value ?? point.value)),
    note: point.note ?? seriesList.map((series) => series[index]?.note).find(Boolean),
  }))
}

function uniqueItems(groups: string[][], limit: number) {
  return [...new Set(groups.flat())].slice(0, limit)
}

function formatAverageDays(values: string[]) {
  const numericValues = values
    .map((value) => Number.parseFloat(value.replace(' dias', '').replace(' dia', '').replace(',', '.')))
    .filter((value) => Number.isFinite(value))
  const result = average(numericValues, 1).toFixed(1).replace('.', ',')
  return `${result} dias`
}

const aggregateOverviewSnapshot = (() => {
  const snapshots = basePeriods.map((period) => overviewByPeriod[period])

  return {
    kpis: {
      totalClients: sum(snapshots.map((snapshot) => snapshot.kpis.totalClients)),
      totalInCollection: sum(snapshots.map((snapshot) => snapshot.kpis.totalInCollection)),
      openValue: sum(snapshots.map((snapshot) => snapshot.kpis.openValue)),
      analyzedByAi: sum(snapshots.map((snapshot) => snapshot.kpis.analyzedByAi)),
      delinquencyRate: average(snapshots.map((snapshot) => snapshot.kpis.delinquencyRate), 1),
    },
    trend: aggregateTrendSeries(snapshots.map((snapshot) => snapshot.trend)),
    channels: aggregateBars(snapshots.map((snapshot) => snapshot.channels)),
    gender: aggregateBars(snapshots.map((snapshot) => snapshot.gender)),
    ages: aggregateBars(snapshots.map((snapshot) => snapshot.ages)),
    highlights: uniqueItems(snapshots.map((snapshot) => snapshot.highlights), 3),
    alerts: uniqueItems(snapshots.map((snapshot) => snapshot.alerts), 3),
  }
})()

const aggregateResponseScore = {
  average: average(basePeriods.map((period) => responseScores[period].average)),
  secondary: average(basePeriods.map((period) => responseScores[period].secondary)),
  trend: aggregateTrendSeries(basePeriods.map((period) => responseScores[period].trend)),
  distribution: aggregateBars(basePeriods.map((period) => responseScores[period].distribution)),
  insights: uniqueItems(basePeriods.map((period) => responseScores[period].insights), 3),
}

const aggregatePaymentScore = {
  average: average(basePeriods.map((period) => paymentScores[period].average)),
  secondary: average(basePeriods.map((period) => paymentScores[period].secondary)),
  trend: aggregateTrendSeries(basePeriods.map((period) => paymentScores[period].trend)),
  distribution: aggregateBars(basePeriods.map((period) => paymentScores[period].distribution)),
  insights: uniqueItems(basePeriods.map((period) => paymentScores[period].insights), 3),
}

const aggregateRiskScore = {
  average: average(basePeriods.map((period) => riskScores[period].average)),
  secondary: average(basePeriods.map((period) => riskScores[period].secondary)),
  trend: aggregateTrendSeries(basePeriods.map((period) => riskScores[period].trend)),
  distribution: aggregateBars(basePeriods.map((period) => riskScores[period].distribution)),
  insights: uniqueItems(basePeriods.map((period) => riskScores[period].insights), 3),
}

function getOverviewSnapshot(period: PeriodFilter) {
  return period === 'all' ? aggregateOverviewSnapshot : overviewByPeriod[period]
}

function getScoreSnapshot(kind: 'response' | 'payment' | 'risk', period: PeriodFilter) {
  if (period === 'all') {
    return kind === 'response' ? aggregateResponseScore : kind === 'payment' ? aggregatePaymentScore : aggregateRiskScore
  }

  return kind === 'response' ? responseScores[period] : kind === 'payment' ? paymentScores[period] : riskScores[period]
}

function getNextActionPlan(period: PeriodFilter) {
  return nextActionPlansByPeriod[period]
}

function getSegmentStats(
  stats: Record<
    PeriodKey,
    {
      count: number
      share: number
      averageTicket: number
      expectedLift: number
    }
  >,
  period: PeriodFilter,
) {
  if (period !== 'all') return stats[period]

  return {
    count: sum(basePeriods.map((entry) => stats[entry].count)),
    share: average(basePeriods.map((entry) => stats[entry].share)),
    averageTicket: average(basePeriods.map((entry) => stats[entry].averageTicket)),
    expectedLift: average(basePeriods.map((entry) => stats[entry].expectedLift)),
  }
}

function getStrategyStats(
  stats: Record<
    PeriodKey,
    {
      cases: number
      share: number
      expectedResult: number
      avgTime: string
    }
  >,
  period: PeriodFilter,
) {
  if (period !== 'all') return stats[period]

  return {
    cases: sum(basePeriods.map((entry) => stats[entry].cases)),
    share: average(basePeriods.map((entry) => stats[entry].share)),
    expectedResult: average(basePeriods.map((entry) => stats[entry].expectedResult)),
    avgTime: formatAverageDays(basePeriods.map((entry) => stats[entry].avgTime)),
  }
}

function App() {
  const [activePeriod, setActivePeriod] = useState<PeriodFilter>('90d')
  const [activePage, setActivePage] = useState<PageId>('overview')
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [expandedSections, setExpandedSections] = useState<Record<SectionId, boolean>>(expandedByDefault)
  const [subscribedPages, setSubscribedPages] = useState<Partial<Record<PageId, boolean>>>(() => {
    try {
      const saved = window.localStorage.getItem('praxus-dashboard-subscriptions')
      return saved ? (JSON.parse(saved) as Partial<Record<PageId, boolean>>) : {}
    } catch {
      return {}
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem('praxus-dashboard-subscriptions', JSON.stringify(subscribedPages))
    } catch {
      // Ignore storage issues in the demo environment.
    }
  }, [subscribedPages])

  const meta = pageMeta[activePage] ?? pageMeta['overview']
  const snapshot = getOverviewSnapshot(activePeriod)
  const activeSectionLabel = navigation.find((group) => group.id === meta.section)?.label ?? 'Dashboard'
  const isSubscribed = Boolean(subscribedPages[activePage])

  const handleSelectPage = (page: PageId, section: SectionId) => {
    startTransition(() => {
      setActivePage(page)
      setExpandedSections((current) => ({ ...current, [section]: true }))
      setMobileSidebarOpen(false)
    })
  }

  const handleToggleSection = (section: SectionId) => {
    const group = navigation.find((entry) => entry.id === section)
    startTransition(() => {
      setExpandedSections((current) => ({ ...current, [section]: !current[section] }))
      if (!expandedSections[section] && group) {
        setActivePage(group.pages[0].id)
      }
    })
  }

  const handleChangePeriod = (value: string) => {
    startTransition(() => {
      setActivePeriod(value as PeriodFilter)
    })
  }

  const handleToggleSubscription = () => {
    setSubscribedPages((current) => ({
      ...current,
      [activePage]: !current[activePage],
    }))
  }

  return (
    <div className="min-h-screen px-4 py-5 text-[#16183d] antialiased sm:px-5 lg:h-screen lg:overflow-hidden lg:px-6 xl:px-7">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="grid-halo" />
        <div className="absolute left-[-8%] top-[8%] h-[28rem] w-[28rem] rounded-full bg-[#dfe4fb]/55 blur-[120px]" />
        <div className="absolute right-[-6%] top-[-6%] h-[22rem] w-[22rem] rounded-full bg-[#e7eafe]/68 blur-[120px]" />
        <div className="absolute bottom-[-12%] left-[30%] h-[18rem] w-[18rem] rounded-full bg-[#f3f5fe]/92 blur-[96px]" />
      </div>

      <div className="relative mx-auto flex w-full max-w-[1488px] items-start justify-start gap-4 xl:justify-center xl:gap-5 lg:h-[calc(100vh-2.5rem)]">
        <Sidebar
          navigation={navigation}
          activePage={activePage}
          expandedSections={expandedSections}
          mobileOpen={mobileSidebarOpen}
          collapsed={sidebarCollapsed}
          onCloseMobile={() => setMobileSidebarOpen(false)}
          onToggleCollapse={() => setSidebarCollapsed((current) => !current)}
          onExpandFromCollapsed={(section) => {
            startTransition(() => {
              setSidebarCollapsed(false)
              setExpandedSections((current) => ({ ...current, [section]: true }))
            })
          }}
          onToggleSection={handleToggleSection}
          onSelectPage={handleSelectPage}
        />

        <div className="dashboard-scroll-shell flex min-w-0 w-full max-w-full flex-1 flex-col gap-4 overflow-visible lg:min-h-0 lg:h-full lg:overflow-y-auto lg:overscroll-contain lg:pr-1">
          <Surface className="glass-panel px-4 py-4 sm:px-6 sm:py-5">
            <div className="flex flex-col gap-5">
              <div className="flex items-start justify-between gap-3 sm:gap-4">
                <div className="flex min-w-0 flex-1 items-start gap-3">
                  <MobileSidebarButton onClick={() => setMobileSidebarOpen(true)} />
                  <div className="min-w-0 flex-1 space-y-3">
                    <div className="font-inter flex flex-wrap items-center gap-2 text-sm font-medium text-[#8388a8]">
                      <span>{activeSectionLabel}</span>
                      <ChevronRight className="h-4 w-4" />
                      <span className="text-[#4e5577]">{meta.title}</span>
                    </div>
                    <SectionIntro eyebrow={meta.eyebrow} title={meta.title} description={meta.description} />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleToggleSubscription}
                  aria-pressed={isSubscribed}
                  aria-label={isSubscribed ? 'Notificações inscritas para esta visão' : 'Inscrever notificações desta visão'}
                  className={joinClassNames(
                    'inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border transition',
                    isSubscribed
                      ? 'border-[#4431A0] bg-[#4431A0] text-white shadow-[0_10px_24px_rgba(68,49,160,0.18)]'
                      : 'border-[rgba(27,45,97,0.11)] bg-white text-[#6a7296] hover:border-[#d4ccff] hover:text-[#4431A0]',
                  )}
                >
                  <Bell className="h-4 w-4" />
                </button>
              </div>

              <div className="-mt-1 flex flex-col gap-3.5">
                <div className="h-px w-28 rounded-full bg-[linear-gradient(90deg,rgba(215,221,239,0.98),rgba(215,221,239,0.12))] sm:w-36" />
                <div className="font-inter flex flex-wrap items-center gap-2 text-sm font-medium text-[#8087aa]">
                  <span className="rounded-full border border-[rgba(27,45,97,0.11)] bg-white px-3 py-1.5">
                    Operação nacional
                  </span>
                  <span className="rounded-full border border-[rgba(27,45,97,0.11)] bg-white px-3 py-1.5">
                    Carteira analisada:{' '}
                    <span className="font-bold text-[#5b48d4]">
                      {formatInteger(snapshot.kpis.analyzedByAi)}
                    </span>
                  </span>
                  <span className="rounded-full border border-[rgba(27,45,97,0.11)] bg-white px-3 py-1.5">
                    Próxima ação guiada por score e cluster
                  </span>
                </div>

                <div className="h-px w-24 rounded-full bg-[linear-gradient(90deg,rgba(215,221,239,0.98),rgba(215,221,239,0.12))] sm:w-32" />

                <PeriodPills
                  items={periodOptions}
                  active={activePeriod}
                  onChange={handleChangePeriod}
                  className="w-full"
                />
              </div>
            </div>
          </Surface>

          <main
            key={`${activePage}-${activePeriod}`}
            className="page-reveal flex min-w-0 w-full max-w-full flex-col gap-4 lg:pb-5"
          >
            {renderPage(activePage, activePeriod)}
          </main>
        </div>
      </div>
    </div>
  )
}

function renderPage(activePage: PageId, activePeriod: PeriodFilter) {
  const snapshot = getOverviewSnapshot(activePeriod)

  if (activePage === 'nextActions') {
    return <NextActionsPage activePeriod={activePeriod} />
  }

  if (activePage === 'overview') {
    return <OverviewPage activePeriod={activePeriod} />
  }

  if (activePage === 'demographics') {
    const dominantAge = [...snapshot.ages].sort((a, b) => b.value - a.value)[0]
    const dominantGender = [...snapshot.gender].sort((a, b) => b.value - a.value)[0]

    return (
      <>
        <MobileRail className="xl:grid-cols-4" itemClassName="mobile-rail-item--compact">
          <MetricCard label="Faixa dominante" value={dominantAge.label} detail={`${dominantAge.value}% da carteira`} />
          <MetricCard
            label="Perfil predominante"
            value={dominantGender.label}
            detail={`${dominantGender.value}% da carteira`}
            tone="neutral"
          />
          <MetricCard
            label="Ticket mais sensível"
            value="R$ 2,8 mil"
            detail="Melhor resposta entre 35-44 anos"
            tone="neutral"
          />
          <MetricCard
            label="Atraso com maior aderência"
            value="16 a 30 dias"
            detail="Onde a IA encontra maior elasticidade"
            tone="deep"
          />
        </MobileRail>

        <MobileRail className="xl:grid-cols-[1.2fr_0.8fr]" itemClassName="mobile-rail-item--wide">
          <DistributionBars
            title="Distribuição por faixa etária"
            subtitle="Faixa 35-44 e 45-54 concentram volume, saldo e melhor resposta à personalização."
            items={snapshot.ages}
          />
          <DonutCard
            title="Gênero na carteira"
            subtitle="Distribuição equilibrada com ajustes finos de linguagem por cluster."
            slices={snapshot.gender}
            centerLabel="Equilíbrio"
            centerValue="95%"
          />
        </MobileRail>

        <MobileRail className="xl:grid-cols-[1.12fr_0.88fr]" itemClassName="mobile-rail-item--wide">
          <Surface className="overflow-hidden">
            <div className="mb-5 flex items-center justify-between gap-3">
              <div>
                <h3 className="font-['Manrope'] text-xl font-bold tracking-[-0.03em] text-[#17183f]">
                  Personas acionáveis
                </h3>
                <p className="mt-1 text-sm font-medium text-[#72779a]">
                  Recortes sintetizados pela IA para orientar tom, canal e cadência.
                </p>
              </div>
              <SectionBadge>Recorte premium</SectionBadge>
            </div>

            <MobileRail className="md:grid-cols-3" itemClassName="mobile-rail-item--compact">
              {[
                {
                  name: 'Gabriela | persona confusa',
                  age: '35-44 anos',
                  copy: 'Precisa entender a origem da cobrança, o valor e o próximo passo antes de pagar.',
                },
                {
                  name: 'Jaqueline | persona receosa',
                  age: '28-41 anos',
                  copy: 'Quer resolver, mas só avança quando vê prova clara de legitimidade e segurança.',
                },
                {
                  name: 'Maurício | perfil evasivo',
                  age: '36-52 anos',
                  copy: 'Reconhece a dívida, mas evita o contato quando a régua repete canal e argumento.',
                },
              ].map((persona, index) => (
                <div
                  key={persona.name}
                  className="rounded-[24px] border border-[#eceffc] bg-[linear-gradient(180deg,#ffffff,#faf9ff)] p-5 shadow-[0_12px_24px_rgba(16,19,56,0.04)]"
                >
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-2xl bg-[#f2efff] font-semibold text-[#4431A0]">
                    0{index + 1}
                  </div>
                  <p className="font-['Manrope'] text-xl font-extrabold tracking-[-0.04em] text-[#17183f]">
                    {persona.name}
                  </p>
                  <p className="mt-2 text-sm font-semibold text-[#5d66a6]">{persona.age}</p>
                  <p className="mt-3 text-sm font-medium leading-7 text-[#6f7596]">{persona.copy}</p>
                </div>
              ))}
            </MobileRail>
          </Surface>

          <InsightList title="Leituras demográficas" items={snapshot.highlights} />
        </MobileRail>
      </>
    )
  }

  if (activePage === 'channels') {
    return (
      <>
        <MobileRail className="xl:grid-cols-4" itemClassName="mobile-rail-item--compact">
          <MetricCard
            label="Canal líder"
            value={snapshot.channels[0].label}
            detail={`${snapshot.channels[0].value}% do volume ativo`}
          />
          <MetricCard
            label="Melhor janela"
            value="09h - 11h"
            detail="Maior taxa de resposta nas personas confusa e receosa"
            tone="neutral"
          />
          <MetricCard
            label="Canal de reforço"
            value="SMS"
            detail="Escala urgência sem elevar ruído"
            tone="neutral"
          />
          <MetricCard
            label="Escalonamento"
            value="Voz + e-mail"
            detail="Usado em evasivos de alto ticket e atrito elevado"
            tone="deep"
          />
        </MobileRail>

        <MobileRail className="xl:grid-cols-[1.05fr_0.95fr]" itemClassName="mobile-rail-item--wide">
          <BarList
            title="Peso dos canais na operação"
            subtitle="Mix equilibrado com dominância do WhatsApp na recuperação de curto prazo."
            items={snapshot.channels}
          />
          <Surface className="h-full">
            <div className="mb-6">
              <h3 className="font-['Manrope'] text-xl font-bold tracking-[-0.03em] text-[#17183f]">
                Sequência recomendada
              </h3>
              <p className="mt-1 text-sm font-medium text-[#72779a]">
                Jornada mockada de contato que reforça a sensação de produto funcional.
              </p>
            </div>
            <div className="space-y-4">
              {[
                ['Toque 1', 'WhatsApp curto com CTA claro', '#4431A0'],
                ['Toque 2', 'SMS de lembrete com senso de prazo', '#7D6CF1'],
                ['Toque 3', 'WhatsApp com clareza ou prova de confiança', '#A99CF9'],
                ['Toque 4', 'E-mail detalhado ou voz para escalonamento', '#DCD7FF'],
              ].map(([step, text, color]) => (
                <div
                  key={step}
                  className="flex items-center gap-4 rounded-2xl border border-[#edf0fb] bg-[#fafbff] px-4 py-4"
                >
                  <span className="h-11 w-11 rounded-2xl" style={{ backgroundColor: `${color}20` }}>
                    <span
                      className="flex h-full w-full items-center justify-center text-sm font-bold"
                      style={{ color: color as string }}
                    >
                      {step.split(' ')[1]}
                    </span>
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[#17183f]">{step}</p>
                    <p className="text-sm font-medium text-[#6f7596]">{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </Surface>
        </MobileRail>

        <MobileRail className="xl:grid-cols-[0.88fr_1.12fr]" itemClassName="mobile-rail-item--wide">
          <InsightList title="O que a IA observou" items={snapshot.highlights} tone="deep" />
          <InsightList title="Ajustes recomendados" items={snapshot.alerts} />
        </MobileRail>
      </>
    )
  }

  if (activePage === 'response') {
    return <ScorePage kind="response" activePeriod={activePeriod} />
  }

  if (activePage === 'payment') {
    return <ScorePage kind="payment" activePeriod={activePeriod} />
  }

  if (activePage === 'risk') {
    return <ScorePage kind="risk" activePeriod={activePeriod} />
  }

  if (activePage === 'confused' || activePage === 'evasive' || activePage === 'cautious') {
    const segment = segmentProfiles[activePage]
    const segmentStats = getSegmentStats(segment.stats, activePeriod)

    return (
      <>
      <SpotlightCard
          accent={segment.accent}
          title="Persona em foco"
          headline={`${segment.label} | ${segmentStats.share}% da carteira`}
          description={segment.summary}
          tags={segment.signals}
        />

        <MobileRail className="xl:grid-cols-4" itemClassName="mobile-rail-item--compact">
          <MetricCard
            label="Clientes no perfil"
            value={formatInteger(segmentStats.count)}
            detail="Casos ativos nesta janela"
            sparkline={segment.distribution.map((item) => item.value)}
          />
          <MetricCard
            label="Participação"
            value={formatPercent(segmentStats.share, 0)}
            detail="Peso sobre a carteira em cobrança"
            tone="neutral"
          />
          <MetricCard
            label="Faixa típica da dívida"
            value={segment.ticketRange}
            detail={`Média atual em ${formatCurrency(segmentStats.averageTicket)}`}
            tone="neutral"
          />
          <MetricCard
            label="Atraso típico"
            value={segment.delayRange}
            detail={segment.tension}
            tone="deep"
          />
        </MobileRail>

        <MobileRail className="xl:grid-cols-[0.95fr_1.05fr]" itemClassName="mobile-rail-item--wide">
          <BarList title="Comportamento típico" subtitle={segment.typicalBehavior} items={segment.distribution} />
          <InsightList
            title="Ação ideal"
            items={[
              segment.idealAction,
              `Faixa de dívida mais comum: ${segment.ticketRange}.`,
              `Atraso mais recorrente: ${segment.delayRange}.`,
              ...segment.signals.map((item) => `Sinal predominante: ${item}`),
              segment.landingConnection,
            ]}
            tone="deep"
          />
        </MobileRail>

        <Surface>
          <div className="mb-6 flex items-center justify-between gap-3">
            <div>
              <h3 className="font-['Manrope'] text-xl font-bold tracking-[-0.03em] text-[#17183f]">
                Mapa de segmentação
              </h3>
              <p className="mt-1 text-sm font-medium text-[#72779a]">
                As 3 personas de cobrança mostram como a IA muda o próximo passo antes de repetir a mesma régua.
              </p>
            </div>
            <SectionBadge>Comparativo</SectionBadge>
          </div>

          <MobileRail className="md:grid-cols-2 xl:grid-cols-3" itemClassName="mobile-rail-item--compact">
            {Object.values(segmentProfiles).map((profile) => {
              const isActive = profile.id === activePage
              return (
                <button
                  key={profile.id}
                  type="button"
                  onClick={() => undefined}
                  className={joinClassNames(
                    'rounded-[24px] border p-5 text-left transition',
                    isActive
                      ? 'border-[#d6d0ff] bg-[linear-gradient(180deg,#ffffff,#f6f3ff)]'
                      : 'border-[#eef1fb] bg-[#fbfcff]',
                  )}
                >
                  <div className="mb-4 flex items-center justify-between">
                    <span
                      className="rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em]"
                      style={{ backgroundColor: `${profile.accent}14`, color: profile.accent }}
                    >
                      {profile.delayRange}
                    </span>
                    <span className="font-['Manrope'] text-xl font-extrabold tracking-[-0.04em] text-[#17183f]">
                      {formatPercent(getSegmentStats(profile.stats, activePeriod).share, 0)}
                    </span>
                  </div>
                  <p className="font-semibold text-[#17183f]">{profile.label}</p>
                  <p className="mt-2 text-sm font-medium leading-6 text-[#6d7392]">{profile.summary}</p>
                  <p className="mt-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#8a90af]">
                    Faixa da dívida: {profile.ticketRange}
                  </p>
                </button>
              )
            })}
          </MobileRail>
        </Surface>
      </>
    )
  }

  const strategy = strategyProfiles[activePage]
  if (!strategy) return <OverviewPage activePeriod={activePeriod} />
  const strategyStats = getStrategyStats(strategy.stats, activePeriod)

  return (
    <>
      <SpotlightCard
        accent={strategy.accent}
        title="Central de decisão"
        headline={`${strategy.label} | ${strategyStats.share}% dos casos sugeridos`}
        description={strategy.summary}
        tags={strategy.tags}
      />

      <MobileRail className="xl:grid-cols-4" itemClassName="mobile-rail-item--compact">
        <MetricCard
          label="Casos indicados"
          value={formatInteger(strategyStats.cases)}
          detail="Clientes alinhados a essa estratégia"
          sparkline={strategy.cadence.map((point) => point.value)}
        />
        <MetricCard
          label="Participação"
          value={formatPercent(strategyStats.share, 0)}
          detail="Peso no plano recomendado"
          tone="neutral"
        />
        <MetricCard
          label="Resultado esperado"
          value={formatPercent(strategyStats.expectedResult, 0)}
          detail="Conversão simulada pela IA"
          tone="neutral"
        />
        <MetricCard
          label="Tempo médio"
          value={strategyStats.avgTime}
          detail="Janela até avanço real"
          tone="deep"
        />
      </MobileRail>

      <MobileRail className="xl:grid-cols-[0.98fr_1.02fr]" itemClassName="mobile-rail-item--wide">
        <AreaChart
          title="Cadência recomendada"
          subtitle="Distribuição do esforço ao longo da jornada dessa estratégia."
          points={strategy.cadence}
          accent={strategy.accent}
          suffix="%"
        />
        <InsightList title="Resultado esperado" items={strategy.outcomes} tone="deep" />
      </MobileRail>

      <Surface>
        <div className="mb-6 flex items-center justify-between gap-3">
          <div>
            <h3 className="font-['Manrope'] text-xl font-bold tracking-[-0.03em] text-[#17183f]">
              Estratégias em paralelo
            </h3>
            <p className="mt-1 text-sm font-medium text-[#72779a]">
              Visual que reforça a ideia de uma IA que não só mede, mas sugere o que fazer.
            </p>
          </div>
          <SectionBadge>Recomendação</SectionBadge>
        </div>

        <MobileRail className="md:grid-cols-2 xl:grid-cols-4" itemClassName="mobile-rail-item--wide">
          {Object.values(strategyProfiles).map((profile) => {
            const isActive = profile.id === activePage
            return (
              <div
                key={profile.id}
                className={joinClassNames(
                  'rounded-[24px] border p-5',
                  isActive ? 'border-[#d8d2ff] bg-[#f7f4ff]' : 'border-[#eef1fb] bg-[#fcfdff]',
                )}
              >
                <div className="mb-4 flex items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold text-[#17183f]">{profile.label}</p>
                    <p className="mt-2 text-sm font-medium leading-6 text-[#6d7392]">{profile.summary}</p>
                  </div>
                  <CircleDashed className="h-5 w-5 shrink-0" style={{ color: profile.accent }} />
                </div>
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#848aaa]">Resultado:</p>
                    <p className="font-['Manrope'] text-2xl font-extrabold tracking-[-0.04em] text-[#17183f]">
                      {formatPercent(getStrategyStats(profile.stats, activePeriod).expectedResult, 0)}
                    </p>
                  </div>
                  <span
                    className="rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em]"
                    style={{ backgroundColor: `${profile.accent}14`, color: profile.accent }}
                  >
                    {formatInteger(getStrategyStats(profile.stats, activePeriod).cases)} casos
                  </span>
                </div>
              </div>
            )
          })}
        </MobileRail>
      </Surface>
    </>
  )
}

function NextActionsPage({ activePeriod }: { activePeriod: PeriodFilter }) {
  const plan = getNextActionPlan(activePeriod)

  return (
    <>
      <SpotlightCard
        accent="#4431A0"
        title="IA executiva"
        headline={plan.heroTitle}
        description={plan.heroSummary}
        tags={plan.heroTags}
      />

      <MobileRail className="xl:grid-cols-4" itemClassName="mobile-rail-item--compact">
        {plan.metrics.map((metric) => (
          <MetricCard
            key={metric.label}
            label={metric.label}
            value={metric.value}
            detail={metric.detail}
            tone={metric.tone}
          />
        ))}
      </MobileRail>

      <div className="space-y-6 xl:grid xl:grid-cols-[1.08fr_0.92fr] xl:items-start xl:gap-6 xl:space-y-0">
        <Surface className="xl:h-full">
          <div className="mb-6 flex items-center justify-between gap-3">
            <div>
              <h3 className="font-['Manrope'] text-xl font-bold tracking-[-0.03em] text-[#17183f]">
                Ações recomendadas agora
              </h3>
              <p className="mt-1 text-sm font-medium text-[#72779a]">
                A IA já propõe o próximo movimento para a operação, com motivo e impacto esperado.
              </p>
            </div>
            <SectionBadge>Executar</SectionBadge>
          </div>

          <div className="space-y-4">
            {plan.actions.map((action) => (
              <div
                key={action.title}
                className="rounded-[24px] border border-[#e9ecf8] bg-[linear-gradient(180deg,#ffffff,#fafbff)] p-5 shadow-[0_12px_26px_rgba(17,29,71,0.04)]"
              >
                <div className="mb-4 flex items-start justify-between gap-3">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className="rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em]"
                        style={{ backgroundColor: `${action.accent}14`, color: action.accent }}
                      >
                        {action.urgency}
                      </span>
                      <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8a90af]">
                        Próxima melhor ação
                      </span>
                    </div>
                    <h3 className="font-['Manrope'] text-xl font-bold tracking-[-0.03em] text-[#17183f]">
                      {action.title}
                    </h3>
                  </div>
                  <span className="h-3 w-3 shrink-0 rounded-full" style={{ backgroundColor: action.accent }} />
                </div>

                <div className="space-y-3">
                  <div className="rounded-2xl border border-[#edf0fb] bg-[#fafbff] px-4 py-3">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7f85a8]">Gatilho</p>
                    <p className="mt-2 text-sm font-medium leading-6 text-[#606785]">{action.trigger}</p>
                  </div>
                  <div className="rounded-2xl border border-[#edf0fb] bg-white px-4 py-3">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7f85a8]">O que fazer</p>
                    <p className="mt-2 text-sm font-medium leading-6 text-[#606785]">{action.recommendation}</p>
                  </div>
                  <div className="rounded-2xl border border-[#e6defc] bg-[#f7f4ff] px-4 py-3">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6f61d8]">
                      Impacto esperado
                    </p>
                    <p className="mt-2 text-sm font-medium leading-6 text-[#5b5691]">{action.expectedImpact}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Surface>

        <div className="space-y-6">
          <InsightList title="Leituras que puxam a ação" items={plan.connectedSignals} tone="deep" />

          <Surface>
            <div className="mb-6">
              <h3 className="font-['Manrope'] text-xl font-bold tracking-[-0.03em] text-[#17183f]">
                Melhorias da suíte
              </h3>
              <p className="mt-1 text-sm font-medium text-[#72779a]">
                O produto fica mais forte quando a IA não só explica o problema, mas já organiza a resposta operacional.
              </p>
            </div>

            <div className="space-y-4">
              {[
                'Acoplar score + persona + canal para disparar a próxima ação automaticamente.',
                'Exibir a razão da decisão em linguagem simples para comercial, marketing e cobrança operarem juntos.',
                'Conectar a landing e o dashboard por amostras vivas, sem depender de narrativa separada.',
              ].map((item, index) => (
                <div key={item} className="rounded-[22px] border border-[#edf0fb] bg-[#fafbff] px-4 py-4">
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-2xl bg-[#f1eeff] font-semibold text-[#4431A0]">
                    0{index + 1}
                  </div>
                  <p className="text-sm font-medium leading-7 text-[#606785]">{item}</p>
                </div>
              ))}
            </div>
          </Surface>

          <Surface>
            <div className="mb-6 flex items-center justify-between gap-3">
              <div>
                <h3 className="font-['Manrope'] text-xl font-bold tracking-[-0.03em] text-[#17183f]">
                  Experimentos sugeridos
                </h3>
                <p className="mt-1 text-sm font-medium text-[#72779a]">
                  Testes rápidos para validar o que a IA já identificou como prioritário.
                </p>
              </div>
              <SectionBadge>Teste</SectionBadge>
            </div>

            <div className="space-y-4">
              {plan.experiments.map((experiment) => (
                <div
                  key={experiment.title}
                  className="rounded-[24px] border border-[#eceffa] bg-[linear-gradient(180deg,#ffffff,#f9faff)] p-5"
                >
                  <p className="font-semibold text-[#17183f]">{experiment.title}</p>
                  <p className="mt-3 text-sm font-medium leading-7 text-[#676e8d]">{experiment.copy}</p>
                </div>
              ))}
            </div>
          </Surface>
        </div>
      </div>
    </>
  )
}

function OverviewPage({ activePeriod }: { activePeriod: PeriodFilter }) {
  const snapshot = getOverviewSnapshot(activePeriod)

  return (
    <>
      <MobileRail className="md:grid-cols-2 2xl:grid-cols-5" itemClassName="mobile-rail-item--compact">
        <MetricCard
          label="Total de clientes"
          value={formatInteger(snapshot.kpis.totalClients)}
          detail="Base monitorada na operação"
          sparkline={snapshot.trend.map((point) => point.value)}
        />
        <MetricCard
          label="Total em cobrança"
          value={formatInteger(snapshot.kpis.totalInCollection)}
          detail="Clientes ativos na régua adaptativa"
          tone="neutral"
          sparkline={snapshot.channels.map((channel) => channel.value)}
        />
        <MetricCard
          label="Valor total em aberto"
          value={formatCurrency(snapshot.kpis.openValue)}
          detail="Saldo vivo em recuperação"
          tone="neutral"
          sparkline={[24, 30, 28, 34, 38]}
        />
        <MetricCard
          label="Clientes analisados pela IA"
          value={formatInteger(snapshot.kpis.analyzedByAi)}
          detail="Classificação ativa por score e cluster"
          tone="neutral"
          sparkline={[68, 74, 79, 82, 89]}
        />
        <MetricCard
          label="Taxa de inadimplência do mês"
          value={formatPercent(snapshot.kpis.delinquencyRate)}
          detail="Última leitura consolidada"
          tone="deep"
          sparkline={snapshot.trend.map((point) => point.value)}
        />
      </MobileRail>

      <MobileRail className="xl:grid-cols-[1.12fr_0.88fr]" itemClassName="mobile-rail-item--wide">
        <AreaChart
          title="Evolução da inadimplência"
          subtitle="Leitura executiva da carteira com foco na estabilidade da régua e no comportamento do atraso."
          points={snapshot.trend}
          accent="#4431A0"
        />
        <BarList
          title="Principal canal utilizado"
          subtitle="A IA prioriza o canal com melhor combinação entre resposta, velocidade e recuperabilidade."
          items={snapshot.channels}
        />
      </MobileRail>

      <MobileRail className="xl:grid-cols-[0.92fr_1.08fr]" itemClassName="mobile-rail-item--wide">
        <DonutCard
          title="Recorte demográfico"
          subtitle="Distribuição por gênero da carteira em cobrança."
          slices={snapshot.gender}
          centerLabel="Carteira lida"
          centerValue={formatPercent((snapshot.kpis.analyzedByAi / snapshot.kpis.totalClients) * 100, 0)}
        />
        <DistributionBars
          title="Faixa etária"
          subtitle="Faixas centrais da vida produtiva concentram maior valor e melhor previsibilidade de cobrança."
          items={snapshot.ages}
        />
      </MobileRail>

      <MobileRail className="xl:grid-cols-[1.06fr_0.94fr]" itemClassName="mobile-rail-item--wide">
        <InsightList title="Sinais estratégicos da operação" items={snapshot.highlights} tone="deep" />
        <InsightList title="Alertas e oportunidades" items={snapshot.alerts} />
      </MobileRail>
    </>
  )
}

function ScorePage({
  kind,
  activePeriod,
}: {
  kind: 'response' | 'payment' | 'risk'
  activePeriod: PeriodFilter
}) {
  const score = getScoreSnapshot(kind, activePeriod)
  const headline =
    kind === 'response'
      ? 'Score médio de resposta'
      : kind === 'payment'
        ? 'Score médio de pagamento'
        : 'Clientes em alto risco'

  const detail =
    kind === 'response'
      ? 'Mostra probabilidade de abertura, leitura e resposta.'
      : kind === 'payment'
        ? 'Combina intenção de pagamento, prazo e elasticidade a acordo.'
        : 'Mostra os casos que pedem mudança de canal, firmeza ou escalonamento.'

  const primaryValue = kind === 'risk' ? `${formatInteger(score.average)} clientes` : `${score.average}/100`

  const secondaryLabel =
    kind === 'response'
      ? 'Resistência elevada'
      : kind === 'payment'
        ? 'Sensíveis a acordo'
        : 'Casos com resistência elevada'

  const secondaryValue = kind === 'risk' ? `${formatInteger(score.secondary)} casos` : `${score.secondary}%`
  const scoreHighlights: { label: string; value: string; tone: 'up' | 'down' | 'neutral' }[] =
    activePeriod === 'all'
      ? [
          { label: headline, value: primaryValue, tone: kind === 'risk' ? 'down' : 'up' },
          { label: 'Leitura consolidada', value: '4 janelas', tone: 'neutral' },
          { label: secondaryLabel, value: secondaryValue, tone: kind === 'risk' ? 'down' : 'neutral' },
        ]
      : kind === 'response'
        ? responseScores[activePeriod].highlights
        : kind === 'payment'
          ? paymentScores[activePeriod].highlights
          : riskScores[activePeriod].highlights
  const trendSummaryValue = activePeriod === 'all' ? '30 a 360 dias' : scoreHighlights[1].value

  return (
    <>
      <StatPillGrid items={scoreHighlights} />

      <MobileRail className="xl:grid-cols-4" itemClassName="mobile-rail-item--compact">
        <MetricCard
          label={headline}
          value={primaryValue}
          detail={detail}
          sparkline={score.trend.map((point) => point.value)}
        />
        <MetricCard
          label="Tendência da janela"
          value={trendSummaryValue}
          detail="Variação visual mockada por período"
          tone="neutral"
        />
        <MetricCard
          label={secondaryLabel}
          value={secondaryValue}
          detail="Faixa que mais pede ajuste da régua"
          tone="neutral"
        />
        <MetricCard
          label="Leitura recomendada"
          value="Ação guiada"
          detail="A IA prioriza a próxima melhor abordagem"
          tone="deep"
        />
      </MobileRail>

      <MobileRail className="xl:grid-cols-[1.08fr_0.92fr]" itemClassName="mobile-rail-item--wide">
        <AreaChart
          title={headline}
          subtitle={detail}
          points={score.trend}
          accent={kind === 'risk' ? '#1D255A' : kind === 'payment' ? '#7D6CF1' : '#4431A0'}
          suffix=""
        />
        <DistributionBars
          title="Distribuição"
          subtitle="Como os clientes se espalham pelas faixas observadas na leitura atual."
          items={score.distribution}
        />
      </MobileRail>

      <MobileRail className="xl:grid-cols-[0.94fr_1.06fr]" itemClassName="mobile-rail-item--wide">
        <InsightList title="Insights acionáveis" items={score.insights} tone="deep" />
        <Surface>
          <div className="mb-5">
            <h3 className="font-['Manrope'] text-xl font-bold tracking-[-0.03em] text-[#17183f]">
              Conexão entre score e ação
            </h3>
            <p className="mt-1 text-sm font-medium text-[#72779a]">
              Pequeno bloco editorial para reforçar a narrativa de inteligência aplicada e recomendação.
            </p>
          </div>
          <MobileRail className="md:grid-cols-3" itemClassName="mobile-rail-item--compact">
            {[
              ['Detectar', 'A IA lê resposta, atraso e histórico para priorizar esforço.'],
              ['Ajustar', 'Cada cluster recebe tom, canal e ritmo diferentes.'],
              ['Converter', 'A régua muda de estratégia antes que a carteira perca tração.'],
            ].map(([title, copy], index) => (
              <div key={title} className="rounded-[24px] border border-[#edf0fb] bg-[#fafbff] p-5">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-2xl bg-[#f1eeff] font-semibold text-[#4431A0]">
                  0{index + 1}
                </div>
                <p className="font-semibold text-[#17183f]">{title}</p>
                <p className="mt-3 text-sm font-medium leading-7 text-[#6e7495]">{copy}</p>
              </div>
            ))}
          </MobileRail>
        </Surface>
      </MobileRail>
    </>
  )
}

export default App
