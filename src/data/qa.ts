import type { CustomerQA } from '@/types'

export const customerQAs: CustomerQA[] = [
  {
    id: 'qa_001',
    question: '顾客做完热玛吉3天后说完全没效果怎么办？',
    questionDetail: '顾客做完热玛吉第3天来电话，说照镜子完全看不出变化，觉得被骗了，要求退款。情绪比较激动。',
    isAnonymous: true,
    askerName: '匿名咨询师',
    askerStore: '南京西路店',
    askTime: '2026-06-22 09:30',
    answers: [
      {
        id: 'ans_001',
        qaId: 'qa_001',
        answerContent: '先安抚情绪，然后专业解释：热玛吉的效果是渐进的，1-3个月是效果显现期，第3天还在恢复期。可以邀请顾客到店做术后检查，让医生当面评估恢复情况，增强信心。',
        answererName: '林小雅',
        answererStore: '南京西路店',
        answerTime: '2026-06-22 10:15',
        likes: 8,
        isRecommended: true
      },
      {
        id: 'ans_002',
        qaId: 'qa_001',
        answerContent: '这个问题需要在术前就做好预期管理。如果已经发生了，建议：1）先认同顾客感受；2）用案例说明效果周期；3）安排医生回访电话；4）提供术后护理加强方案。',
        answererName: '赵婉婷',
        answererStore: '静安寺店',
        answerTime: '2026-06-22 10:30',
        likes: 5,
        isRecommended: false
      }
    ],
    recommendedAnswerId: 'ans_001',
    status: 'resolved'
  },
  {
    id: 'qa_002',
    question: '顾客拿着别家低价来比价怎么办？',
    questionDetail: '顾客说另一家机构同样的热玛吉只要6800，我们卖9800，质疑我们价格虚高。',
    isAnonymous: true,
    askerName: '匿名咨询师',
    askerStore: '淮海中路店',
    askTime: '2026-06-22 11:00',
    answers: [
      {
        id: 'ans_003',
        qaId: 'qa_002',
        answerContent: '不贬低同行，重点强调我们的差异价值：1）设备正品验证；2）医生资质和经验；3）术后保障体系；4）真实案例可看。让顾客自己判断性价比。',
        answererName: '陈雨萱',
        answererStore: '南京西路店',
        answerTime: '2026-06-22 11:45',
        likes: 12,
        isRecommended: true
      }
    ],
    recommendedAnswerId: 'ans_003',
    status: 'resolved'
  },
  {
    id: 'qa_003',
    question: '顾客坚持要和上次不同的医生操作怎么办？',
    questionDetail: '老顾客对上次操作的医生不满意，这次指定要换医生，但我们那个时段只有一位医生。',
    isAnonymous: true,
    askerName: '匿名咨询师',
    askerStore: '陆家嘴店',
    askTime: '2026-06-22 14:00',
    answers: [
      {
        id: 'ans_004',
        qaId: 'qa_003',
        answerContent: '先了解不满意的具体原因，如果是沟通问题可以安排医生提前和顾客沟通。如果确实需要换医生，建议改期而非硬安排，顾客体验优先。',
        answererName: '孙晓芸',
        answererStore: '淮海中路店',
        answerTime: '2026-06-22 14:30',
        likes: 6,
        isRecommended: true
      }
    ],
    recommendedAnswerId: 'ans_004',
    status: 'resolved'
  },
  {
    id: 'qa_004',
    question: '顾客要求开发票但项目用了赠品金额怎么处理？',
    questionDetail: '顾客充值赠送了1500，现在要求按实际支付金额开发票，但财务说赠品部分不能开票，顾客不接受。',
    isAnonymous: true,
    askerName: '匿名咨询师',
    askerStore: '静安寺店',
    askTime: '2026-06-22 15:20',
    answers: [],
    status: 'open'
  },
  {
    id: 'qa_005',
    question: '顾客术后不按医嘱护理导致效果不佳怎么沟通？',
    questionDetail: '顾客做完光子嫩肤后第2天就去海边暴晒，现在皮肤严重反黑，要求我们负责。',
    isAnonymous: true,
    askerName: '匿名咨询师',
    askerStore: '南京西路店',
    askTime: '2026-06-22 16:00',
    answers: [
      {
        id: 'ans_005',
        qaId: 'qa_005',
        answerContent: '关键是有没有术前签字确认的护理须知。如果有签字记录，先展示记录说明已经告知，然后提供修复方案（费用可以给折扣），让顾客感受到我们在积极解决问题。',
        answererName: '周文静',
        answererStore: '南京西路店',
        answerTime: '2026-06-22 16:30',
        likes: 10,
        isRecommended: true
      }
    ],
    recommendedAnswerId: 'ans_005',
    status: 'resolved'
  },
  {
    id: 'qa_006',
    question: '如何在聊天中自然引导到医美话题？',
    questionDetail: '朋友聚会或者日常聊天时，有人提到皮肤问题，不知道怎么自然地引导到我们的项目，又不会显得在推销。',
    isAnonymous: true,
    askerName: '匿名咨询师',
    askerStore: '淮海中路店',
    askTime: '2026-06-21 10:00',
    answers: [
      {
        id: 'ans_006',
        qaId: 'qa_006',
        answerContent: '先分享自己的护肤经历，用"我之前也有这个问题"开场，然后说"后来做了一个项目改善了"，感兴趣的人自然会追问。不要主动推销，只分享经验。',
        answererName: '张美琪',
        answererStore: '淮海中路店',
        answerTime: '2026-06-21 10:30',
        likes: 7,
        isRecommended: false
      },
      {
        id: 'ans_007',
        qaId: 'qa_006',
        answerContent: '分享前后的对比照（遮住脸的那种），说"我做了xx之后真的改善了很多"，这比任何推销都有说服力。记住：分享>推销。',
        answererName: '林小雅',
        answererStore: '南京西路店',
        answerTime: '2026-06-21 11:00',
        likes: 9,
        isRecommended: true
      }
    ],
    recommendedAnswerId: 'ans_007',
    status: 'resolved'
  },
  {
    id: 'qa_007',
    question: '顾客带朋友来咨询但朋友一直唱反调怎么办？',
    questionDetail: '顾客本来有意向，但陪她来的朋友一直说"没必要做""都是骗人的"，严重影响了顾客的决策。',
    isAnonymous: true,
    askerName: '匿名咨询师',
    askerStore: '陆家嘴店',
    askTime: '2026-06-21 14:00',
    answers: [
      {
        id: 'ans_008',
        qaId: 'qa_007',
        answerContent: '不要和反调朋友正面冲突，而是单独和顾客沟通需求。可以说"我理解您朋友的担心，安全确实是第一位的，所以我们的流程是先检测再推荐"，把反对声音转化为信任背书。',
        answererName: '赵婉婷',
        answererStore: '静安寺店',
        answerTime: '2026-06-21 14:45',
        likes: 11,
        isRecommended: true
      }
    ],
    recommendedAnswerId: 'ans_008',
    status: 'resolved'
  },
  {
    id: 'qa_008',
    question: '顾客想用信用卡分期但我们不支持怎么办？',
    questionDetail: '顾客预算不够想分期，但我们机构暂不支持信用卡分期，顾客说那就不做了。',
    isAnonymous: true,
    askerName: '匿名咨询师',
    askerStore: '静安寺店',
    askTime: '2026-06-21 16:30',
    answers: [],
    status: 'open'
  },
  {
    id: 'qa_009',
    question: '新顾客上来就问最低价怎么应对？',
    questionDetail: '电话咨询的新客第一句话就是"你们热玛吉最低多少钱"，不给任何信息就要报价。',
    isAnonymous: true,
    askerName: '匿名咨询师',
    askerStore: '南京西路店',
    askTime: '2026-06-20 09:00',
    answers: [
      {
        id: 'ans_009',
        qaId: 'qa_009',
        answerContent: '不要直接报价，可以说"价格区间我可以说，但更适合您的方案需要到店评估。我们热玛吉面部从9800到14800都有，取决于您需要的区域和程度。建议您先来做个免费检测？"把价格转化为到店理由。',
        answererName: '陈雨萱',
        answererStore: '南京西路店',
        answerTime: '2026-06-20 09:30',
        likes: 15,
        isRecommended: true
      }
    ],
    recommendedAnswerId: 'ans_009',
    status: 'resolved'
  },
  {
    id: 'qa_010',
    question: '顾客做完美白项目后皮肤反而变黑了怎么解释？',
    questionDetail: '顾客做完美白水光后第5天说皮肤比做之前还黑，非常愤怒，要求赔偿。',
    isAnonymous: true,
    askerName: '匿名咨询师',
    askerStore: '淮海中路店',
    askTime: '2026-06-20 15:00',
    answers: [
      {
        id: 'ans_010',
        qaId: 'qa_010',
        answerContent: '这是反黑现象，部分人群术后正常反应。关键判断：1）是否在预期范围内；2）是否与术后护理有关。建议立即安排医生面诊评估，同时提供修复方案。态度上先认同顾客的焦虑，再专业解释。',
        answererName: '周文静',
        answererStore: '南京西路店',
        answerTime: '2026-06-20 15:30',
        likes: 8,
        isRecommended: true
      }
    ],
    recommendedAnswerId: 'ans_010',
    status: 'resolved'
  }
]
