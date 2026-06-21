import React from 'react'
import { View, Text } from '@tarojs/components'
import styles from './index.module.scss'
import type { CustomerQA } from '@/types'

interface QaCardProps {
  item: CustomerQA
  onTap?: () => void
}

const QaCard: React.FC<QaCardProps> = ({ item, onTap }) => {
  return (
    <View className={styles.card} onClick={onTap}>
      <View className={styles.header}>
        <View className={styles.statusTag}>
          <Text className={styles.statusText}>{item.status === 'open' ? '待解答' : '已解决'}</Text>
        </View>
        {item.isAnonymous && (
          <Text className={styles.anonymous}>匿名提问</Text>
        )}
      </View>
      <Text className={styles.question}>{item.question}</Text>
      <Text className={styles.questionDetail}>{item.questionDetail}</Text>
      <View className={styles.footer}>
        <Text className={styles.askerInfo}>{item.askerStore}</Text>
        <View className={styles.answerInfo}>
          <Text className={styles.answerCount}>{item.answers.length}个回答</Text>
          {item.recommendedAnswerId && (
            <View className={styles.recommendedTag}>
              <Text className={styles.recommendedText}>有推荐</Text>
            </View>
          )}
        </View>
      </View>
    </View>
  )
}

export default QaCard
