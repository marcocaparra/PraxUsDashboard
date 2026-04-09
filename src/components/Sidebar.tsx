import {
  Activity,
  ArrowUpRight,
  BrainCircuit,
  ChevronDown,
  LayoutDashboard,
  MessageSquareText,
  Menu,
  Network,
  Sparkles,
  Target,
  WandSparkles,
  X,
} from 'lucide-react'

import type { NavigationGroup, PageId, SectionId } from '../data/dashboardData'

const iconMap = {
  dashboard: LayoutDashboard,
  scores: BrainCircuit,
  segmentation: Network,
  strategies: WandSparkles,
} satisfies Record<SectionId, typeof LayoutDashboard>

function joinClassNames(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(' ')
}

export function Sidebar({
  navigation,
  activePage,
  expandedSections,
  mobileOpen,
  onCloseMobile,
  onToggleSection,
  onSelectPage,
}: {
  navigation: NavigationGroup[]
  activePage: PageId
  expandedSections: Record<SectionId, boolean>
  mobileOpen: boolean
  onCloseMobile: () => void
  onToggleSection: (section: SectionId) => void
  onSelectPage: (page: PageId, section: SectionId) => void
}) {
  return (
    <>
      <div
        className={joinClassNames(
          'fixed inset-0 z-30 bg-[#111430]/28 backdrop-blur-sm transition lg:hidden',
          mobileOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0',
        )}
        onClick={onCloseMobile}
      />
      <aside
        className={joinClassNames(
          'fixed inset-y-4 left-4 z-40 flex w-[320px] flex-col rounded-[32px] border border-white/70 bg-[linear-gradient(180deg,rgba(255,255,255,0.96),rgba(247,246,255,0.94))] p-5 shadow-[0_40px_90px_rgba(19,18,53,0.14)] transition duration-300 lg:sticky lg:top-4 lg:h-[calc(100vh-2rem)]',
          mobileOpen ? 'translate-x-0' : '-translate-x-[calc(100%+2rem)] lg:translate-x-0',
        )}
      >
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#e0dbff] bg-white shadow-[0_10px_20px_rgba(68,49,160,0.08)]">
              <img src="/praxus-mark.svg" alt="PraxUs AI" className="h-7 w-7" />
            </div>
            <div>
              <p className="font-['Manrope'] text-xl font-extrabold tracking-[-0.04em] text-[#17183f]">PraxUs AI</p>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7d82a8]">
                Adaptive Collections OS
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onCloseMobile}
            className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-[#eceffc] text-[#596283] lg:hidden"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-6 rounded-[26px] border border-[#e5e1ff] bg-[linear-gradient(160deg,#1e2351,#4431A0)] p-4 text-white shadow-[0_22px_50px_rgba(39,34,93,0.24)]">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-white/66">Workspace demo</p>
              <p className="mt-2 font-['Manrope'] text-2xl font-extrabold tracking-[-0.04em]">Carteira Enterprise</p>
            </div>
            <div className="rounded-2xl bg-white/10 p-2">
              <Sparkles className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2 text-sm font-medium text-white/78">
            <Activity className="h-4 w-4" />
            <span>17 sinais ativos por cliente para recalibrar jornada</span>
          </div>
        </div>

        <div className="mt-6 flex-1 space-y-3 overflow-y-auto pr-1">
          {navigation.map((group) => {
            const Icon = iconMap[group.id]
            const expanded = expandedSections[group.id]
            const activeWithin = group.pages.some((page) => page.id === activePage)

            return (
              <div
                key={group.id}
                className={joinClassNames(
                  'rounded-[24px] border p-2 transition duration-200',
                  activeWithin
                    ? 'border-[#ded8ff] bg-white shadow-[0_16px_34px_rgba(25,21,77,0.08)]'
                    : 'border-transparent bg-white/45 hover:border-[#eceffc]',
                )}
              >
                <button
                  type="button"
                  onClick={() => onToggleSection(group.id)}
                  className="flex w-full items-center justify-between rounded-[18px] px-3 py-3 text-left transition hover:bg-[#f6f7ff]"
                >
                  <span className="flex items-center gap-3">
                    <span
                      className={joinClassNames(
                        'flex h-10 w-10 items-center justify-center rounded-2xl',
                        activeWithin ? 'bg-[#f2efff] text-[#4431A0]' : 'bg-[#f4f6fb] text-[#697291]',
                      )}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <span>
                      <span className="block text-sm font-semibold text-[#17183f]">{group.label}</span>
                      <span className="block text-xs font-medium text-[#8990af]">
                        {group.pages.length} recortes disponíveis
                      </span>
                    </span>
                  </span>
                  <ChevronDown
                    className={joinClassNames(
                      'h-4 w-4 text-[#7f86aa] transition duration-200',
                      expanded ? 'rotate-180' : undefined,
                    )}
                  />
                </button>
                <div
                  className={joinClassNames(
                    'grid overflow-hidden transition-all duration-300',
                    expanded ? 'grid-rows-[1fr] pt-1' : 'grid-rows-[0fr]',
                  )}
                >
                  <div className="min-h-0 overflow-hidden">
                    <div className="space-y-1 px-2 pb-2">
                      {group.pages.map((page) => {
                        const isActive = page.id === activePage
                        return (
                          <button
                            key={page.id}
                            type="button"
                            onClick={() => onSelectPage(page.id, group.id)}
                            className={joinClassNames(
                              'flex w-full items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium transition',
                              isActive
                                ? 'bg-[#4431A0] text-white shadow-[0_16px_28px_rgba(68,49,160,0.22)]'
                                : 'text-[#5a617f] hover:bg-[#f5f7fe] hover:text-[#17183f]',
                            )}
                          >
                            <span className="flex items-center gap-3">
                              <span
                                className={joinClassNames(
                                  'h-2 w-2 rounded-full',
                                  isActive ? 'bg-white' : 'bg-[#c4cae4]',
                                )}
                              />
                              {page.label}
                            </span>
                            {isActive ? <ArrowUpRight className="h-4 w-4" /> : null}
                          </button>
                        )
                      })}
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        <div className="mt-5 rounded-[26px] border border-[#e8ebf7] bg-white/90 p-4 shadow-[0_14px_30px_rgba(18,18,46,0.05)]">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#f5f2ff] text-[#4431A0]">
              <Target className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-[#17183f]">Modo pitch ativado</p>
              <p className="text-xs font-medium text-[#8289aa]">Dados fictícios calibrados para demo executiva</p>
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2 rounded-2xl border border-[#eff2fb] bg-[#fafbff] px-3 py-3 text-sm font-medium text-[#50577a]">
            <MessageSquareText className="h-4 w-4 text-[#4431A0]" />
            <span>Visuais prontos para apresentação e navegação local</span>
          </div>
        </div>
      </aside>
    </>
  )
}

export function MobileSidebarButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/70 bg-white/86 text-[#17183f] shadow-[0_14px_30px_rgba(19,18,53,0.08)] lg:hidden"
    >
      <Menu className="h-5 w-5" />
    </button>
  )
}
