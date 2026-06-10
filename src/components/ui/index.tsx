import { TrendingUp, TrendingDown, Minus } from 'lucide-react'

// ─── Badge ────────────────────────────────────────────────────────────────────
type BadgeVariant = 'active' | 'inactive' | 'pending' | 'present' | 'absent' | 'late' | 'upcoming' | 'ongoing' | 'completed' | 'issued' | 'revoked' | 'default'

const BADGE_STYLES: Record<BadgeVariant, string> = {
  active:    'bg-green-50 text-green-700 border-green-200',
  inactive:  'bg-gray-100 text-gray-600 border-gray-200',
  pending:   'bg-amber-50 text-amber-700 border-amber-200',
  present:   'bg-green-50 text-green-700 border-green-200',
  absent:    'bg-red-50 text-red-700 border-red-200',
  late:      'bg-amber-50 text-amber-700 border-amber-200',
  upcoming:  'bg-blue-50 text-blue-700 border-blue-200',
  ongoing:   'bg-purple-50 text-purple-700 border-purple-200',
  completed: 'bg-green-50 text-green-700 border-green-200',
  issued:    'bg-green-50 text-green-700 border-green-200',
  revoked:   'bg-red-50 text-red-700 border-red-200',
  default:   'bg-gray-100 text-gray-600 border-gray-200',
}

interface BadgeProps { label: string; variant?: BadgeVariant }

export function Badge({ label, variant = 'default' }: BadgeProps) {
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium border ${BADGE_STYLES[variant]}`}>
      {label}
    </span>
  )
}

// ─── StatCard ─────────────────────────────────────────────────────────────────
interface StatCardProps {
  title: string
  value: string | number
  change: string
  changeType: 'up' | 'down' | 'neutral'
  icon: React.ReactNode
  iconBg?: string
}

export function StatCard({ title, value, change, changeType, icon, iconBg = 'bg-blue-50' }: StatCardProps) {
  return (
    <div className="bg-white border border-gray-100 rounded-xl p-4">
      <div className="flex items-start justify-between mb-3">
        <div className={`w-9 h-9 rounded-lg ${iconBg} flex items-center justify-center`}>
          {icon}
        </div>
        <div className={`flex items-center gap-1 text-xs font-medium px-1.5 py-0.5 rounded-full ${
          changeType === 'up' ? 'bg-green-50 text-green-700' :
          changeType === 'down' ? 'bg-red-50 text-red-700' :
          'bg-gray-100 text-gray-500'
        }`}>
          {changeType === 'up' && <TrendingUp className="w-3 h-3" />}
          {changeType === 'down' && <TrendingDown className="w-3 h-3" />}
          {changeType === 'neutral' && <Minus className="w-3 h-3" />}
          {change}
        </div>
      </div>
      <p className="text-2xl font-semibold text-gray-900 mb-0.5">{value}</p>
      <p className="text-xs text-gray-400">{title}</p>
    </div>
  )
}

// ─── GpaBar ───────────────────────────────────────────────────────────────────
interface GpaBarProps { gpa: number; max?: number }

export function GpaBar({ gpa, max = 4 }: GpaBarProps) {
  const pct = Math.round((gpa / max) * 100)
  const color = gpa >= 3.5 ? 'bg-blue-500' : gpa >= 3.0 ? 'bg-amber-400' : gpa >= 2.5 ? 'bg-orange-400' : 'bg-red-400'
  const textColor = gpa >= 3.5 ? 'text-blue-600' : gpa >= 3.0 ? 'text-amber-600' : gpa >= 2.5 ? 'text-orange-600' : 'text-red-600'
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
        <div className={`h-full rounded-full ${color}`} style={{ width: `${pct}%` }} />
      </div>
      <span className={`text-xs font-medium min-w-[28px] text-right ${textColor}`}>{gpa.toFixed(1)}</span>
    </div>
  )
}

// ─── Avatar ───────────────────────────────────────────────────────────────────
const AVATAR_COLORS = [
  'bg-blue-100 text-blue-700',
  'bg-green-100 text-green-700',
  'bg-amber-100 text-amber-700',
  'bg-pink-100 text-pink-700',
  'bg-purple-100 text-purple-700',
  'bg-teal-100 text-teal-700',
  'bg-orange-100 text-orange-700',
]

interface AvatarProps { name: string; size?: 'sm' | 'md' | 'lg' }

export function Avatar({ name, size = 'md' }: AvatarProps) {
  const initials = name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()
  const colorIdx = name.charCodeAt(0) % AVATAR_COLORS.length
  const sizeClass = size === 'sm' ? 'w-7 h-7 text-[10px]' : size === 'lg' ? 'w-12 h-12 text-base' : 'w-8 h-8 text-xs'
  return (
    <div className={`${sizeClass} ${AVATAR_COLORS[colorIdx]} rounded-full flex items-center justify-center font-semibold flex-shrink-0`}>
      {initials}
    </div>
  )
}

// ─── Empty State ──────────────────────────────────────────────────────────────
interface EmptyStateProps { icon: React.ReactNode; title: string; description: string }

export function EmptyState({ icon, title, description }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center mb-3 text-gray-400">
        {icon}
      </div>
      <p className="text-sm font-medium text-gray-700 mb-1">{title}</p>
      <p className="text-xs text-gray-400 max-w-xs">{description}</p>
    </div>
  )
}

// ─── Section Header ───────────────────────────────────────────────────────────
interface SectionHeaderProps { title: string; count?: number; children?: React.ReactNode }

export function SectionHeader({ title, count, children }: SectionHeaderProps) {
  return (
    <div className="flex items-center justify-between mb-3">
      <div className="flex items-center gap-2">
        <h2 className="text-sm font-semibold text-gray-800">{title}</h2>
        {count !== undefined && (
          <span className="text-xs text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded-full">{count}</span>
        )}
      </div>
      <div className="flex items-center gap-2">{children}</div>
    </div>
  )
}

// ─── Table Wrapper ────────────────────────────────────────────────────────────
interface TableProps { children: React.ReactNode }

export function Table({ children }: TableProps) {
  return (
    <div className="bg-white border border-gray-100 rounded-xl overflow-hidden">
      <table className="w-full">{children}</table>
    </div>
  )
}

export function Th({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <th className={`text-left text-[11px] font-semibold text-gray-400 uppercase tracking-wider px-4 py-3 bg-gray-50 border-b border-gray-100 ${className}`}>
      {children}
    </th>
  )
}

export function Td({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <td className={`px-4 py-3 text-sm text-gray-700 border-b border-gray-50 ${className}`}>
      {children}
    </td>
  )
}

// ─── Filter Pills ─────────────────────────────────────────────────────────────
interface FilterPillsProps<T extends string> {
  options: { label: string; value: T }[]
  value: T
  onChange: (val: T) => void
}

export function FilterPills<T extends string>({ options, value, onChange }: FilterPillsProps<T>) {
  return (
    <div className="flex items-center gap-1.5">
      {options.map((opt) => (
        <button
          key={opt.value}
          onClick={() => onChange(opt.value)}
          className={`px-3 py-1 text-xs rounded-full border transition-colors ${
            value === opt.value
              ? 'bg-blue-50 text-blue-700 border-blue-200 font-medium'
              : 'bg-white text-gray-500 border-gray-200 hover:border-gray-300'
          }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  )
}

// ─── Pagination ───────────────────────────────────────────────────────────────
interface PaginationProps {
  current: number
  total: number
  perPage: number
  onChange: (page: number) => void
}

export function Pagination({ current, total, perPage, onChange }: PaginationProps) {
  const totalPages = Math.ceil(total / perPage)
  const start = (current - 1) * perPage + 1
  const end = Math.min(current * perPage, total)

  return (
    <div className="flex items-center justify-between px-4 py-3 border-t border-gray-100">
      <p className="text-xs text-gray-400">
        Showing {start}–{end} of {total}
      </p>
      <div className="flex items-center gap-1">
        <button
          onClick={() => onChange(current - 1)}
          disabled={current === 1}
          className="w-7 h-7 flex items-center justify-center rounded-lg border border-gray-200 text-xs text-gray-500 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          ‹
        </button>
        {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => i + 1).map((p) => (
          <button
            key={p}
            onClick={() => onChange(p)}
            className={`w-7 h-7 flex items-center justify-center rounded-lg text-xs transition-colors ${
              p === current
                ? 'bg-blue-600 text-white border border-blue-600'
                : 'border border-gray-200 text-gray-500 hover:bg-gray-50'
            }`}
          >
            {p}
          </button>
        ))}
        <button
          onClick={() => onChange(current + 1)}
          disabled={current === totalPages}
          className="w-7 h-7 flex items-center justify-center rounded-lg border border-gray-200 text-xs text-gray-500 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          ›
        </button>
      </div>
    </div>
  )
}
