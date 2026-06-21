import React from 'react'
import { View, Text } from '@tarojs/components'
import styles from './index.module.scss'
import type { DailyTheme } from '@/types'

interface ThemeCardProps {
  theme: DailyTheme
  isCheckedIn: boolean
  onCheckin?: () => void
}

const ThemeCard: React.FC<ThemeCardProps> = ({ theme, isCheckedIn, onCheckin }) => {
  return (
    <View className={styles.card}>
      <View className={styles.categoryTag}>
        <Text className={styles.categoryText}>{theme.category}</Text>
      </View>
      <Text className={styles.title}>{theme.title}</Text>
      <Text className={styles.subtitle}>{theme.subtitle}</Text>
      <View className={styles.divider} />
      <Text className={styles.cardContent}>{theme.cardContent}</Text>
      <View className={styles.keyPoints}>
        {theme.keyPoints.map((point, idx) => (
          <View key={idx} className={styles.pointItem}>
            <View className={styles.pointDot} />
            <Text className={styles.pointText}>{point}</Text>
          </View>
        ))}
      </View>
      <View className={styles.footer}>
        <Text className={styles.publisher}>{theme.publisher} · {theme.publishDate}</Text>
        <View
          className={`${styles.checkinBtn} ${isCheckedIn ? styles.checked : ''}`}
          onClick={isCheckedIn ? undefined : onCheckin}
        >
          <Text className={styles.checkinBtnText}>
            {isCheckedIn ? '已打卡' : '去打卡'}
          </Text>
        </View>
      </View>
    </View>
  )
}

export default ThemeCard
