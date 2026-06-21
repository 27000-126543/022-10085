import { create } from 'zustand'
import type { UserProfile } from '@/types'
import { currentUser } from '@/data/user'

interface AppState {
  user: UserProfile
  todayCheckedIn: boolean
  activeTab: string
  scriptsTab: 'campaign' | 'qa'
  rankingPeriod: 'week' | 'month'
  setTodayCheckedIn: (val: boolean) => void
  setActiveTab: (tab: string) => void
  setScriptsTab: (tab: 'campaign' | 'qa') => void
  setRankingPeriod: (period: 'week' | 'month') => void
}

export const useAppStore = create<AppState>((set) => ({
  user: currentUser,
  todayCheckedIn: false,
  activeTab: 'today',
  scriptsTab: 'campaign',
  rankingPeriod: 'week',
  setTodayCheckedIn: (val) => set({ todayCheckedIn: val }),
  setActiveTab: (tab) => set({ activeTab: tab }),
  setScriptsTab: (tab) => set({ scriptsTab: tab }),
  setRankingPeriod: (period) => set({ rankingPeriod: period })
}))
