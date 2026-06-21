import type { UserProfile, SupervisorReview } from '@/types'

export const currentUser: UserProfile = {
  id: 'user_001',
  name: '林小雅',
  avatar: 'https://picsum.photos/id/64/200/200',
  storeName: '南京西路旗舰店',
  role: 'consultant',
  checkinStreak: 15,
  totalCheckins: 128,
  excellentCount: 28,
  complianceRate: 95,
  monthlyRank: 3
}

export const supervisorReviews: SupervisorReview[] = [
  {
    id: 'rev_001',
    themeTitle: '敏感肌顾客如何介绍光子嫩肤',
    consultantName: '林小雅',
    consultantAvatar: 'https://picsum.photos/id/64/200/200',
    comment: '共情部分做得很好，需求追问可以再深入一些，建议多问1-2个问题再给方案。价格表达合规，继续保持！',
    rating: 4,
    reviewTime: '2026-06-22 09:00',
    isPositive: true
  },
  {
    id: 'rev_002',
    themeTitle: '高预算顾客如何避免过度推荐',
    consultantName: '林小雅',
    consultantAvatar: 'https://picsum.photos/id/64/200/200',
    comment: '主动做减法的意识很好，但需求评估环节还可以更系统化，建议使用需求评估表辅助沟通。',
    rating: 5,
    reviewTime: '2026-06-21 09:15',
    isPositive: true
  },
  {
    id: 'rev_003',
    themeTitle: '初次到店顾客如何建立信任',
    consultantName: '林小雅',
    consultantAvatar: 'https://picsum.photos/id/64/200/200',
    comment: '开场节奏把握得不错，但倾听比例还可以提高，建议7:3原则要更严格执行。',
    rating: 4,
    reviewTime: '2026-06-20 09:30',
    isPositive: true
  },
  {
    id: 'rev_004',
    themeTitle: '抗衰项目如何与顾客沟通预期效果',
    consultantName: '林小雅',
    consultantAvatar: 'https://picsum.photos/id/64/200/200',
    comment: '阶段性目标设定很好，但对比图展示环节要注意选择与顾客情况相近的案例，避免效果预期偏差。',
    rating: 4,
    reviewTime: '2026-06-19 09:00',
    isPositive: true
  },
  {
    id: 'rev_005',
    themeTitle: '术后护理如何做好复诊铺垫',
    consultantName: '林小雅',
    consultantAvatar: 'https://picsum.photos/id/64/200/200',
    comment: '回访节点设定清晰，但在护理建议中植入后续项目时可以更自然一些，不要太刻意。',
    rating: 3,
    reviewTime: '2026-06-18 09:20',
    isPositive: false
  },
  {
    id: 'rev_006',
    themeTitle: '价格敏感顾客如何推荐分期方案',
    consultantName: '林小雅',
    consultantAvatar: 'https://picsum.photos/id/64/200/200',
    comment: '分期类比很好，"每天42元"这个说法很生动。但注意不要过度强调低价，重点还是项目的价值。',
    rating: 4,
    reviewTime: '2026-06-17 09:10',
    isPositive: true
  }
]
