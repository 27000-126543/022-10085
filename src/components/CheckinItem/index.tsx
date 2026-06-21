import React, { useState } from 'react'
import { View, Text, Image } from '@tarojs/components'
import classnames from 'classnames'
import styles from './index.module.scss'
import type { CheckinRecord } from '@/types'
import ScriptBreakdown from '@/components/ScriptBreakdown'

interface CheckinItemProps {
  record: CheckinRecord
}

const CheckinItem: React.FC<CheckinItemProps> = ({ record }) => {
  const [expanded, setExpanded] = useState(false)
  const [liked, setLiked] = useState(record.isLiked)
  const [likeCount, setLikeCount] = useState(record.likes)

  const handleLike = () => {
    if (liked) {
      setLiked(false)
      setLikeCount(likeCount - 1)
    } else {
      setLiked(true)
      setLikeCount(likeCount + 1)
    }
  }

  return (
    <View className={styles.card}>
      <View className={styles.header}>
        <View className={styles.userInfo}>
          <Image className={styles.avatar} src={record.consultantAvatar} mode="aspectFill" />
          <View className={styles.nameWrap}>
            <Text className={styles.name}>{record.consultantName}</Text>
            <Text className={styles.store}>{record.storeName}</Text>
          </View>
        </View>
        <View className={styles.metaRow}>
          {record.isRecommended && (
            <View className={styles.recommendTag}>
              <Text className={styles.recommendText}>推荐</Text>
            </View>
          )}
          <View className={classnames(styles.complianceTag, record.isCompliant ? styles.compliant : styles.noncompliant)}>
            <Text className={styles.complianceText}>{record.isCompliant ? '合规' : '待改进'}</Text>
          </View>
        </View>
      </View>

      <Text className={styles.answer}>{record.answer}</Text>

      <View className={styles.breakdownToggle} onClick={() => setExpanded(!expanded)}>
        <Text className={styles.breakdownToggleText}>
          {expanded ? '收起6维度拆分' : '展开6维度拆分'}
        </Text>
        <Text className={styles.breakdownArrow}>{expanded ? '▲' : '▼'}</Text>
      </View>

      {expanded && (
        <View className={styles.breakdownWrap}>
          <ScriptBreakdown breakdown={record.breakdown} />
        </View>
      )}

      {record.supervisorComment && (
        <View className={styles.supervisorComment}>
          <Text className={styles.commentLabel}>主管点评：</Text>
          <Text className={styles.commentContent}>{record.supervisorComment}</Text>
        </View>
      )}

      <View className={styles.footer}>
        <View className={styles.timeRow}>
          <Text className={styles.submitType}>{record.submitType === 'voice' ? '语音' : '文字'}</Text>
          <Text className={styles.submitTime}>{record.submitTime}</Text>
        </View>
        <View className={styles.likeBtn} onClick={handleLike}>
          <Text className={classnames(styles.likeIcon, liked && styles.liked)}>{liked ? '❤️' : '🤍'}</Text>
          <Text className={styles.likeCount}>{likeCount}</Text>
        </View>
      </View>
    </View>
  )
}

export default CheckinItem
