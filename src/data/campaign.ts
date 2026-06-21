import type { CampaignGuideline } from '@/types'

export const campaignGuidelines: CampaignGuideline[] = [
  {
    id: 'camp_001',
    title: '6月美白月套餐',
    category: '月度活动',
    packageDetails: '光子嫩肤3次+美白水光2次，套餐价8800元（原价13200），每人限购1套',
    giftRules: '赠送美白修复面膜5片+术后防晒霜1支，赠品不可折现',
    nonStackableItems: ['不可与新人体验价同享', '不可与充值赠送活动叠加', '会员折扣不叠加'],
    refundPolicy: '未使用可全额退款；已使用1次按单次原价扣费后退还余额；使用2次及以上不退款',
    validPeriod: '2026.06.01 - 2026.06.30',
    lastUpdated: '2026-06-01'
  },
  {
    id: 'camp_002',
    title: '新客首单立减',
    category: '获客活动',
    packageDetails: '首次到店消费满3000元立减500元，限首次消费顾客',
    giftRules: '额外赠送皮肤检测1次+术后修复护理1次',
    nonStackableItems: ['不可与套餐活动同享', '不可与分期优惠叠加', '不与其他立减活动叠加'],
    refundPolicy: '活动价消费后7天内可退款（扣除赠品价值），超出7天不予退款',
    validPeriod: '2026.06.01 - 2026.06.30',
    lastUpdated: '2026-06-01'
  },
  {
    id: 'camp_003',
    title: '老带新奖励计划',
    category: '获客活动',
    packageDetails: '老顾客推荐新顾客到店消费，双方各获500元项目代金券',
    giftRules: '代金券30天内有效，可叠加使用（最多2张），不可兑换现金',
    nonStackableItems: ['代金券不可与套餐活动叠加', '同一新客仅限1位老客推荐', '代金券不可用于充值'],
    refundPolicy: '使用代金券的订单退款时，代金券部分不退还现金',
    validPeriod: '2026.06.01 - 2026.08.31',
    lastUpdated: '2026-06-01'
  },
  {
    id: 'camp_004',
    title: '热玛吉周年庆特惠',
    category: '月度活动',
    packageDetails: '面部热玛吉单次9800元（原价14800），限时20个名额',
    giftRules: '赠送术后修复套餐（修复面膜3片+修复精华1支+防晒霜1支）',
    nonStackableItems: ['不可与任何其他优惠叠加', '不可使用代金券', '会员折扣不适用'],
    refundPolicy: '特价项目预付定金2000元不退，尾款到店消费前可退',
    validPeriod: '2026.06.15 - 2026.06.30',
    lastUpdated: '2026-06-15'
  },
  {
    id: 'camp_005',
    title: '暑期学生特惠',
    category: '季节活动',
    packageDetails: '凭学生证享受指定项目7折优惠（祛痘、补水、美白类），每人限3次',
    giftRules: '额外赠送学生护肤指导手册1份',
    nonStackableItems: ['不可与其他折扣叠加', '仅限本人使用', '不可转让'],
    refundPolicy: '未使用可全额退款，已使用按实际消费金额结算',
    validPeriod: '2026.07.01 - 2026.08.31',
    lastUpdated: '2026-06-20'
  },
  {
    id: 'camp_006',
    title: '充值赠送活动',
    category: '会员活动',
    packageDetails: '充值5000送500，充值10000送1500，充值20000送4000',
    giftRules: '赠送金额可直接用于项目消费，不设使用期限',
    nonStackableItems: ['赠送金额不可提现', '赠送金额不可用于购买套餐', '充值金额与赠送金额分开计算退款'],
    refundPolicy: '充值本金未消费可退还（扣除已使用赠送金额），赠送金额不退款',
    validPeriod: '2026.06.01 - 2026.06.30',
    lastUpdated: '2026-06-01'
  },
  {
    id: 'camp_007',
    title: '双人同行优惠',
    category: '获客活动',
    packageDetails: '两人同时到店消费，各享8.5折优惠（指定项目）',
    giftRules: '每人额外赠送术后修复护理1次',
    nonStackableItems: ['不可与套餐价叠加', '不可与代金券叠加', '会员折扣取低不叠'],
    refundPolicy: '同行优惠订单退款时按实际支付金额退还，不影响同行方',
    validPeriod: '2026.06.01 - 2026.07.31',
    lastUpdated: '2026-06-01'
  },
  {
    id: 'camp_008',
    title: '会员日专享折扣',
    category: '会员活动',
    packageDetails: '每月8号会员日，全场合项目9折，储值卡充值额外送5%',
    giftRules: '会员日当天消费额外赠送积分2倍',
    nonStackableItems: ['9折与充值赠送5%可叠加', '不可与套餐优惠叠加', '不可与特价项目叠加'],
    refundPolicy: '按会员日实际支付价格计算退款',
    validPeriod: '长期有效（每月8号）',
    lastUpdated: '2026-01-01'
  },
  {
    id: 'camp_009',
    title: '光子嫩肤体验卡',
    category: '获客活动',
    packageDetails: '光子嫩肤单次体验价680元（原价1680），限首次体验顾客',
    giftRules: '赠送皮肤检测+术后面膜2片',
    nonStackableItems: ['不可与套餐叠加', '不可使用代金券', '每位顾客限购1次'],
    refundPolicy: '体验价项目不退款，可改期1次（需提前24小时）',
    validPeriod: '2026.06.01 - 2026.06.30',
    lastUpdated: '2026-06-01'
  },
  {
    id: 'camp_010',
    title: '抗衰疗程组合优惠',
    category: '疗程活动',
    packageDetails: '热玛吉1次+超声炮1次+胶原蛋白1次，套餐价26800元（原价39600）',
    giftRules: '赠送术后修复大礼包（修复面膜5片+修复精华2支+防晒霜1支+颈纹霜1支）',
    nonStackableItems: ['不可与其他优惠叠加', '不可使用代金券', '会员折扣不叠加', '不可分期优惠叠加'],
    refundPolicy: '未使用全额退款；使用1项按单项原价扣费后退还余额；使用2项及以上不退款',
    validPeriod: '2026.06.01 - 2026.07.31',
    lastUpdated: '2026-06-10'
  }
]
