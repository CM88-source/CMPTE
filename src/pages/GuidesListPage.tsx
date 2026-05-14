import { Link } from 'react-router-dom'
import { guides } from '../data/guides'
import { useMembership } from '../context/MembershipContext'
import { tierMeetsMinimum } from '../types/membership'
import { TierBadge } from '../components/TierBadge'

export function GuidesListPage() {
  const { tier } = useMembership()

  return (
    <div className="space-y-8">
      <header className="text-left">
        <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">刷题攻略</h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
          每篇攻略均含免费预览段落；标记为 Pro / VIP 的深度要点将在文末加锁，升级后即可阅读全文。
        </p>
      </header>

      <div className="grid gap-4 md:grid-cols-2">
        {guides.map((g) => {
          const fullUnlocked = tierMeetsMinimum(tier, g.minTier)
          return (
            <Link
              key={g.id}
              to={`/guides/${g.id}`}
              className="flex flex-col rounded-2xl border border-slate-200/80 bg-white/95 p-6 text-left shadow-sm transition hover:border-brand-200 hover:shadow-md"
            >
              <div className="flex items-center justify-between gap-2">
                <TierBadge tier={g.minTier} />
                {!fullUnlocked && (
                  <span className="text-xs font-semibold text-amber-700">含付费章节</span>
                )}
              </div>
              <h2 className="mt-3 text-lg font-semibold text-slate-900">{g.title}</h2>
              <p className="mt-2 text-sm text-slate-600">{g.summary}</p>
              <p className="mt-4 text-sm font-medium text-brand-700">阅读攻略 →</p>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
