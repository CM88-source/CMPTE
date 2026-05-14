import type { MembershipTier } from '../types/membership'

export type Course = {
  id: string
  title: string
  instructor: string
  durationMin: number
  /** 完整观看所需的最低会员（低于则 5 分钟试看后锁定） */
  fullAccessTier: MembershipTier
  description: string
  outline: string[]
}

export const courses: Course[] = [
  {
    id: 'pte-core-speaking',
    title: 'PTE 口语核心体系课',
    instructor: 'Lin 老师',
    durationMin: 180,
    fullAccessTier: 'pro',
    description:
      '从评分维度拆解 RA / RS / DI / RL，配合真题带练与作业反馈思路。',
    outline: ['评分机制速览', 'RA 意群与重读', 'RS 记忆策略', 'DI 数据描述', 'RL 笔记法'],
  },
  {
    id: 'listening-intensive',
    title: '听力 FIB & SST 强化营',
    instructor: 'Mika',
    durationMin: 120,
    fullAccessTier: 'pro',
    description: '针对填空与总结题的高频场景词、语法预判与速记训练。',
    outline: ['场景词库', '语法预判', 'SST 信息分层', '错题复盘模板'],
  },
  {
    id: 'vip-writing-lab',
    title: 'VIP 写作实验室：批改级精讲',
    instructor: 'Aaron',
    durationMin: 240,
    fullAccessTier: 'vip',
    description: '逐句批改逻辑 + 高分同义替换词库，适合冲 79+ 学员。',
    outline: ['TR 拆解', 'CC 衔接升级', 'LR 学术表达', 'GRA 复杂度控制'],
  },
]

export function getCourseById(id: string) {
  return courses.find((c) => c.id === id)
}

/** 试看时长（秒） */
export const TRIAL_SECONDS = 300
