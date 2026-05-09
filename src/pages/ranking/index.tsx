import { useState } from 'react'
import { View, Text, ScrollView } from '@tarojs/components'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Medal, 
  Crown,
  Flame,
  Star,
  Users,
  ChevronRight
} from 'lucide-react-taro'
import Taro from '@tarojs/taro'

// Mock排行榜数据
const mockRankings = {
  total: [
    { rank: 1, nickname: '英语达人小王', avatar: '', level: 15, value: 12580, isMe: false },
    { rank: 2, nickname: '学习小能手', avatar: '', level: 14, value: 11200, isMe: false },
    { rank: 3, nickname: '单词王', avatar: '', level: 13, value: 10800, isMe: false },
    { rank: 4, nickname: '我爱学英语', avatar: '', level: 12, value: 9500, isMe: false },
    { rank: 5, nickname: '进步青年', avatar: '', level: 11, value: 8900, isMe: true },
  ],
  streak: [
    { rank: 1, nickname: '坚持到底', avatar: '', level: 10, value: 45, isMe: false },
    { rank: 2, nickname: '学霸小明', avatar: '', level: 9, value: 30, isMe: false },
    { rank: 3, nickname: '学习达人', avatar: '', level: 8, value: 21, isMe: false },
    { rank: 4, nickname: '进步青年', avatar: '', level: 5, value: 12, isMe: true },
  ]
}

export default function Ranking() {
  const [rankings] = useState(mockRankings)
  const [activeTab, setActiveTab] = useState('total')
  const [myRank] = useState({ rank: 5, value: 8900, level: 11 })

  const handleStartPK = () => {
    Taro.showToast({ title: 'PK功能开发中', icon: 'none' })
  }

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1: return <Crown size={24} color="#FFD700" />
      case 2: return <Medal size={24} color="#C0C0C0" />
      case 3: return <Medal size={24} color="#CD7F32" />
      default: return <Star size={16} color="#9CA3AF" />
    }
  }

  return (
    <ScrollView className="min-h-screen bg-background pb-20" scrollY>
      {/* 头部 */}
      <View className="bg-gradient-to-br from-primary to-learning-blue px-4 pt-4 pb-6">
        <Text className="block text-xl font-bold text-white">排行榜</Text>
        <Text className="block text-sm text-white text-opacity-80 mt-1">和伙伴们一起进步</Text>
      </View>

      <View className="px-4 -mt-4">
        {/* 我的排名卡片 */}
        <Card className="mb-4 bg-gradient-to-r from-primary from-opacity-10 to-learning-blue to-opacity-10 border-primary border-opacity-20">
          <CardContent className="p-4">
            <View className="flex items-center justify-between">
              <View className="flex items-center gap-3">
                <View className="w-12 h-12 rounded-full bg-primary flex items-center justify-center">
                  <Text className="block text-lg font-bold text-white">5</Text>
                </View>
                <View>
                  <Text className="block font-semibold">我的排名</Text>
                  <Text className="block text-sm text-gray-500">总积分 {myRank.value}</Text>
                </View>
              </View>
              <Badge variant="secondary">Top 100</Badge>
            </View>
          </CardContent>
        </Card>

        {/* 标签切换 */}
        <Tabs defaultValue="total" className="w-full mb-4">
          <TabsList className="w-full bg-white rounded-xl p-1 shadow-sm">
            <TabsTrigger 
              value="total" 
              className="flex-1 data-[state=active]:bg-primary data-[state=active]:text-white"
              onClick={() => setActiveTab('total')}
            >
              <Text className="block text-sm">积分排行</Text>
            </TabsTrigger>
            <TabsTrigger 
              value="streak" 
              className="flex-1 data-[state=active]:bg-primary data-[state=active]:text-white"
              onClick={() => setActiveTab('streak')}
            >
              <Text className="block text-sm">连续排行</Text>
            </TabsTrigger>
          </TabsList>
        </Tabs>

        {/* 排行榜列表 */}
        <View className="space-y-3">
          {(activeTab === 'total' ? rankings.total : rankings.streak).map((item) => (
            <Card key={item.rank} className={item.isMe ? 'border-primary shadow-md' : ''}>
              <CardContent className="p-4">
                <View className="flex items-center gap-3">
                  <View className="w-8 h-8 flex items-center justify-center">
                    {getRankIcon(item.rank)}
                  </View>
                  
                  <View className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                    <Text className="text-sm">{item.nickname[0]}</Text>
                  </View>
                  
                  <View className="flex-1">
                    <View className="flex items-center gap-2">
                      <Text className="font-medium">{item.nickname}</Text>
                      {item.isMe && <Badge variant="secondary" className="text-xs">我</Badge>}
                    </View>
                    <Text className="text-xs text-gray-500">Lv.{item.level}</Text>
                  </View>

                  <View className="text-right">
                    <View className="flex items-center gap-1">
                      <Flame size={14} color="#FF8C42" />
                      <Text className="font-semibold text-primary">
                        {activeTab === 'total' ? item.value : `${item.value}天`}
                      </Text>
                    </View>
                    <Text className="text-xs text-gray-400">
                      {activeTab === 'total' ? '积分' : '连续'}
                    </Text>
                  </View>
                </View>
              </CardContent>
            </Card>
          ))}
        </View>

        {/* PK入口 */}
        <View className="mt-4 mb-4">
          <Card 
            className="bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200"
            onClick={handleStartPK}
          >
            <CardContent className="p-4">
              <View className="flex items-center justify-between">
                <View className="flex items-center gap-3">
                  <View className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center">
                    <Users size={24} color="#fff" />
                  </View>
                  <View>
                    <Text className="block font-semibold">学习PK</Text>
                    <Text className="block text-xs text-gray-500">和好友一决高下</Text>
                  </View>
                </View>
                <ChevronRight size={20} color="#999" />
              </View>
            </CardContent>
          </Card>
        </View>
      </View>
    </ScrollView>
  )
}
