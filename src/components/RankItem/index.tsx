import React from 'react'
import { View, Text, Image } from '@tarojs/components'
import classnames from 'classnames'
import styles from './index.module.scss'
import type { StoreRanking } from '@/types'

interface RankItemProps {
  item: StoreRanking
}

const RankItem: React.FC<RankItemProps> = ({ item }) => {
  const rankClass = item.rank <= 3 ? `rank${item.rank}` : ''

  return (
    <View className={styles.item}>
      <View className={classnames(styles.rankBadge, styles[rankClass])}>
        <Text className={classnames(styles.rankText, styles[rankClass])}>{item.rank}</Text>
      </View>
      <Image className={styles.storeAvatar} src={item.storeAvatar} mode="aspectFill" />
      <View className={styles.storeInfo}>
        <View className={styles.storeNameRow}>
          <Text className={styles.storeName}>{item.storeName}</Text>
          {item.trend === 'up' && <Text className={styles.trendUp}>↑</Text>}
          {item.trend === 'down' && <Text className={styles.trendDown}>↓</Text>}
          {item.trend === 'same' && <Text className={styles.trendSame}>—</Text>}
        </View>
        <View className={styles.statsRow}>
          <View className={styles.stat}>
            <Text className={styles.statValue}>{item.checkinRate}%</Text>
            <Text className={styles.statLabel}>打卡率</Text>
          </View>
          <View className={styles.statDivider} />
          <View className={styles.stat}>
            <Text className={styles.statValue}>{item.excellentCount}</Text>
            <Text className={styles.statLabel}>优秀</Text>
          </View>
          <View className={styles.statDivider} />
          <View className={styles.stat}>
            <Text className={styles.statValue}>{item.complianceRate}%</Text>
            <Text className={styles.statLabel}>合规</Text>
          </View>
        </View>
      </View>
      <View className={styles.scoreWrap}>
        <Text className={styles.score}>{item.totalScore}</Text>
        <Text className={styles.scoreLabel}>总分</Text>
      </View>
    </View>
  )
}

export default RankItem
