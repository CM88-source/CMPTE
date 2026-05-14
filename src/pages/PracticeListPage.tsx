import { Link } from 'react-router-dom'
import { practiceItems, type PracticeSection } from '../data/practice'
import { useMembership } from '../context/MembershipContext'
import { tierMeetsMinimum } from '../types/membership'
import { TierBadge } from '../components/TierBadge'
import type { MembershipTier } from '../types/membership'

const sectionLabel: Record<PracticeSection, string> = {
  speaking: '口语',
  writing: '写作',
  reading: '阅读',
  listening: '听力',
}

const tierForLabel: Record<MembershipTier, string> = {
  free: '免费',
  pro: 'Pro',
  vip: 'VIP',
}

export function PracticeListPage() {
  const { tier } = useMembership()

  return (
    <div className="space-y-8">
      <header className="text-left">
        <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">题型练习</h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
          覆盖 PTE 主流题型。卡片角标为最低可练会员档；未满足时仍可进入详情页查看说明与升级引导。
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {practiceItems.map((item) => {
          const unlocked = tierMeetsMinimum(tier, item.minTier)
          return (
            <Link
              key={item.id}
              to={`/practice/${item.id}`}
              className="group flex flex-col rounded-2xl border border-slate-200/80 bg-white/90 p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-2">
                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600">
                  {sectionLabel[item.section]}
                </span>
                {!unlocked && (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-700">
                    <svg className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
                      <path
                        fillRule="evenodd"
                        d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                    需 {tierForLabel[item.minTier]}
                  </span>
                )}
              </div>
              <h2 className="mt-3 text-lg font-semibold text-slate-900 group-hover:text-brand-800">
                {item.name}
              </h2>
              <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                {item.nameEn}
              </p>
              <p className="mt-2 line-clamp-2 text-sm text-slate-600">{item.blurb}</p>
              <div className="mt-4 flex items-center justify-between text-xs">
                <TierBadge tier={item.minTier} />
                <span className="font-medium text-brand-700 group-hover:underline">
                  进入练习
                </span>
              </div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
