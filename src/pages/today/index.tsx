import React from 'react'
import { View, Text } from '@tarojs/components'
import Taro from '@tarojs/taro'
import classnames from 'classnames'
import styles from './index.module.scss'
import { useAppStore } from '@/store/useAppStore'
import { dailyThemes } from '@/data/theme'
import { checkinRecords } from '@/data/checkin'
import ThemeCard from '@/components/ThemeCard'
import CheckinItem from '@/components/CheckinItem'
import SectionHeader from '@/components/SectionHeader'

const TodayPage: React.FC = () => {
  const { user, todayCheckedIn } = useAppStore()
  const todayTheme = dailyThemes[0]
  const todayCheckins = checkinRecords.filter((r) => r.themeId === todayTheme.id)

  const handleCheckin = () => {
    Taro.navigateTo({ url: '/pages/checkin/index' })
  }

  const getGreeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return '早上好 ☀️'
    if (hour < 18) return '下午好 🌤'
    return '晚上好 🌙'
  }

  return (
    <View className={styles.container}>
      <View className={styles.headerSection}>
        <Text className={styles.greeting}>{getGreeting()}</Text>
        <View className={styles.dateRow}>
          <Text className={styles.dateText}>
            {new Date().toLocaleDateString('zh-CN', { month: 'long', day: 'numeric', weekday: 'long' })}
          </Text>
          <View className={styles.streakBadge}>
            <Text className={styles.streakText}>🔥 连续{user.checkinStreak}天</Text>
          </View>
        </View>
      </View>

      <View className={styles.contentSection}>
        <SectionHeader title="今日主题" />
        <ThemeCard
          theme={todayTheme}
          isCheckedIn={todayCheckedIn}
          onCheckin={handleCheckin}
        />

        <View className={styles.checkinStatus}>
          <View className={classnames(styles.statusDot, todayCheckedIn ? styles.checked : styles.unchecked)} />
          <Text className={styles.statusText}>
            {todayCheckedIn ? '今日已打卡，继续保持！' : '今日尚未打卡，快去提交你的回答吧'}
          </Text>
        </View>

        <SectionHeader
          title="同事回答"
          actionText="查看全部"
          onAction={() => {
            console.info('[Today] navigate to all checkins')
          }}
        />
        {todayCheckins.length > 0 ? (
          todayCheckins.map((record) => (
            <CheckinItem key={record.id} record={record} />
          ))
        ) : (
          <View className={styles.emptyHint}>
            <Text className={styles.emptyText}>暂无同事回答，成为第一个提交的人吧</Text>
          </View>
        )}
      </View>

      {!todayCheckedIn && (
        <View className={styles.floatBtn}>
          <View className={styles.checkinFloatBtn} onClick={handleCheckin}>
            <Text className={styles.checkinFloatBtnText}>去打卡</Text>
          </View>
        </View>
      )}
    </View>
  )
}

export default TodayPage
