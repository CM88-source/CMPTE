import { Link, useParams } from 'react-router-dom'
import { getGuideById } from '../data/guides'
import { useMembership } from '../context/MembershipContext'
import { tierMeetsMinimum } from '../types/membership'
import { LockPanel } from '../components/LockPanel'
import { TierBadge } from '../components/TierBadge'

export function GuideDetailPage() {
  const { id } = useParams()
  const { tier } = useMembership()
  const guide = id ? getGuideById(id) : undefined

  if (!guide) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-slate-600">
        攻略不存在。
        <Link to="/guides" className="ml-2 font-semibold text-brand-700 underline">
          返回列表
        </Link>
      </div>
    )
  }

  const premiumUnlocked = tierMeetsMinimum(tier, guide.minTier)

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500">
        <Link to="/guides" className="font-medium text-brand-700 hover:underline">
          刷题攻略
        </Link>
        <span aria-hidden>/</span>
        <span className="text-slate-800">{guide.title}</span>
      </div>

      <article className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <header className="border-b border-slate-100 bg-gradient-to-r from-brand-50 to-white px-6 py-6 text-left sm:px-8">
          <div className="flex flex-wrap items-center gap-2">
            <TierBadge tier={guide.minTier} />
            <span className="text-xs font-medium text-slate-500">
              解锁深度内容需不低于该档会员
            </span>
          </div>
          <h1 className="mt-3 text-2xl font-bold text-slate-900 sm:text-3xl">{guide.title}</h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600">{guide.summary}</p>
        </header>

        <div className="space-y-8 px-6 py-8 text-left sm:px-8">
          <section className="space-y-3">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-brand-800">
              免费阅读
            </h2>
            {guide.preview.map((p) => (
              <p key={p} className="text-sm leading-relaxed text-slate-700">
                {p}
              </p>
            ))}
          </section>

          <section className="space-y-4">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-brand-800">
              深度攻略 · 付费章节
            </h2>
            {premiumUnlocked ? (
              <div className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50/60 p-5">
                {guide.premiumPoints.map((p) => (
                  <p key={p} className="text-sm leading-relaxed text-slate-800">
                    • {p}
                  </p>
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50/80 p-5">
                  <div className="space-y-2">
                    <div className="h-2.5 rounded-full bg-slate-200/90" />
                    <div className="h-2.5 w-11/12 rounded-full bg-slate-200/80" />
                    <div className="h-2.5 w-4/5 rounded-full bg-slate-200/70" />
                  </div>
                  <p className="mt-3 text-xs text-slate-500">
                    完整要点、训练表与批改样例已隐藏。
                  </p>
                </div>
                <LockPanel
                  title="付费内容已锁定"
                  description="升级会员后可阅读完整深度章节与可下载训练表（示意）。"
                  requiredTier={guide.minTier}
                />
              </div>
            )}
          </section>
        </div>
      </article>
    </div>
  )
}
