import { useMembership } from '../context/MembershipContext'
import type { MembershipTier } from '../types/membership'

type Plan = {
  id: MembershipTier
  name: string
  price: string
  tagline: string
  features: string[]
  highlighted?: boolean
}

const plans: Plan[] = [
  {
    id: 'free',
    name: '免费版',
    price: '¥0',
    tagline: '熟悉平台与基础题型',
    features: [
      '部分口语题型练习（如 RA / RS）',
      '攻略免费阅读区',
      '视频课程 5 分钟试看',
      '学习进度（示意）',
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    price: '¥199/月',
    tagline: '适合系统备考的大多数考生',
    highlighted: true,
    features: [
      '解锁绝大部分题型练习与进阶攻略',
      '视频课程完整观看（除 VIP 专属课外）',
      '刷题数据统计与错题本（示意）',
      '邮件答疑工单（示意）',
    ],
  },
  {
    id: 'vip',
    name: 'VIP',
    price: '¥399/月',
    tagline: '冲刺高分与批改级服务',
    features: [
      '包含 Pro 全部权益',
      'VIP 专属题型与写作实验室课程',
      '独家高分样例与批改精讲（示意）',
      '小群督学 + 模考复盘（示意）',
    ],
  },
]

export function PricingPage() {
  const { tier, setTier } = useMembership()

  return (
    <div className="space-y-10">
      <header className="text-left">
        <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">会员定价</h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
          三档会员覆盖从体验到冲刺的不同需求。以下为前端演示价格与权益文案，接入支付后可替换为真实商品 ID。
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-3">
        {plans.map((plan) => {
          const active = tier === plan.id
          return (
            <div
              key={plan.id}
              className={[
                'flex flex-col rounded-3xl border bg-white/95 p-6 text-left shadow-sm transition',
                plan.highlighted
                  ? 'border-brand-400 shadow-lg shadow-brand-900/10 ring-2 ring-brand-100'
                  : 'border-slate-200',
                active ? 'ring-2 ring-brand-500' : '',
              ].join(' ')}
            >
              {plan.highlighted && (
                <span className="mb-2 w-fit rounded-full bg-brand-600 px-2.5 py-0.5 text-xs font-semibold text-white">
                  推荐
                </span>
              )}
              <h2 className="text-lg font-semibold text-slate-900">{plan.name}</h2>
              <p className="mt-1 text-sm text-slate-500">{plan.tagline}</p>
              <p className="mt-4 text-3xl font-bold text-brand-800">{plan.price}</p>
              <ul className="mt-6 flex-1 space-y-2 text-sm text-slate-700">
                {plan.features.map((f) => (
                  <li key={f} className="flex gap-2">
                    <span className="mt-0.5 text-brand-500" aria-hidden>
                      ✓
                    </span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => setTier(plan.id)}
                className={[
                  'mt-8 w-full rounded-xl px-4 py-3 text-sm font-semibold transition',
                  plan.highlighted
                    ? 'bg-brand-600 text-white shadow-md hover:bg-brand-700'
                    : 'border border-brand-200 bg-white text-brand-800 hover:bg-brand-50',
                ].join(' ')}
              >
                {active ? '当前方案（演示）' : '模拟选择此档'}
              </button>
            </div>
          )
        })}
      </div>

      <section className="rounded-3xl border border-slate-200 bg-white/90 p-6 text-left shadow-inner sm:p-8">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-brand-800">
          权益对照（摘要）
        </h2>
        <div className="mt-4 overflow-x-auto">
          <table className="min-w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-500">
                <th className="py-2 pr-4 font-medium">功能</th>
                <th className="py-2 pr-4 font-medium">免费</th>
                <th className="py-2 pr-4 font-medium">Pro</th>
                <th className="py-2 font-medium">VIP</th>
              </tr>
            </thead>
            <tbody className="text-slate-700">
              {[
                ['题型练习', '基础', '进阶为主', '全部'],
                ['攻略付费章节', '—', '✓', '✓'],
                ['视频完整播放', '试看 5 分钟', '大部分课程', '全部含专属课'],
                ['高分批改示例', '—', '部分', '全部'],
              ].map(([a, b, c, d]) => (
                <tr key={a} className="border-b border-slate-100">
                  <td className="py-3 pr-4 font-medium text-slate-900">{a}</td>
                  <td className="py-3 pr-4">{b}</td>
                  <td className="py-3 pr-4">{c}</td>
                  <td className="py-3">{d}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
