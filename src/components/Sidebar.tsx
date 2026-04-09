import { useState } from 'react'

import {
  BrainCircuit,
  ChevronDown,
  ChevronRight,
  LayoutDashboard,
  Menu,
  Network,
  PanelLeftClose,
  PanelLeftOpen,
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

const landingPageUrl = 'https://landingpage-praxusai.vercel.app/'

function joinClassNames(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(' ')
}

export function Sidebar({
  navigation,
  activePage,
  expandedSections,
  mobileOpen,
  collapsed,
  onCloseMobile,
  onToggleCollapse,
  onExpandFromCollapsed,
  onToggleSection,
  onSelectPage,
}: {
  navigation: NavigationGroup[]
  activePage: PageId
  expandedSections: Record<SectionId, boolean>
  mobileOpen: boolean
  collapsed: boolean
  onCloseMobile: () => void
  onToggleCollapse: () => void
  onExpandFromCollapsed: (section: SectionId) => void
  onToggleSection: (section: SectionId) => void
  onSelectPage: (page: PageId, section: SectionId) => void
}) {
  const [profileMenuOpen, setProfileMenuOpen] = useState(false)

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
          'glass-panel gradient-stroke fixed inset-y-0 left-0 z-40 flex w-[min(84vw,21.5rem)] rounded-r-[32px] rounded-l-none p-4 pb-5 transition-all duration-300 sm:w-[min(78vw,23rem)] lg:inset-y-auto lg:left-auto lg:sticky lg:top-0 lg:h-[calc(100vh-2.5rem)] lg:rounded-[32px]',
          mobileOpen ? 'translate-x-0' : '-translate-x-[105%] lg:translate-x-0',
          collapsed ? 'lg:w-[88px] lg:p-3' : 'lg:w-[312px] lg:p-4',
        )}
      >
        <div className="flex min-h-0 w-full flex-col gap-3">
          <div
            className={joinClassNames(
              'flex items-center border-b border-[#edf0fb] pb-4',
              collapsed ? 'justify-center lg:border-b-0 lg:pb-0' : 'justify-between',
            )}
          >
            <div className={joinClassNames('flex items-center gap-1', collapsed ? 'hidden' : undefined)}>
              <img src="/praxus-logo-mark.png" alt="Logo da PraxUs AI" className="h-9 w-9 object-contain sm:h-10 sm:w-10" />
              <div className="leading-none">
                <div className="font-display text-[1.45rem] font-medium tracking-[-0.05em] text-[#182042] sm:text-[1.75rem]">
                  PraxUs <span className="animated-ai-gradient font-semibold">AI</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setProfileMenuOpen(false)
                  onToggleCollapse()
                }}
                className="hidden h-10 w-10 items-center justify-center rounded-2xl border border-[rgba(27,45,97,0.11)] bg-white/80 text-[#5a6483] transition hover:border-[#cfc7ff] hover:text-[#4431a0] lg:inline-flex"
                aria-label={collapsed ? 'Expandir barra lateral' : 'Recolher barra lateral'}
                title={collapsed ? 'Expandir barra lateral' : 'Recolher barra lateral'}
              >
                {collapsed ? <PanelLeftOpen className="h-4 w-4" /> : <PanelLeftClose className="h-4 w-4" />}
              </button>

              <button
                type="button"
                onClick={onCloseMobile}
                className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-[rgba(27,45,97,0.11)] bg-white/80 text-[#5a6483] lg:hidden"
                aria-label="Fechar menu"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <nav className={joinClassNames('min-h-0 flex-1 overflow-y-auto pb-6 pt-1', collapsed ? 'pr-0' : 'pr-1')}>
            <div className={joinClassNames('space-y-3 pb-5', collapsed ? '' : 'px-1')}>
              {navigation.map((group) => {
                const Icon = iconMap[group.id]
                const expanded = expandedSections[group.id]
                const activeWithin = group.pages.some((page) => page.id === activePage)

                if (collapsed) {
                  return (
                    <button
                      key={group.id}
                      type="button"
                      onClick={() => onExpandFromCollapsed(group.id)}
                      className={joinClassNames(
                        'flex w-full items-center justify-center rounded-[20px] border p-3 transition',
                        activeWithin
                          ? 'border-[#cfc5ff] bg-[#f5f1ff] text-[#4431a0]'
                          : 'border-[rgba(27,45,97,0.11)] bg-white/78 text-[#6a7394] hover:border-[#d7cffd] hover:bg-[#f8f5ff] hover:text-[#4431a0]',
                      )}
                      aria-label={group.label}
                      title={group.label}
                    >
                      <Icon className="h-5 w-5" />
                    </button>
                  )
                }

                return (
                  <section
                    key={group.id}
                    className={joinClassNames(
                      'section-shell rounded-[26px] p-2 transition',
                      activeWithin ? 'border-[rgba(68,49,160,0.18)] bg-white/88' : 'bg-white/62',
                    )}
                  >
                    <button
                      type="button"
                      onClick={() => onToggleSection(group.id)}
                      className="flex w-full items-center justify-between rounded-[20px] px-3 py-3 text-left transition hover:bg-[#f7f8ff]"
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className={joinClassNames(
                            'flex h-10 w-10 items-center justify-center rounded-2xl',
                            activeWithin ? 'bg-[#efeaff] text-[#4431a0]' : 'bg-[#f2f5fc] text-[#6a7394]',
                          )}
                        >
                          <Icon className="h-4 w-4" />
                        </span>
                        <span>
                          <span className="block font-display text-[1rem] font-semibold tracking-[-0.03em] text-[#182042]">
                            {group.label}
                          </span>
                          <span className="font-inter block text-xs font-medium text-[#7d86a6]">
                            {group.pages.length} subtópicos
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
                                  'font-inter flex w-full items-center rounded-2xl px-4 py-3 text-sm font-medium transition',
                                  isActive
                                    ? 'bg-[#4431a0] text-white'
                                    : 'text-[#5a6483] hover:bg-[#f5f7fe] hover:text-[#182042]',
                                )}
                              >
                                <span className="mr-3 h-2 w-2 rounded-full bg-current opacity-70" />
                                <span className="truncate">{page.label}</span>
                              </button>
                            )
                          })}
                        </div>
                      </div>
                    </div>
                  </section>
                )
              })}
            </div>
          </nav>

          {collapsed ? (
            <button
              type="button"
              onClick={() => {
                setProfileMenuOpen(false)
                onToggleCollapse()
              }}
              className="mx-auto mt-auto flex h-12 w-12 items-center justify-center rounded-[20px] bg-[linear-gradient(135deg,#4431A0,#7D6CF1)] text-sm font-bold text-white shadow-[0_12px_24px_rgba(68,49,160,0.22)] transition hover:scale-[1.02] hover:shadow-[0_14px_30px_rgba(68,49,160,0.28)]"
              aria-label="Expandir barra lateral pelo perfil admin"
              title="Expandir barra lateral"
            >
              A
            </button>
          ) : (
            <div className="border-t border-[#edf0fb] px-1 pt-4 lg:border-t-0 lg:pt-1">
              <button
                type="button"
                onClick={() => setProfileMenuOpen((current) => !current)}
                className="section-shell flex w-full items-center gap-3 rounded-[24px] px-3 py-3 text-left transition hover:border-[rgba(68,49,160,0.18)] hover:bg-white/92"
                aria-expanded={profileMenuOpen}
                aria-label="Abrir opções da conta admin"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#4431A0,#7D6CF1)] text-sm font-bold text-white shadow-[0_10px_24px_rgba(68,49,160,0.22)]">
                  A
                </div>

                <div className="min-w-0 flex-1 leading-[1.05]">
                  <p className="truncate font-display text-[1rem] font-semibold tracking-[-0.03em] text-[#182042]">
                    Admin
                  </p>
                  <div className="mt-px flex items-center gap-1.5 text-xs font-medium text-[#7d86a6]">
                    <span className="h-2 w-2 rounded-full bg-[#54c081]" />
                    <span className="truncate">Conta business</span>
                  </div>
                </div>

                <ChevronRight
                  className={joinClassNames(
                    'h-4 w-4 shrink-0 text-[#8a90af] transition duration-200',
                    profileMenuOpen ? 'rotate-90' : undefined,
                  )}
                />
              </button>

              <div
                className={joinClassNames(
                  'grid overflow-hidden transition-all duration-300',
                  profileMenuOpen ? 'grid-rows-[1fr] pt-2' : 'grid-rows-[0fr]',
                )}
              >
                <div className="min-h-0 overflow-hidden">
                  <div className="rounded-[22px] border border-[rgba(27,45,97,0.11)] bg-white/72 p-2 shadow-[0_12px_24px_rgba(17,29,71,0.04)]">
                    <button
                      type="button"
                      disabled={!landingPageUrl}
                      onClick={() => {
                        if (landingPageUrl) {
                          window.open(landingPageUrl, '_blank', 'noopener,noreferrer')
                        }
                      }}
                      className={joinClassNames(
                        'flex w-full items-center justify-between rounded-2xl px-3 py-3 text-sm font-medium transition',
                        landingPageUrl
                          ? 'hover:bg-[#f5f7fe]'
                          : 'cursor-not-allowed text-[#9aa0bd]',
                      )}
                    >
                      <span className={joinClassNames(landingPageUrl ? 'landing-link-glow' : undefined)}>
                        Ir para a landing page
                      </span>
                      <ChevronRight
                        className={joinClassNames(
                          'h-4 w-4 transition',
                          landingPageUrl ? 'text-[#6c60d8]' : 'text-current',
                        )}
                      />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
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
      className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[rgba(27,45,97,0.11)] bg-white/88 text-[#182042] shadow-[var(--shadow-md)] lg:hidden"
      aria-label="Abrir menu"
    >
      <Menu className="h-5 w-5" />
    </button>
  )
}
