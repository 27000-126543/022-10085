import React from 'react'
import { View, Text, Image } from '@tarojs/components'
import classnames from 'classnames'
import styles from './index.module.scss'
import { useAppStore } from '@/store/useAppStore'
import { storeRankings } from '@/data/ranking'
import RankItem from '@/components/RankItem'
import SectionHeader from '@/components/SectionHeader'

const RankingPage: React.FC = () => {
  const { rankingPeriod, setRankingPeriod, user } = useAppStore()
  const top3 = storeRankings.slice(0, 3)
  const rest = storeRankings.slice(3)
  const myStoreRank = storeRankings.find((s) => s.storeName.includes('南京西路'))

  return (
    <View className={styles.container}>
      <View className={styles.topSection}>
        <View className={styles.periodSwitch}>
          <View
            className={classnames(styles.periodBtn, rankingPeriod === 'week' && styles.active)}
            onClick={() => setRankingPeriod('week')}
          >
            <Text className={classnames(styles.periodText, rankingPeriod === 'week' && styles.active)}>
              本周
            </Text>
          </View>
          <View
            className={classnames(styles.periodBtn, rankingPeriod === 'month' && styles.active)}
            onClick={() => setRankingPeriod('month')}
          >
            <Text className={classnames(styles.periodText, rankingPeriod === 'month' && styles.active)}>
              本月
            </Text>
          </View>
        </View>

        <View className={styles.podiumSection}>
          {top3[1] && (
            <View className={classnames(styles.podiumItem, styles.second)}>
              <Text className={styles.podiumCrown}>🥈</Text>
              <Image className={styles.podiumAvatar} src={top3[1].storeAvatar} mode="aspectFill" />
              <Text className={styles.podiumName}>{top3[1].storeName.replace('店', '')}</Text>
              <Text className={styles.podiumScore}>{top3[1].totalScore}</Text>
              <View className={styles.podiumBar} />
            </View>
          )}
          {top3[0] && (
            <View className={classnames(styles.podiumItem, styles.first)}>
              <Text className={styles.podiumCrown}>🥇</Text>
              <Image className={styles.podiumAvatar} src={top3[0].storeAvatar} mode="aspectFill" />
              <Text className={styles.podiumName}>{top3[0].storeName.replace('店', '')}</Text>
              <Text className={styles.podiumScore}>{top3[0].totalScore}</Text>
              <View className={styles.podiumBar} />
            </View>
          )}
          {top3[2] && (
            <View className={classnames(styles.podiumItem, styles.third)}>
              <Text className={styles.podiumCrown}>🥉</Text>
              <Image className={styles.podiumAvatar} src={top3[2].storeAvatar} mode="aspectFill" />
              <Text className={styles.podiumName}>{top3[2].storeName.replace('店', '')}</Text>
              <Text className={styles.podiumScore}>{top3[2].totalScore}</Text>
              <View className={styles.podiumBar} />
            </View>
          )}
        </View>
      </View>

      {myStoreRank && (
        <View className={styles.myStoreCard}>
          <View>
            <Text className={styles.myStoreLabel}>我的门店</Text>
            <Text className={styles.myStoreName}> {myStoreRank.storeName}</Text>
          </View>
          <View className={styles.myStoreInfo}>
            <Text className={styles.myStoreRank}>#{myStoreRank.rank}</Text>
          </View>
        </View>
      )}

      <View className={styles.rankingList}>
        <SectionHeader title="完整排行" />
        {rest.map((item) => (
          <RankItem key={item.id} item={item} />
        ))}
      </View>
    </View>
  )
}

export default RankingPage
