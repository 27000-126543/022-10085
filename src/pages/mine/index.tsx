import React from 'react'
import { View, Text, Image } from '@tarojs/components'
import Taro from '@tarojs/taro'
import styles from './index.module.scss'
import { useAppStore } from '@/store/useAppStore'
import { supervisorReviews } from '@/data/user'
import SectionHeader from '@/components/SectionHeader'

const MinePage: React.FC = () => {
  const { user } = useAppStore()

  const renderStars = (rating: number) => {
    const stars = []
    for (let i = 0; i < 5; i++) {
      stars.push(
        <Text key={i} className={styles.star}>{i < rating ? '⭐' : '☆'}</Text>
      )
    }
    return stars
  }

  return (
    <View className={styles.container}>
      <View className={styles.profileSection}>
        <Image className={styles.avatar} src={user.avatar} mode="aspectFill" />
        <View className={styles.profileInfo}>
          <Text className={styles.userName}>{user.name}</Text>
          <Text className={styles.userStore}>{user.storeName}</Text>
          <View className={styles.roleTag}>
            <Text className={styles.roleText}>
              {user.role === 'consultant' ? '咨询师' : user.role === 'supervisor' ? '主管' : '店长'}
            </Text>
          </View>
        </View>
      </View>

      <View className={styles.statsGrid}>
        <View className={styles.statItem}>
          <Text className={styles.statValue}>🔥{user.checkinStreak}</Text>
          <Text className={styles.statLabel}>连续打卡</Text>
        </View>
        <View className={styles.statDivider} />
        <View className={styles.statItem}>
          <Text className={styles.statValue}>{user.totalCheckins}</Text>
          <Text className={styles.statLabel}>总打卡</Text>
        </View>
        <View className={styles.statDivider} />
        <View className={styles.statItem}>
          <Text className={styles.statValue}>{user.excellentCount}</Text>
          <Text className={styles.statLabel}>优秀回答</Text>
        </View>
        <View className={styles.statDivider} />
        <View className={styles.statItem}>
          <Text className={styles.statValue}>{user.complianceRate}%</Text>
          <Text className={styles.statLabel}>合规率</Text>
        </View>
      </View>

      <View className={styles.contentSection}>
        <SectionHeader
          title="主管点评"
          actionText="查看全部"
          onAction={() => Taro.navigateTo({ url: '/pages/review/index' })}
        />
        {supervisorReviews.slice(0, 3).map((review) => (
          <View key={review.id} className={styles.reviewCard}>
            <View className={styles.reviewHeader}>
              <Text className={styles.reviewTheme}>{review.themeTitle}</Text>
              <Text className={styles.reviewTime}>{review.reviewTime}</Text>
            </View>
            <Text className={styles.reviewContent}>{review.comment}</Text>
            <View className={styles.reviewRating}>
              {renderStars(review.rating)}
            </View>
          </View>
        ))}
      </View>

      <View className={styles.menuSection}>
        <View className={styles.menuItem} onClick={() => Taro.navigateTo({ url: '/pages/review/index' })}>
          <Text className={styles.menuLabel}>主管点评记录</Text>
          <Text className={styles.menuArrow}>›</Text>
        </View>
        <View className={styles.menuItem} onClick={() => Taro.navigateTo({ url: '/pages/storeRank/index' })}>
          <Text className={styles.menuLabel}>门店排行详情</Text>
          <Text className={styles.menuArrow}>›</Text>
        </View>
      </View>
    </View>
  )
}

export default MinePage
