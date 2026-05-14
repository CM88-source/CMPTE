import { Link } from 'react-router-dom'
import { useMembership } from '../context/MembershipContext'
import { TierBadge } from '../components/TierBadge'

export function HomePage() {
  const { tier } = useMembership()

  return (
    <div className="space-y-12">
      <section className="grid gap-10 rounded-3xl border border-brand-100 bg-white/90 p-8 shadow-lg shadow-brand-900/5 backdrop-blur md:grid-cols-[1.1fr_0.9fr] md:p-12">
        <div className="space-y-6 text-left">
          <div className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-800 ring-1 ring-brand-100">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
            蓝白商务风 · 一站式 PTE 备考
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            用可量化的练习路径，
            <span className="text-brand-700">稳定冲分</span>
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-slate-600">
            题型练习按会员解锁，攻略深度内容付费开放，视频课支持{' '}
            <span className="font-semibold text-slate-800">5 分钟试听</span>
            后升级完整版。当前演示身份：
            <TierBadge tier={tier} />
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/practice"
              className="inline-flex items-center justify-center rounded-xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-brand-600/30 transition hover:bg-brand-700"
            >
              进入题型练习
            </Link>
            <Link
              to="/pricing"
              className="inline-flex items-center justify-center rounded-xl border border-brand-200 bg-white px-5 py-3 text-sm font-semibold text-brand-800 transition hover:bg-brand-50"
            >
              查看会员方案
            </Link>
          </div>
          <dl className="grid gap-4 pt-2 sm:grid-cols-3">
            {[
              ['20+', '题型覆盖'],
              ['5 min', '视频试听'],
              ['3 档', '会员体系'],
            ].map(([k, v]) => (
              <div key={v} className="rounded-2xl border border-slate-100 bg-slate-50/80 p-4">
                <dt className="text-2xl font-bold text-brand-800">{k}</dt>
                <dd className="text-xs font-medium text-slate-500">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="relative overflow-hidden rounded-2xl border border-brand-100 bg-gradient-to-br from-brand-50 via-white to-slate-50 p-6 shadow-inner">
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-brand-200/40 blur-3xl" />
          <div className="absolute -bottom-12 -left-8 h-36 w-36 rounded-full bg-sky-200/40 blur-3xl" />
          <div className="relative space-y-4 text-left">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-brand-800">
              今日学习面板（示意）
            </h2>
            <ul className="space-y-3 text-sm text-slate-700">
              <li className="flex items-center justify-between rounded-xl bg-white/80 px-3 py-2 shadow-sm ring-1 ring-slate-100">
                <span>Read Aloud · 精读 3 篇</span>
                <span className="text-xs font-medium text-emerald-600">已完成</span>
              </li>
              <li className="flex items-center justify-between rounded-xl bg-white/80 px-3 py-2 shadow-sm ring-1 ring-slate-100">
                <span>Repeat Sentence · 真题 20 句</span>
                <span className="text-xs font-medium text-amber-600">进行中</span>
              </li>
              <li className="flex items-center justify-between rounded-xl bg-white/80 px-3 py-2 shadow-sm ring-1 ring-slate-100">
                <span>视频课 · 口语体系（试看）</span>
                <span className="text-xs font-medium text-brand-700">可继续</span>
              </li>
            </ul>
            <p className="text-xs text-slate-500">
              以上为界面示例数据，后端接入后可替换为真实学习进度。
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
