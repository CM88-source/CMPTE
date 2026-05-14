import { Link } from 'react-router-dom'
import type { MembershipTier } from '../types/membership'

type LockPanelProps = {
  title: string
  description: string
  requiredTier: MembershipTier
}

const tierLabel: Record<MembershipTier, string> = {
  free: '免费',
  pro: 'Pro',
  vip: 'VIP',
}

export function LockPanel({
  title,
  description,
  requiredTier,
}: LockPanelProps) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-brand-200 bg-gradient-to-br from-white to-brand-50 p-8 text-center shadow-inner">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(-45deg, #2563eb 0, #2563eb 1px, transparent 1px, transparent 10px)',
        }}
      />
      <div className="relative mx-auto max-w-md space-y-3">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand-100 text-brand-700">
          <svg
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
            />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
        <p className="text-sm leading-relaxed text-slate-600">{description}</p>
        <p className="text-xs font-medium text-brand-700">
          需要 {tierLabel[requiredTier]} 及以上会员
        </p>
        <Link
          to="/pricing"
          className="inline-flex items-center justify-center rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700"
        >
          查看定价与权益
        </Link>
      </div>
    </div>
  )
}
