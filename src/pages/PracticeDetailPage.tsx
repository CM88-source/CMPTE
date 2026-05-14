import { Link, useParams } from 'react-router-dom'
import { getPracticeById } from '../data/practice'
import { useMembership } from '../context/MembershipContext'
import { tierMeetsMinimum } from '../types/membership'
import { LockPanel } from '../components/LockPanel'
import { TierBadge } from '../components/TierBadge'

export function PracticeDetailPage() {
  const { id } = useParams()
  const { tier } = useMembership()
  const item = id ? getPracticeById(id) : undefined

  if (!item) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-slate-600">
        未找到该题型。
        <Link to="/practice" className="ml-2 font-semibold text-brand-700 underline">
          返回列表
        </Link>
      </div>
    )
  }

  const unlocked = tierMeetsMinimum(tier, item.minTier)

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500">
        <Link to="/practice" className="font-medium text-brand-700 hover:underline">
          题型练习
        </Link>
        <span aria-hidden>/</span>
        <span className="text-slate-800">{item.name}</span>
      </div>

      <header className="text-left">
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">{item.name}</h1>
          <TierBadge tier={item.minTier} />
        </div>
        <p className="mt-1 text-sm font-medium text-slate-500">{item.nameEn}</p>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-600">{item.blurb}</p>
      </header>

      {unlocked ? (
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-sm font-semibold text-slate-900">练习区（示意）</h2>
          <p className="mt-2 text-sm text-slate-600">
            此处可接入题库组件、录音评测或计时器。当前为静态演示。
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-slate-700">
            {item.tips.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
          <div className="mt-6 rounded-xl bg-brand-50/80 p-4 text-sm text-brand-900 ring-1 ring-brand-100">
            建议练习量：每日 15–30 分钟，配合「刷题攻略」中的阶段表执行。
          </div>
        </section>
      ) : (
        <LockPanel
          title="该题型需要更高会员等级"
          description="升级后可解锁本题型的完整练习区、题库与记录功能（示意）。"
          requiredTier={item.minTier}
        />
      )}
    </div>
  )
}
