import type { ReactNode } from 'react'

import type { BarPoint, SlicePoint, TrendPoint } from '../data/dashboardData'

function joinClassNames(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(' ')
}

function buildLinePath(values: number[], width: number, height: number) {
  if (!values.length) return ''

  const max = Math.max(...values)
  const min = Math.min(...values)
  const range = Math.max(max - min, 1)

  return values
    .map((value, index) => {
      const x = (index / Math.max(values.length - 1, 1)) * width
      const y = height - ((value - min) / range) * height
      return `${index === 0 ? 'M' : 'L'} ${x.toFixed(2)} ${y.toFixed(2)}`
    })
    .join(' ')
}

function buildAreaPath(values: number[], width: number, height: number) {
  const line = buildLinePath(values, width, height)
  if (!line) return ''
  return `${line} L ${width} ${height} L 0 ${height} Z`
}

function buildConicGradient(slices: SlicePoint[]) {
  let start = 0

  return `conic-gradient(${slices
    .map((slice) => {
      const end = start + slice.value
      const part = `${slice.color} ${start}% ${end}%`
      start = end
      return part
    })
    .join(', ')})`
}

export function Surface({
  className,
  children,
}: {
  className?: string
  children: ReactNode
}) {
  return (
    <section
      className={joinClassNames(
        'surface-shell relative isolate w-full min-w-0 max-w-full rounded-[24px] border border-white/70 bg-white/88 p-4 shadow-[0_16px_36px_rgba(20,18,61,0.06)] backdrop-blur-xl sm:rounded-[28px] sm:p-5',
        className,
      )}
    >
      {children}
    </section>
  )
}

export function SectionBadge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-[#d9d2ff] bg-[#f3f0ff] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#5b48d4]">
      {children}
    </span>
  )
}

export function SectionIntro({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string
  title: string
  description: string
}) {
  return (
    <div className="flex flex-col gap-2.5 sm:gap-3">
      <SectionBadge>{eyebrow}</SectionBadge>
      <div className="space-y-2">
        <h1 className="font-['Manrope'] text-[1.85rem] font-extrabold tracking-[-0.04em] text-[#14153d] sm:text-[2.6rem]">
          {title}
        </h1>
        <p className="max-w-3xl text-sm font-medium leading-6 text-[#6d7294] sm:text-[15px] sm:leading-7">
          {description}
        </p>
      </div>
    </div>
  )
}

export function PeriodPills({
  items,
  active,
  onChange,
  className,
}: {
  items: { id: string; label: string }[]
  active: string
  onChange: (value: string) => void
  className?: string
}) {
  return (
    <div className={joinClassNames('flex flex-wrap items-center gap-2.5 sm:flex-nowrap sm:gap-3 sm:overflow-x-auto sm:pb-1', className)}>
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          onClick={() => onChange(item.id)}
          className={joinClassNames(
            'shrink-0 rounded-2xl border px-3.5 py-2 text-sm font-semibold whitespace-nowrap transition duration-150 sm:px-4',
            active === item.id
              ? 'border-[#4431A0] bg-[#4431A0] text-white'
              : 'border-[#e7e9f6] bg-white/90 text-[#4b4f72] hover:border-[#c9c1ff] hover:bg-[#f8f6ff]',
          )}
        >
          {item.label}
        </button>
      ))}
    </div>
  )
}

export function MetricCard({
  label,
  value,
  detail,
  tone = 'primary',
  sparkline,
}: {
  label: string
  value: string
  detail: string
  tone?: 'primary' | 'neutral' | 'deep'
  sparkline?: number[]
}) {
  const toneClass =
    tone === 'primary'
      ? 'from-[#f6f3ff] via-white to-[#efecff]'
      : tone === 'deep'
        ? 'from-[#1d255a] via-[#2f3770] to-[#4431A0] text-white'
        : 'from-[#fbfbff] via-white to-[#f2f4fb]'

  return (
    <Surface
      className={joinClassNames(
        'relative overflow-hidden bg-gradient-to-br',
        toneClass,
        tone === 'deep' ? 'border-[#2d3670]/50' : 'border-white/70',
      )}
    >
      <div className="relative z-10 flex items-start justify-between gap-4">
        <div className="space-y-3">
          <p
            className={joinClassNames(
              'text-sm font-medium',
              tone === 'deep' ? 'text-white/72' : 'text-[#72779a]',
            )}
          >
            {label}
          </p>
          <div className="space-y-1">
            <p className="font-['Manrope'] text-[1.75rem] font-extrabold tracking-[-0.04em] text-inherit sm:text-[1.95rem]">
              {value}
            </p>
            <p
              className={joinClassNames(
                'text-xs font-medium',
                tone === 'deep' ? 'text-white/72' : 'text-[#7f85a5]',
              )}
            >
              {detail}
            </p>
          </div>
        </div>
        {sparkline ? (
          <div className="rounded-2xl border border-white/60 bg-white/55 p-2">
            <Sparkline values={sparkline} accent={tone === 'deep' ? '#ffffff' : '#4431A0'} />
          </div>
        ) : null}
      </div>
      <div className="absolute right-[-40px] top-[-20px] h-28 w-28 rounded-full bg-[#4431A0]/10 blur-2xl" />
    </Surface>
  )
}

export function Sparkline({
  values,
  accent,
}: {
  values: number[]
  accent: string
}) {
  const width = 100
  const height = 42

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="h-[42px] w-[100px]" fill="none">
      <path d={buildAreaPath(values, width, height - 4)} fill={`${accent}1A`} transform="translate(0 4)" />
      <path
        d={buildLinePath(values, width, height - 8)}
        transform="translate(0 4)"
        stroke={accent}
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function AreaChart({
  title,
  subtitle,
  points,
  accent = '#4431A0',
  suffix = '%',
}: {
  title: string
  subtitle: string
  points: TrendPoint[]
  accent?: string
  suffix?: string
}) {
  const width = 420
  const height = 220
  const values = points.map((point) => point.value)
  const linePath = buildLinePath(values, width, height - 24)
  const areaPath = buildAreaPath(values, width, height - 24)
  const min = Math.min(...values)
  const max = Math.max(...values)

  return (
    <Surface className="h-full">
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <h3 className="font-['Manrope'] text-xl font-bold tracking-[-0.03em] text-[#17183f]">
            {title}
          </h3>
          <p className="mt-1 text-sm font-medium text-[#72779a]">{subtitle}</p>
        </div>
        <div className="rounded-2xl border border-[#e4ddff] bg-[#f8f6ff] px-3 py-2 text-right">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7d70d5]">Pico</p>
          <p className="font-['Manrope'] text-lg font-extrabold text-[#1b1d49]">
            {max.toFixed(1).replace('.', ',')}
            {suffix}
          </p>
        </div>
      </div>
      <div className="relative">
        <svg viewBox={`0 0 ${width} ${height}`} className="h-[240px] w-full overflow-visible">
          {[0, 1, 2, 3].map((line) => {
            const y = 18 + line * 54
            return <path key={line} d={`M 0 ${y} L ${width} ${y}`} stroke="#edf0f7" strokeDasharray="6 8" />
          })}
          <defs>
            <linearGradient id="chart-gradient" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor={accent} stopOpacity="0.24" />
              <stop offset="100%" stopColor={accent} stopOpacity="0.02" />
            </linearGradient>
          </defs>
          <path d={areaPath} transform="translate(0 18)" fill="url(#chart-gradient)" />
          <path
            d={linePath}
            transform="translate(0 18)"
            stroke={accent}
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />
          {values.map((value, index) => {
            const x = (index / Math.max(values.length - 1, 1)) * width
            const y = height - 24 - ((value - min) / Math.max(max - min, 1)) * (height - 24) + 18
            return (
              <g key={`${value}-${index}`}>
                <circle cx={x} cy={y} r="7" fill="white" />
                <circle cx={x} cy={y} r="4.5" fill={accent} />
              </g>
            )
          })}
        </svg>
        <div className="mt-3 grid grid-cols-4 gap-3 text-[12px] font-medium text-[#7b82a6] sm:grid-cols-8">
          {points.map((point) => (
            <div key={point.label} className="truncate">
              {point.label}
            </div>
          ))}
        </div>
      </div>
    </Surface>
  )
}

export function BarList({
  title,
  subtitle,
  items,
}: {
  title: string
  subtitle: string
  items: BarPoint[]
}) {
  return (
    <Surface className="h-full">
      <div className="mb-6">
        <h3 className="font-['Manrope'] text-xl font-bold tracking-[-0.03em] text-[#17183f]">{title}</h3>
        <p className="mt-1 text-sm font-medium text-[#72779a]">{subtitle}</p>
      </div>
      <div className="space-y-4">
        {items.map((item) => (
          <div key={item.label} className="space-y-2">
            <div className="flex items-center justify-between gap-4 text-sm font-medium text-[#4f5678]">
              <div className="flex items-center gap-3">
                <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                <span>{item.label}</span>
              </div>
              <span className="font-semibold text-[#15173d]">{item.value}%</span>
            </div>
            <div className="h-3 rounded-full bg-[#f0f2fb]">
              <div
                className="h-3 rounded-full"
                style={{ width: `${item.value}%`, backgroundColor: item.color }}
              />
            </div>
            {item.note ? <p className="text-xs font-medium text-[#8a90af]">{item.note}</p> : null}
          </div>
        ))}
      </div>
    </Surface>
  )
}

export function DonutCard({
  title,
  subtitle,
  slices,
  centerLabel,
  centerValue,
}: {
  title: string
  subtitle: string
  slices: SlicePoint[]
  centerLabel: string
  centerValue: string
}) {
  return (
    <Surface className="h-full">
      <div className="mb-6">
        <h3 className="font-['Manrope'] text-xl font-bold tracking-[-0.03em] text-[#17183f]">{title}</h3>
        <p className="mt-1 text-sm font-medium text-[#72779a]">{subtitle}</p>
      </div>
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center">
        <div className="flex justify-center">
          <div
            className="relative h-48 w-48 rounded-full"
            style={{ backgroundImage: buildConicGradient(slices) }}
          >
            <div className="absolute inset-[18px] flex items-center justify-center rounded-full bg-white shadow-inner">
              <div className="text-center">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#7f76c9]">
                  {centerLabel}
                </p>
                <p className="mt-2 font-['Manrope'] text-2xl font-extrabold tracking-[-0.04em] text-[#17183f]">
                  {centerValue}
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="grid flex-1 gap-3">
          {slices.map((slice) => (
            <div
              key={slice.label}
              className="flex items-center justify-between rounded-2xl border border-[#eef1fa] bg-[#fafbff] px-4 py-3"
            >
              <div className="flex items-center gap-3">
                <span className="h-3 w-3 rounded-full" style={{ backgroundColor: slice.color }} />
                <span className="text-sm font-medium text-[#4f5678]">{slice.label}</span>
              </div>
              <span className="font-['Manrope'] text-lg font-bold tracking-[-0.03em] text-[#17183f]">
                {slice.value}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </Surface>
  )
}

export function InsightList({
  title,
  items,
  tone = 'light',
}: {
  title: string
  items: string[]
  tone?: 'light' | 'deep'
}) {
  return (
    <Surface
      className={joinClassNames(
        tone === 'deep'
          ? 'border-[#312f71]/40 bg-[linear-gradient(150deg,#191d4b,#2a2f67_45%,#4431A0)] text-white'
          : undefined,
      )}
    >
      <div className="mb-5 flex items-center justify-between gap-3">
        <h3 className="font-['Manrope'] text-xl font-bold tracking-[-0.03em] text-inherit">{title}</h3>
        <span
          className={joinClassNames(
            'rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em]',
            tone === 'deep' ? 'bg-white/12 text-white/78' : 'bg-[#f3f0ff] text-[#6a57d7]',
          )}
        >
          IA
        </span>
      </div>
      <div className="space-y-3">
        {items.map((item) => (
          <div
            key={item}
            className={joinClassNames(
              'rounded-2xl border px-4 py-3 text-sm font-medium leading-6',
              tone === 'deep'
                ? 'border-white/12 bg-white/8 text-white/84'
                : 'border-[#eef1fa] bg-[#fafbff] text-[#50577a]',
            )}
          >
            {item}
          </div>
        ))}
      </div>
    </Surface>
  )
}

export function StatPillGrid({
  items,
}: {
  items: { label: string; value: string; tone: 'up' | 'down' | 'neutral' }[]
}) {
  return (
    <div className="mobile-rail gap-3 sm:grid sm:grid-cols-3">
      {items.map((item) => (
        <div
          key={item.label}
          className="mobile-rail-item mobile-rail-item--compact sm:min-w-0"
        >
          <div
            className={joinClassNames(
              'relative overflow-hidden rounded-2xl border px-4 py-4',
              item.tone === 'up'
                ? 'border-[#dbd4ff] bg-[#f6f3ff]'
                : item.tone === 'down'
                  ? 'border-[#dbe0f4] bg-[#f6f8fd]'
                  : 'border-[#eceffa] bg-white',
            )}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7b81a5]">{item.label}</p>
            <p className="mt-2 font-['Manrope'] text-2xl font-extrabold tracking-[-0.04em] text-[#17183f]">
              {item.value}
            </p>
          </div>
        </div>
      ))}
    </div>
  )
}

export function DistributionBars({
  title,
  subtitle,
  items,
}: {
  title: string
  subtitle: string
  items: BarPoint[]
}) {
  return (
    <Surface className="h-full">
      <div className="mb-6">
        <h3 className="font-['Manrope'] text-xl font-bold tracking-[-0.03em] text-[#17183f]">{title}</h3>
        <p className="mt-1 text-sm font-medium text-[#72779a]">{subtitle}</p>
      </div>
      <div className="space-y-4">
        {items.map((item) => (
          <div key={item.label} className="grid grid-cols-[80px_1fr_auto] items-center gap-4">
            <span className="text-sm font-medium text-[#5a617f]">{item.label}</span>
            <div className="h-3 rounded-full bg-[#f0f2fb]">
              <div className="h-3 rounded-full" style={{ width: `${item.value}%`, backgroundColor: item.color }} />
            </div>
            <span className="text-sm font-semibold text-[#17183f]">{item.value}%</span>
          </div>
        ))}
      </div>
    </Surface>
  )
}

export function SpotlightCard({
  accent,
  title,
  headline,
  description,
  tags,
}: {
  accent: string
  title: string
  headline: string
  description: string
  tags: string[]
}) {
  return (
    <Surface className="spotlight-card-gradient relative overflow-hidden border-white/80 bg-[linear-gradient(145deg,#ffffff,rgba(244,241,255,0.95))]">
      <div className="absolute right-[-10%] top-[-15%] h-44 w-44 rounded-full blur-3xl pointer-events-none" style={{ backgroundColor: `${accent}25`, maskImage: 'radial-gradient(circle at center, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.4) 60%, rgba(0,0,0,0) 100%)' }} />
      <div className="relative z-10 space-y-4">
        <div className="inline-flex rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em]" style={{ backgroundColor: `${accent}14`, color: accent }}>
          {title}
        </div>
        <div className="space-y-2">
          <h3 className="font-['Manrope'] text-[1.55rem] font-extrabold tracking-[-0.05em] text-[#14153d] sm:text-[2rem]">{headline}</h3>
          <p className="max-w-2xl text-sm font-medium leading-6 text-[#666c8e] sm:leading-7">{description}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-white/60 px-3 py-1.5 text-xs font-semibold text-[#475074]"
              style={{ backgroundColor: `${accent}0f` }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Surface>
  )
}
