import type { MembershipTier } from '../types/membership'

const styles: Record<MembershipTier, string> = {
  free: 'bg-slate-100 text-slate-700 ring-slate-200',
  pro: 'bg-brand-100 text-brand-800 ring-brand-200',
  vip: 'bg-amber-100 text-amber-900 ring-amber-200',
}

const labels: Record<MembershipTier, string> = {
  free: '免费',
  pro: 'Pro',
  vip: 'VIP',
}

export function TierBadge({ tier }: { tier: MembershipTier }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset ${styles[tier]}`}
    >
      {labels[tier]}
    </span>
  )
}
