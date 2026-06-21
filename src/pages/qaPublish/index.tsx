import React from 'react'
import { View, Text } from '@tarojs/components'
import styles from './index.module.scss'

const QaPublishPage: React.FC = () => {
  return (
    <View className={styles.container}>
      <Text className={styles.title}>发布问答</Text>
      <Text className={styles.hint}>功能正在开发中...</Text>
    </View>
  )
}

export default QaPublishPage
