export interface DailyTheme {
  id: string
  title: string
  subtitle: string
  category: string
  cardContent: string
  keyPoints: string[]
  publishDate: string
  publisher: string
}

export interface ScriptBreakdown {
  openingEmpathy: string
  needInquiry: string
  solutionBoundary: string
  doctorHandoff: string
  priceExpression: string
  followUpPrep: string
}

export interface CheckinRecord {
  id: string
  themeId: string
  consultantName: string
  consultantAvatar: string
  storeName: string
  answer: string
  breakdown: ScriptBreakdown
  submitType: 'voice' | 'text'
  submitTime: string
  likes: number
  isLiked: boolean
  isRecommended: boolean
  supervisorComment?: string
  isCompliant: boolean
}

export interface CampaignGuideline {
  id: string
  title: string
  category: string
  packageDetails: string
  giftRules: string
  nonStackableItems: string[]
  refundPolicy: string
  validPeriod: string
  lastUpdated: string
}

export interface QAAnswer {
  id: string
  qaId: string
  answerContent: string
  answererName: string
  answererStore: string
  answerTime: string
  likes: number
  isRecommended: boolean
}

export interface CustomerQA {
  id: string
  question: string
  questionDetail: string
  isAnonymous: boolean
  askerName: string
  askerStore: string
  askTime: string
  answers: QAAnswer[]
  recommendedAnswerId?: string
  status: 'open' | 'resolved'
}

export interface StoreRanking {
  id: string
  storeName: string
  storeAvatar: string
  checkinRate: number
  excellentCount: number
  complianceRate: number
  totalScore: number
  rank: number
  trend: 'up' | 'down' | 'same'
}

export interface UserProfile {
  id: string
  name: string
  avatar: string
  storeName: string
  role: 'consultant' | 'supervisor' | 'store_manager'
  checkinStreak: number
  totalCheckins: number
  excellentCount: number
  complianceRate: number
  monthlyRank: number
}

export interface SupervisorReview {
  id: string
  themeTitle: string
  consultantName: string
  consultantAvatar: string
  comment: string
  rating: number
  reviewTime: string
  isPositive: boolean
}
