import { Link } from 'react-router-dom'
import { courses, TRIAL_SECONDS } from '../data/courses'
import { useMembership } from '../context/MembershipContext'
import { tierMeetsMinimum } from '../types/membership'
import { TierBadge } from '../components/TierBadge'

export function CoursesListPage() {
  const { tier } = useMembership()

  return (
    <div className="space-y-8">
      <header className="text-left">
        <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">视频课程</h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
          所有课程支持免费试看 {TRIAL_SECONDS / 60}{' '}
          分钟；试看结束后需满足课程的完整解锁档位方可继续观看。以下为演示数据。
        </p>
      </header>

      <div className="grid gap-4 md:grid-cols-2">
        {courses.map((c) => {
          const full = tierMeetsMinimum(tier, c.fullAccessTier)
          return (
            <Link
              key={c.id}
              to={`/courses/${c.id}`}
              className="flex flex-col rounded-2xl border border-slate-200/80 bg-white/95 p-6 text-left shadow-sm transition hover:border-brand-200 hover:shadow-md"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                  {c.instructor}
                </span>
                <TierBadge tier={c.fullAccessTier} />
              </div>
              <h2 className="mt-3 text-lg font-semibold text-slate-900">{c.title}</h2>
              <p className="mt-2 line-clamp-2 text-sm text-slate-600">{c.description}</p>
              <p className="mt-4 text-xs text-slate-500">
                时长约 {c.durationMin} 分钟 ·{' '}
                {full ? '您已可观看完整版' : `试看 ${TRIAL_SECONDS / 60} 分钟`}
              </p>
              <p className="mt-3 text-sm font-medium text-brand-700">进入课程 →</p>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
