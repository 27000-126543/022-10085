import React from 'react'
import { View, Text } from '@tarojs/components'
import Taro from '@tarojs/taro'
import classnames from 'classnames'
import styles from './index.module.scss'
import { useAppStore } from '@/store/useAppStore'
import { campaignGuidelines } from '@/data/campaign'
import { customerQAs } from '@/data/qa'
import CampaignCard from '@/components/CampaignCard'
import QaCard from '@/components/QaCard'
import SectionHeader from '@/components/SectionHeader'

const ScriptsPage: React.FC = () => {
  const { scriptsTab, setScriptsTab } = useAppStore()

  const handleQaTap = (qaId: string) => {
    Taro.navigateTo({ url: `/pages/qaDetail/index?id=${qaId}` })
  }

  const handlePublishQa = () => {
    Taro.navigateTo({ url: '/pages/qaPublish/index' })
  }

  return (
    <View className={styles.container}>
      <View className={styles.tabBar}>
        <View
          className={classnames(styles.tabItem, scriptsTab === 'campaign' && styles.active)}
          onClick={() => setScriptsTab('campaign')}
        >
          <Text className={classnames(styles.tabText, scriptsTab === 'campaign' && styles.active)}>
            活动口径
          </Text>
        </View>
        <View
          className={classnames(styles.tabItem, scriptsTab === 'qa' && styles.active)}
          onClick={() => setScriptsTab('qa')}
        >
          <Text className={classnames(styles.tabText, scriptsTab === 'qa' && styles.active)}>
            顾客问答
          </Text>
        </View>
      </View>

      <View className={styles.content}>
        {scriptsTab === 'campaign' ? (
          <>
            <SectionHeader title="当月活动口径" />
            {campaignGuidelines.map((item) => (
              <CampaignCard key={item.id} item={item} />
            ))}
          </>
        ) : (
          <>
            <SectionHeader title="顾客问答" actionText="我的提问" />
            {customerQAs.map((item) => (
              <QaCard
                key={item.id}
                item={item}
                onTap={() => handleQaTap(item.id)}
              />
            ))}
          </>
        )}
      </View>

      {scriptsTab === 'qa' && (
        <View className={styles.fabBtn}>
          <View className={styles.fabButton} onClick={handlePublishQa}>
            <Text className={styles.fabText}>提问</Text>
          </View>
        </View>
      )}
    </View>
  )
}

export default ScriptsPage
