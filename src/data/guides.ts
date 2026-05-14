import type { MembershipTier } from '../types/membership'

export type Guide = {
  id: string
  title: string
  summary: string
  minTier: MembershipTier
  /** 免费可见段落（攻略页展示） */
  preview: string[]
  /** 付费解锁的完整攻略要点 */
  premiumPoints: string[]
}

export const guides: Guide[] = [
  {
    id: 'speaking-7',
    title: '口语冲 7：流利度与发音的取舍',
    summary: '如何在有限备考时间内最大化 Speaking 分数。',
    minTier: 'free',
    preview: [
      '流利度优先于长难句：自然停顿比分段背诵更讨喜。',
      '发音问题集中在元音饱满度与尾辅音，不要吞音。',
    ],
    premiumPoints: [
      'DI 模板 3 套轮换，避免机械重复被识别。',
      'RS 错题本：按音节拆分 + 影子跟读 7 天周期表。',
      '考场麦克风距离与喷麦处理清单。',
    ],
  },
  {
    id: 'rs-drill',
    title: 'Repeat Sentence 刷题节奏（进阶）',
    summary: '从「听懂」到「复述」再到「稳定得分」的三阶段训练法。',
    minTier: 'pro',
    preview: [
      '阶段一：只听主干，复述 60% 内容即可，建立信心。',
      '阶段二：引入笔记符号，补齐修饰成分。',
    ],
    premiumPoints: [
      '阶段三：限时 20 题/组，模拟考试脑力曲线。',
      '高频失分音对比表（连读弱读 40 组）。',
      '考前 48 小时：只做中档题，保持手感不上强度。',
    ],
  },
  {
    id: 'writing-template',
    title: '写作模板反套路：SWT & WE 双保险',
    summary: '用「信息压缩」而不是「套话堆叠」拿写作高分。',
    minTier: 'vip',
    preview: [
      'SWT 必须保留因果链：because / therefore / which leads to。',
      'WE 开头段忌空洞宏大叙事，应直接回应题干关键词。',
    ],
    premiumPoints: [
      'SWT 一句成文检查表（12 项扣分雷区）。',
      'WE 论证段落 PEEL 结构与真题映射 20 例。',
      'VIP 独享：考官视角批改样例与改写对比。',
    ],
  },
]

export function getGuideById(id: string) {
  return guides.find((g) => g.id === id)
}
