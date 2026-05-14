import { Link, NavLink, Outlet } from 'react-router-dom'
import { useMembership } from '../context/MembershipContext'
import type { MembershipTier } from '../types/membership'

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  [
    'rounded-lg px-3 py-2 text-sm font-medium transition-colors',
    isActive
      ? 'bg-white/15 text-white shadow-sm'
      : 'text-blue-100 hover:bg-white/10 hover:text-white',
  ].join(' ')

const tiers: { id: MembershipTier; label: string }[] = [
  { id: 'free', label: '免费' },
  { id: 'pro', label: 'Pro' },
  { id: 'vip', label: 'VIP' },
]

export function AppLayout() {
  const { tier, setTier } = useMembership()

  return (
    <div className="flex min-h-dvh flex-col">
      <header className="border-b border-white/10 bg-gradient-to-r from-brand-800 via-brand-700 to-brand-600 text-white shadow-md">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="text-lg font-semibold tracking-tight text-white sm:text-xl"
            >
              PTE 备考中心
            </Link>
            <span className="hidden rounded-full border border-white/20 bg-white/10 px-2 py-0.5 text-xs font-medium text-blue-50 sm:inline">
              商务版
            </span>
          </div>
          <nav className="flex flex-wrap items-center gap-1 sm:gap-2">
            <NavLink to="/" end className={navLinkClass}>
              首页
            </NavLink>
            <NavLink to="/practice" className={navLinkClass}>
              题型练习
            </NavLink>
            <NavLink to="/guides" className={navLinkClass}>
              刷题攻略
            </NavLink>
            <NavLink to="/courses" className={navLinkClass}>
              视频课程
            </NavLink>
            <NavLink to="/pricing" className={navLinkClass}>
              会员定价
            </NavLink>
          </nav>
          <div className="flex flex-wrap items-center gap-2 sm:justify-end">
            <label className="flex items-center gap-2 text-xs text-blue-100">
              <span className="whitespace-nowrap">演示会员</span>
              <select
                value={tier}
                onChange={(e) => setTier(e.target.value as MembershipTier)}
                className="rounded-md border border-white/20 bg-white/10 px-2 py-1.5 text-sm font-medium text-white outline-none focus:ring-2 focus:ring-white/40"
              >
                {tiers.map((t) => (
                  <option key={t.id} value={t.id} className="text-slate-900">
                    {t.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 py-8">
        <Outlet />
      </main>

      <footer className="border-t border-slate-200/80 bg-white/60 py-6 text-center text-sm text-slate-500 backdrop-blur">
        <p>© {new Date().getFullYear()} PTE 备考中心 · 蓝白商务演示站点</p>
      </footer>
    </div>
  )
}
