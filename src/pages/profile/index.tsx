import { useState } from 'react'
import { View, Text, ScrollView } from '@tarojs/components'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { 
  Settings, 
  Trophy, 
  Flame,
  Star,
  Calendar,
  ChevronRight,
  Crown,
  Share2,
  Bell
} from 'lucide-react-taro'
import Taro from '@tarojs/taro'

// Mock用户数据
const mockUser = {
  nickname: '英语学习者',
  avatar: '',
  level: 5,
  title: '进阶学徒',
  exp: 850,
  expToNext: 1200,
  totalPoints: 2580,
  streakDays: 7,
  maxStreakDays: 15,
  checkins: 28,
  badges: 5,
  learnedWords: 156,
  readingArticles: 23,
}

const quickStats = [
  { label: '学习天数', value: '28', icon: Calendar },
  { label: '已学单词', value: '156', icon: Star },
  { label: '勋章', value: '5', icon: Trophy },
  { label: '连续天数', value: '7', icon: Flame },
]

const menuItems = [
  { id: 'achievement', icon: Trophy, title: '我的成就', badge: '5个勋章' },
  { id: 'report', icon: Calendar, title: '学习报告', badge: '' },
  { id: 'ranking', icon: Crown, title: '排行榜', badge: '' },
]

export default function Profile() {
  const [user] = useState(mockUser)

  const handleMenuClick = (id: string) => {
    const routes: Record<string, string> = {
      achievement: '/pages/achievement/index',
      report: '/pages/report/index',
      ranking: '/pages/ranking/index',
    }
    if (routes[id]) {
      Taro.navigateTo({ url: routes[id] })
    }
  }

  const handleSettings = () => {
    Taro.navigateTo({ url: '/pages/settings/index' })
  }

  const handleShare = () => {
    Taro.showShareMenu({
      withShareTicket: true,
    })
  }

  const getLevelColor = (level: number) => {
    if (level <= 5) return 'from-amber-400 to-amber-500'
    if (level <= 10) return 'from-gray-300 to-gray-400'
    if (level <= 15) return 'from-yellow-300 to-yellow-400'
    return 'from-purple-400 to-purple-500'
  }

  return (
    <ScrollView className="min-h-screen bg-background pb-20" scrollY>
      {/* 头部 */}
      <View className="bg-gradient-to-br from-primary to-learning-blue px-4 pt-4 pb-8">
        <View className="flex items-center justify-between mb-4">
          <Text className="text-lg font-bold text-white">我的</Text>
          <View className="flex items-center gap-3">
            <Bell size={22} color="#fff" onClick={() => {}} />
            <Settings size={22} color="#fff" onClick={handleSettings} />
          </View>
        </View>

        {/* 用户信息卡片 */}
        <View className="flex items-center gap-4">
          <View className={`w-20 h-20 rounded-full bg-gradient-to-br ${getLevelColor(user.level)} flex items-center justify-center shadow-lg`}>
            <Text className="text-2xl font-bold text-white">{user.nickname[0]}</Text>
          </View>
          <View className="flex-1">
            <View className="flex items-center gap-2">
              <Text className="text-xl font-bold text-white">{user.nickname}</Text>
              <Badge variant="secondary" className="text-xs">
                Lv.{user.level} {user.title}
              </Badge>
            </View>
            <View className="flex items-center gap-4 mt-2">
              <View className="flex items-center gap-1">
                <Flame size={14} color="#FF8C42" />
                <Text className="text-sm text-white text-opacity-80">{user.streakDays}天连续</Text>
              </View>
              <View className="flex items-center gap-1">
                <Star size={14} color="#FFD700" />
                <Text className="text-sm text-white text-opacity-80">{user.totalPoints}积分</Text>
              </View>
            </View>
          </View>
        </View>

        {/* 等级进度 */}
        <View className="mt-4 bg-white bg-opacity-20 rounded-xl p-4">
          <View className="flex justify-between text-sm mb-2">
            <Text className="text-white text-opacity-80">距离下一级</Text>
            <Text className="text-white">{user.exp} / {user.expToNext} EXP</Text>
          </View>
          <View className="h-2 bg-white bg-opacity-30 rounded-full overflow-hidden">
            <View 
              className="h-full bg-white rounded-full"
              style={{ width: `${(user.exp / user.expToNext) * 100}%` }}
            />
          </View>
        </View>
      </View>

      <View className="px-4 -mt-4 space-y-4">
        {/* 快速统计 */}
        <Card>
          <CardContent className="p-4">
            <View className="grid grid-cols-4 gap-2">
              {quickStats.map((stat, index) => (
                <View key={index} className="text-center">
                  <View className="w-12 h-12 mx-auto rounded-full bg-primary bg-opacity-10 flex items-center justify-center mb-2">
                    <stat.icon size={20} color="#FF8C42" />
                  </View>
                  <Text className="block text-lg font-bold">{stat.value}</Text>
                  <Text className="block text-xs text-gray-500">{stat.label}</Text>
                </View>
              ))}
            </View>
          </CardContent>
        </Card>

        {/* 功能菜单 */}
        <Card>
          <CardContent className="p-0 divide-y divide-gray-100">
            {menuItems.map((item) => (
              <View 
                key={item.id}
                className="flex items-center justify-between p-4"
                onClick={() => handleMenuClick(item.id)}
              >
                <View className="flex items-center gap-3">
                  <View className="w-10 h-10 rounded-full bg-primary bg-opacity-10 flex items-center justify-center">
                    <item.icon size={20} color="#FF8C42" />
                  </View>
                  <Text className="text-sm font-medium">{item.title}</Text>
                  {item.badge && (
                    <Badge variant="secondary" className="text-xs">{item.badge}</Badge>
                  )}
                </View>
                <ChevronRight size={20} color="#999" />
              </View>
            ))}
          </CardContent>
        </Card>

        {/* 分享按钮 */}
        <Button 
          variant="outline" 
          className="w-full"
          onClick={handleShare}
        >
          <Share2 size={18} color="#FF8C42" />
          <Text className="block ml-2">分享给好友</Text>
        </Button>

        {/* 邀请码 */}
        <Card className="bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200">
          <CardContent className="p-4">
            <View className="flex items-center gap-3">
              <View className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center">
                <Share2 size={24} color="#fff" />
              </View>
              <View className="flex-1">
                <Text className="block font-semibold">邀请好友学习</Text>
                <Text className="block text-sm text-gray-500 mt-1">邀请好友双方各得50积分</Text>
              </View>
              <Badge variant="secondary" className="bg-purple-100 text-purple-700">
                +50积分
              </Badge>
            </View>
          </CardContent>
        </Card>
      </View>
    </ScrollView>
  )
}
