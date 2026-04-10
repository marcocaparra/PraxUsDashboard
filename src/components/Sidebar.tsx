import { type Dispatch, type SetStateAction, useEffect, useState } from 'react'
import { createPortal } from 'react-dom'

import {
  BrainCircuit,
  ChevronDown,
  ChevronRight,
  LayoutDashboard,
  Menu,
  Network,
  PanelLeftClose,
  PanelLeftOpen,
  Sparkles,
  WandSparkles,
  X,
} from 'lucide-react'

import type { NavigationGroup, PageId, SectionId } from '../data/dashboardData'

const iconMap = {
  nextActions: Sparkles,
  dashboard: LayoutDashboard,
  scores: BrainCircuit,
  segmentation: Network,
  strategies: WandSparkles,
} satisfies Record<SectionId, typeof LayoutDashboard>

const landingPageUrl = 'https://landingpage-praxusai.vercel.app/'

function joinClassNames(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(' ')
}

type SidebarProps = {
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
}

type SidebarBodyProps = Pick<
  SidebarProps,
  'navigation' | 'activePage' | 'expandedSections' | 'onCloseMobile' | 'onToggleCollapse' | 'onExpandFromCollapsed' | 'onToggleSection' | 'onSelectPage'
> & {
  compact: boolean
  mobile: boolean
  profileMenuOpen: boolean
  setProfileMenuOpen: Dispatch<SetStateAction<boolean>>
}

function SidebarBody({
  navigation,
  activePage,
  expandedSections,
  compact,
  mobile,
  profileMenuOpen,
  setProfileMenuOpen,
  onCloseMobile,
  onToggleCollapse,
  onExpandFromCollapsed,
  onToggleSection,
  onSelectPage,
}: SidebarBodyProps) {
  return (
    <div className="flex min-h-0 h-full w-full flex-col gap-3">
      <div
        className={joinClassNames(
          'flex items-center border-b border-[#edf0fb] pb-4',
          compact ? 'justify-center' : 'justify-between',
        )}
      >
        <div className={joinClassNames('flex items-center gap-1', compact ? 'hidden' : undefined)}>
          <img src="/praxus-logo-mark.png" alt="Logo da PraxUs AI" className="h-9 w-9 object-contain sm:h-10 sm:w-10" />
          <div className="leading-none">
            <div className="font-display text-[1.45rem] font-medium tracking-[-0.05em] text-[#182042] sm:text-[1.75rem]">
              PraxUs <span className="animated-ai-gradient font-semibold">AI</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {!mobile ? (
            <button
              type="button"
              onClick={() => {
                setProfileMenuOpen(false)
                onToggleCollapse()
              }}
              className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-[rgba(27,45,97,0.11)] bg-white/80 text-[#5a6483] transition hover:border-[#cfc7ff] hover:text-[#4431a0]"
              aria-label={compact ? 'Expandir barra lateral' : 'Recolher barra lateral'}
              title={compact ? 'Expandir barra lateral' : 'Recolher barra lateral'}
            >
              {compact ? <PanelLeftOpen className="h-4 w-4" /> : <PanelLeftClose className="h-4 w-4" />}
            </button>
          ) : null}

          {mobile ? (
            <button
              type="button"
              onClick={onCloseMobile}
              className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-[rgba(27,45,97,0.11)] bg-white/80 text-[#5a6483]"
              aria-label="Fechar menu"
            >
              <X className="h-4 w-4" />
            </button>
          ) : null}
        </div>
      </div>

      <nav
        className={joinClassNames(
          'min-h-0 flex-1 overflow-y-auto overscroll-contain pt-1',
          mobile ? 'pb-4 pr-1' : compact ? 'pb-6 pr-0' : 'pb-6 pr-1',
        )}
      >
        <div className={joinClassNames('space-y-3 pb-5', compact ? '' : 'px-1')}>
          {navigation.map((group) => {
            const Icon = iconMap[group.id]
            const expanded = expandedSections[group.id]
            const activeWithin = group.pages.some((page) => page.id === activePage)
            const isActionCard = group.id === 'nextActions'

            if (compact) {
              if (isActionCard) {
                return (
                  <button
                    key={group.id}
                    type="button"
                    onClick={() => {
                      onExpandFromCollapsed(group.id)
                      onSelectPage(group.pages[0].id, group.id)
                    }}
                    className={joinClassNames(
                      'sidebar-action-card flex w-full items-center justify-center rounded-[22px] border p-3 text-white transition',
                      activeWithin ? 'ring-2 ring-white/40' : undefined,
                    )}
                    aria-label={group.label}
                    title={group.label}
                  >
                    <Sparkles className="h-5 w-5" />
                  </button>
                )
              }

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

            if (isActionCard) {
              return (
                <button
                  key={group.id}
                  type="button"
                  onClick={() => onSelectPage(group.pages[0].id, group.id)}
                  className={joinClassNames(
                    'sidebar-action-card group relative flex w-full items-start justify-between gap-3 rounded-[28px] border p-4 text-left text-white transition duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.02] hover:shadow-[0_28px_56px_rgba(68,49,160,0.4)]',
                    activeWithin
                      ? 'border-white/32 shadow-[0_22px_48px_rgba(68,49,160,0.30)]'
                      : 'border-white/12 shadow-[0_18px_40px_rgba(68,49,160,0.22)] hover:border-white/24',
                  )}
                >
                  <div className="absolute right-0 top-0 h-full w-1 rounded-r-[28px] bg-gradient-to-b from-white/40 to-white/0 transition-opacity duration-300" style={{ opacity: activeWithin ? 1 : 0 }} />
                  <div className="relative z-10 flex items-start gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/14 text-white group-hover:bg-white/20 transition-colors duration-200">
                      <Sparkles className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-display text-[1rem] font-semibold tracking-[-0.03em] text-white">
                        {group.label}
                      </p>
                      <p className="mt-1 max-w-[14rem] text-sm font-medium leading-6 text-white/82">
                        A IA já cruza score, canal e persona para dizer o que fazer agora.
                      </p>
                    </div>
                  </div>

                  <ChevronRight className="relative z-10 mt-1 h-5 w-5 shrink-0 text-white/72 group-hover:text-white/90 transition-colors duration-200" />
                </button>
              )
            }

            return (
              <section
                key={group.id}
                className={joinClassNames(
                  'section-shell rounded-[26px] p-2 transition-[transform,box-shadow,border-color,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
                  mobile
                    ? activeWithin
                      ? 'border-[#dddff1] bg-white shadow-[0_12px_24px_rgba(17,29,71,0.055)]'
                      : 'border-[#e7ebf6] bg-white shadow-[0_10px_22px_rgba(17,29,71,0.04)]'
                    : activeWithin
                      ? 'border-[rgba(68,49,160,0.18)] bg-white/88'
                      : 'bg-white/62',
                )}
              >
                <button
                  type="button"
                  onClick={() => onToggleSection(group.id)}
                  className="flex w-full items-center justify-between rounded-[20px] px-3 py-3 text-left transition duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#f7f8ff]"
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
                    'grid overflow-hidden transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]',
                    expanded ? 'grid-rows-[1fr] pt-1' : 'grid-rows-[0fr]',
                  )}
                >
                  <div
                    className={joinClassNames(
                      'min-h-0 overflow-hidden transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
                      expanded ? 'translate-y-0 opacity-100' : '-translate-y-1.5 opacity-0',
                    )}
                  >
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

      {compact ? (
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
        <div
          className={joinClassNames(
            'mt-auto shrink-0 border-t border-[#edf0fb] px-1 pt-4',
            mobile ? '' : 'lg:border-t-0 lg:pt-1',
          )}
        >
          <button
            type="button"
            onClick={() => setProfileMenuOpen((current) => !current)}
            className={joinClassNames(
              'section-shell flex w-full items-center gap-3 rounded-[24px] px-3 py-3 text-left transition hover:border-[rgba(68,49,160,0.18)] hover:bg-white/92',
              mobile ? 'border-[#e7ebf6] bg-white shadow-[0_10px_22px_rgba(17,29,71,0.04)]' : undefined,
            )}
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
  )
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
}: SidebarProps) {
  const [profileMenuOpen, setProfileMenuOpen] = useState(false)

  useEffect(() => {
    if (!mobileOpen) return

    const htmlStyle = document.documentElement.style
    const bodyStyle = document.body.style
    const previousHtmlOverflow = htmlStyle.overflow
    const previousBodyOverflow = bodyStyle.overflow
    const previousHtmlOverscroll = htmlStyle.overscrollBehaviorY
    const previousBodyOverscroll = bodyStyle.overscrollBehaviorY

    htmlStyle.overflow = 'hidden'
    bodyStyle.overflow = 'hidden'
    htmlStyle.overscrollBehaviorY = 'none'
    bodyStyle.overscrollBehaviorY = 'none'

    return () => {
      htmlStyle.overflow = previousHtmlOverflow
      bodyStyle.overflow = previousBodyOverflow
      htmlStyle.overscrollBehaviorY = previousHtmlOverscroll
      bodyStyle.overscrollBehaviorY = previousBodyOverscroll
    }
  }, [mobileOpen])

  const mobileDrawer =
    typeof document !== 'undefined'
      ? createPortal(
          <>
            <div
              className={joinClassNames(
                'fixed inset-0 z-30 transition-[opacity,backdrop-filter,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] lg:hidden',
                mobileOpen ? 'pointer-events-auto' : 'pointer-events-none',
              )}
              style={{
                opacity: mobileOpen ? 1 : 0,
                backgroundColor: mobileOpen ? 'rgba(17, 20, 48, 0.08)' : 'rgba(17, 20, 48, 0)',
                backdropFilter: mobileOpen ? 'blur(1px)' : 'blur(0px)',
              }}
              onClick={onCloseMobile}
            />
            <aside
              className={joinClassNames(
                'fixed inset-y-0 left-0 z-40 flex h-[100dvh] max-h-[100dvh] w-[min(86vw,22rem)] overflow-hidden rounded-none rounded-r-[34px] border-r border-[#e6ebf8] bg-[linear-gradient(180deg,#ffffff_0%,#f8faff_100%)] shadow-[0_18px_40px_rgba(17,29,71,0.10)] will-change-transform transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] lg:hidden',
                mobileOpen ? 'pointer-events-auto translate-x-0 opacity-100' : 'pointer-events-none -translate-x-[102%] opacity-100',
              )}
              aria-hidden={!mobileOpen}
            >
              <div className="h-full w-full overflow-hidden px-4 pr-4 pt-[calc(env(safe-area-inset-top)+1rem)] pb-[calc(env(safe-area-inset-bottom)+1.1rem)]">
                <SidebarBody
                  navigation={navigation}
                  activePage={activePage}
                  expandedSections={expandedSections}
                  compact={false}
                  mobile={true}
                  profileMenuOpen={profileMenuOpen}
                  setProfileMenuOpen={setProfileMenuOpen}
                  onCloseMobile={onCloseMobile}
                  onToggleCollapse={onToggleCollapse}
                  onExpandFromCollapsed={onExpandFromCollapsed}
                  onToggleSection={onToggleSection}
                  onSelectPage={onSelectPage}
                />
              </div>
            </aside>
          </>,
          document.body,
        )
      : null

  return (
    <>
      <aside
        className={joinClassNames(
          'glass-panel gradient-stroke hidden lg:sticky lg:top-0 lg:flex lg:h-[calc(100vh-2.5rem)] lg:rounded-[32px] transition-[width,padding] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]',
          collapsed ? 'lg:w-[88px] lg:p-3' : 'lg:w-[312px] lg:p-4',
        )}
      >
        <SidebarBody
          navigation={navigation}
          activePage={activePage}
          expandedSections={expandedSections}
          compact={collapsed}
          mobile={false}
          profileMenuOpen={profileMenuOpen}
          setProfileMenuOpen={setProfileMenuOpen}
          onCloseMobile={onCloseMobile}
          onToggleCollapse={onToggleCollapse}
          onExpandFromCollapsed={onExpandFromCollapsed}
          onToggleSection={onToggleSection}
          onSelectPage={onSelectPage}
        />
      </aside>

      {mobileDrawer}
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
