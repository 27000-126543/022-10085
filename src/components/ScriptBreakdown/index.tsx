import React from 'react'
import { View, Text } from '@tarojs/components'
import styles from './index.module.scss'
import type { ScriptBreakdown as ScriptBreakdownType } from '@/types'

interface ScriptBreakdownProps {
  breakdown: ScriptBreakdownType
}

const dimensions = [
  { key: 'openingEmpathy' as const, label: '开场共情', icon: '💬' },
  { key: 'needInquiry' as const, label: '需求追问', icon: '🔍' },
  { key: 'solutionBoundary' as const, label: '方案边界', icon: '📋' },
  { key: 'doctorHandoff' as const, label: '医生衔接', icon: '🩺' },
  { key: 'priceExpression' as const, label: '价格表达', icon: '💰' },
  { key: 'followUpPrep' as const, label: '复诊铺垫', icon: '📅' }
]

const ScriptBreakdown: React.FC<ScriptBreakdownProps> = ({ breakdown }) => {
  return (
    <View className={styles.container}>
      {dimensions.map((dim) => (
        <View key={dim.key} className={styles.dimItem}>
          <View className={styles.dimHeader}>
            <Text className={styles.dimIcon}>{dim.icon}</Text>
            <Text className={styles.dimLabel}>{dim.label}</Text>
          </View>
          <Text className={styles.dimContent}>
            {breakdown[dim.key]}
          </Text>
        </View>
      ))}
    </View>
  )
}

export default ScriptBreakdown
