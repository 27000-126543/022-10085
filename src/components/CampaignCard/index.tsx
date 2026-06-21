import React from 'react'
import { View, Text } from '@tarojs/components'
import styles from './index.module.scss'
import type { CampaignGuideline } from '@/types'

interface CampaignCardProps {
  item: CampaignGuideline
}

const CampaignCard: React.FC<CampaignCardProps> = ({ item }) => {
  return (
    <View className={styles.card}>
      <View className={styles.header}>
        <View className={styles.categoryTag}>
          <Text className={styles.categoryText}>{item.category}</Text>
        </View>
        <Text className={styles.validPeriod}>{item.validPeriod}</Text>
      </View>
      <Text className={styles.title}>{item.title}</Text>

      <View className={styles.section}>
        <Text className={styles.sectionLabel}>套餐内容</Text>
        <Text className={styles.sectionContent}>{item.packageDetails}</Text>
      </View>

      <View className={styles.section}>
        <Text className={styles.sectionLabel}>赠品规则</Text>
        <Text className={styles.sectionContent}>{item.giftRules}</Text>
      </View>

      <View className={styles.section}>
        <Text className={styles.sectionLabel}>不可叠加</Text>
        {item.nonStackableItems.map((ns, idx) => (
          <View key={idx} className={styles.nonStackItem}>
            <Text className={styles.nonStackDot}>·</Text>
            <Text className={styles.nonStackText}>{ns}</Text>
          </View>
        ))}
      </View>

      <View className={styles.section}>
        <Text className={styles.sectionLabel}>退改限制</Text>
        <Text className={styles.sectionContent}>{item.refundPolicy}</Text>
      </View>

      <View className={styles.updateInfo}>
        <Text className={styles.updateText}>更新于 {item.lastUpdated}</Text>
      </View>
    </View>
  )
}

export default CampaignCard
