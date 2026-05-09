import { useState } from 'react'
import { View, Text, ScrollView } from '@tarojs/components'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Trophy, 
  Crown,
  Flame,
  Lock
} from 'lucide-react-taro'

// Mock勋章数据
const mockBadges = {
  earned: [
    { id: 1, name: '初次打卡', description: '完成第一次打卡', rarity: 1, earnedAt: '2024-01-01' },
    { id: 2, name: '7天坚持', description: '连续打卡7天', rarity: 2, earnedAt: '2024-01-07' },
    { id: 3, name: '单词达人', description: '学习100个单词', rarity: 3, earnedAt: '2024-01-15' },
  ],
  locked: [
    { id: 4, name: '30天坚持', description: '连续打卡30天', rarity: 2, requirement: '连续打卡30天' },
    { id: 5, name: '单词大师', description: '学习500个单词', rarity: 3, requirement: '学习500个单词' },
    { id: 6, name: '阅读专家', description: '阅读50篇文章', rarity: 3, requirement: '阅读50篇文章' },
    { id: 7, name: '早起鸟', description: '早上7点前完成打卡', rarity: 1, requirement: '早起打卡' },
    { id: 8, name: '夜猫子', description: '晚上11点后完成打卡', rarity: 1, requirement: '熬夜学习' },
  ]
}

export default function Achievement() {
  const [badges] = useState(mockBadges)
  const [activeTab, setActiveTab] = useState('earned')

  const getRarityColor = (rarity: number) => {
    switch (rarity) {
      case 1: return 'from-gray-400 to-gray-500'
      case 2: return 'from-blue-400 to-blue-500'
      case 3: return 'from-yellow-400 to-orange-500'
      default: return 'from-gray-400 to-gray-500'
    }
  }

  const getRarityText = (rarity: number) => {
    switch (rarity) {
      case 1: return '普通'
      case 2: return '稀有'
      case 3: return '传说'
      default: return '普通'
    }
  }

  return (
    <ScrollView className="min-h-screen bg-background pb-20" scrollY>
      {/* 头部 */}
      <View className="bg-gradient-to-br from-primary to-learning-blue px-4 pt-4 pb-6">
        <Text className="block text-xl font-bold text-white">我的成就</Text>
        <Text className="block text-sm text-white text-opacity-80 mt-1">已获得 {badges.earned.length} 个勋章</Text>
      </View>

      <View className="px-4 -mt-4">
        {/* 等级卡片 */}
        <Card className="mb-4">
          <CardContent className="p-4">
            <View className="flex items-center gap-4">
              <View className={`w-16 h-16 rounded-full bg-gradient-to-br ${getRarityColor(2)} flex items-center justify-center shadow-lg`}>
                <Trophy size={32} color="#fff" />
              </View>
              <View className="flex-1">
                <Text className="block text-lg font-bold">进阶学徒</Text>
                <Text className="block text-sm text-gray-500 mt-1">等级 5</Text>
                <View className="mt-2">
                  <View className="flex justify-between text-xs text-gray-400 mb-1">
                    <Text>升级进度</Text>
                    <Text>850 / 1200 经验</Text>
                  </View>
                  <View className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <View className="h-full bg-primary rounded-full" style={{ width: '70%' }} />
                  </View>
                </View>
              </View>
            </View>
          </CardContent>
        </Card>

        {/* 标签切换 */}
        <Tabs defaultValue="earned" className="w-full mb-4">
          <TabsList className="w-full bg-white rounded-xl p-1 shadow-sm">
            <TabsTrigger 
              value="earned" 
              className="flex-1 data-[state=active]:bg-primary data-[state=active]:text-white"
              onClick={() => setActiveTab('earned')}
            >
              <Text className="block text-sm">已获得</Text>
            </TabsTrigger>
            <TabsTrigger 
              value="locked" 
              className="flex-1 data-[state=active]:bg-primary data-[state=active]:text-white"
              onClick={() => setActiveTab('locked')}
            >
              <Text className="block text-sm">未获得</Text>
            </TabsTrigger>
          </TabsList>
        </Tabs>

        {/* 已获得勋章 */}
        {activeTab === 'earned' && (
          <View className="grid grid-cols-3 gap-3">
            {badges.earned.map((badge) => (
              <View key={badge.id} className="bg-white rounded-xl p-3 text-center shadow-sm">
                <View className={`w-14 h-14 mx-auto rounded-full bg-gradient-to-br ${getRarityColor(badge.rarity)} flex items-center justify-center mb-2 shadow-md`}>
                  <Crown size={24} color="#fff" />
                </View>
                <Text className="block text-sm font-medium">{badge.name}</Text>
                <Text className="block text-xs text-gray-500 mt-1">{badge.description}</Text>
                <Badge variant="outline" className="mt-2 text-xs">{getRarityText(badge.rarity)}</Badge>
              </View>
            ))}
          </View>
        )}

        {/* 未获得勋章 */}
        {activeTab === 'locked' && (
          <View className="grid grid-cols-3 gap-3">
            {badges.locked.map((badge) => (
              <View key={badge.id} className="bg-gray-50 rounded-xl p-3 text-center opacity-60">
                <View className="w-14 h-14 mx-auto rounded-full bg-gray-200 flex items-center justify-center mb-2">
                  <Lock size={24} color="#999" />
                </View>
                <Text className="block text-sm font-medium text-gray-600">{badge.name}</Text>
                <Text className="block text-xs text-gray-400 mt-1">{badge.requirement}</Text>
                <Badge variant="outline" className="mt-2 text-xs">{getRarityText(badge.rarity)}</Badge>
              </View>
            ))}
          </View>
        )}

        {/* 连续打卡奖励 */}
        <Card className="mt-4">
          <CardContent className="p-4">
            <Text className="block font-semibold mb-3">连续打卡奖励</Text>
            <View className="space-y-2">
              {[
                { days: 7, points: 50, completed: true },
                { days: 30, points: 100, completed: true },
                { days: 100, points: 300, completed: false },
              ].map((reward, index) => (
                <View 
                  key={index} 
                  className={`flex items-center justify-between p-3 rounded-lg ${reward.completed ? 'bg-green-50' : 'bg-gray-50'}`}
                >
                  <View className="flex items-center gap-2">
                    <Flame size={20} color={reward.completed ? '#22C55E' : '#999'} />
                    <Text className={`text-sm ${reward.completed ? 'text-green-700' : 'text-gray-500'}`}>
                      连续{reward.days}天
                    </Text>
                  </View>
                  <Text className={`text-sm ${reward.completed ? 'text-green-700' : 'text-gray-500'}`}>
                    +{reward.points}积分
                  </Text>
                </View>
              ))}
            </View>
          </CardContent>
        </Card>
      </View>
    </ScrollView>
  )
}
