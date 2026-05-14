import type { MembershipTier } from '../types/membership'

export type PracticeSection = 'speaking' | 'writing' | 'reading' | 'listening'

export type PracticeItem = {
  id: string
  name: string
  nameEn: string
  section: PracticeSection
  minTier: MembershipTier
  blurb: string
  tips: string[]
}

export const practiceItems: PracticeItem[] = [
  {
    id: 'read-aloud',
    name: '朗读段落',
    nameEn: 'Read Aloud',
    section: 'speaking',
    minTier: 'free',
    blurb: '清晰发音、意群停顿与重弱读是得分关键。',
    tips: ['先扫读抓关键词', '保持自然语速', '句末降调收尾'],
  },
  {
    id: 'repeat-sentence',
    name: '复述句子',
    nameEn: 'Repeat Sentence',
    section: 'speaking',
    minTier: 'free',
    blurb: '短时记忆 + 语音还原，抓主干比逐词更重要。',
    tips: ['先记结构：主谓宾', '不确定的词用模糊音带过', '不要长时间停顿'],
  },
  {
    id: 'describe-image',
    name: '描述图片',
    nameEn: 'Describe Image',
    section: 'speaking',
    minTier: 'pro',
    blurb: '模板化开头 + 数据对比 + 总结句，稳定输出。',
    tips: ['15 秒规划：趋势/极值/对比', '用连接词串逻辑', '留 5 秒检查结尾'],
  },
  {
    id: 'retell-lecture',
    name: '复述讲座',
    nameEn: 'Re-tell Lecture',
    section: 'speaking',
    minTier: 'pro',
    blurb: '笔记符号法 + 讲座框架（背景-观点-例证）。',
    tips: ['只听主线，不抄细节', '用被动与名词化提升学术感'],
  },
  {
    id: 'answer-short',
    name: '简答题',
    nameEn: 'Answer Short Question',
    section: 'speaking',
    minTier: 'pro',
    blurb: '反应速度 + 精准词汇，控制在 1–2 词或极短句。',
    tips: ['听到疑问词立刻归类', '避免展开解释'],
  },
  {
    id: 'summarize-spoken',
    name: '听力总结',
    nameEn: 'Summarize Spoken Text',
    section: 'listening',
    minTier: 'vip',
    blurb: '听记同步，输出单句高分语法与信息密度。',
    tips: ['首句概括主题', '中间 2 句展开', '末句轻结论'],
  },
  {
    id: 'write-essay',
    name: '写作文',
    nameEn: 'Write Essay',
    section: 'writing',
    minTier: 'vip',
    blurb: '观点-论证-让步-结论结构，严控字数与时间。',
    tips: ['立场鲜明', '例子要具体', '留 2 分钟检查拼写'],
  },
  {
    id: 'swt',
    name: '段落总结',
    nameEn: 'Summarize Written Text',
    section: 'writing',
    minTier: 'pro',
    blurb: '一句搞定：并列信息用分词或从句压缩。',
    tips: ['只保留因果与转折', '控制 5–75 词区间'],
  },
  {
    id: 'rw-fib',
    name: '阅读填空（下拉）',
    nameEn: 'Reading & Writing: Fill in the Blanks',
    section: 'reading',
    minTier: 'pro',
    blurb: '语法搭配 + 篇章逻辑双线索解题。',
    tips: ['先判断词性', '再看搭配与指代'],
  },
  {
    id: 'wfd',
    name: '听写句子',
    nameEn: 'Write from Dictation',
    section: 'listening',
    minTier: 'vip',
    blurb: '机经高频 + 拼写肌肉记忆，决定听力天花板。',
    tips: ['草稿先写骨架', '复听检查冠词与复数'],
  },
]

export function getPracticeById(id: string) {
  return practiceItems.find((p) => p.id === id)
}
