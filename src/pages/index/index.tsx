import { useState, useEffect } from 'react'
import { View, Text, ScrollView } from '@tarojs/components'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { 
  Flame, 
  Trophy, 
  BookOpen, 
  Headphones, 
  Mic, 
  Pen, 
  MessageCircle,
  FileText,
  Calendar,
  ChevronRight,
  Star
} from 'lucide-react-taro'
import { Network } from '@/network'
import Taro from '@tarojs/taro'

// 学习类型定义
const LEARNING_TYPES = [
  { id: 'word', name: '背单词', icon: BookOpen, color: '#9B59B6', bgColor: 'bg-purple-100' },
  { id: 'reading', name: '阅读', icon: FileText, color: '#1ABC9C', bgColor: 'bg-teal-100' },
  { id: 'listening', name: '听力', icon: Headphones, color: '#3498DB', bgColor: 'bg-blue-100' },
  { id: 'shadowing', name: '跟读', icon: Mic, color: '#E67E22', bgColor: 'bg-orange-100' },
  { id: 'speaking', name: '口语', icon: MessageCircle, color: '#E91E63', bgColor: 'bg-pink-100' },
  { id: 'writing', name: '写作', icon: Pen, color: '#5C6BC0', bgColor: 'bg-indigo-100' }
]

// Mock数据（后续对接后端）
const mockUserData = {
  nickname: '英语学习者',
  avatar: '',
  level: 5,
  levelTitle: '进阶学徒',
  expPoints: 850,
  expToNext: 1200,
  totalPoints: 2340,
  streakDays: 12,
  todayMinutes: 25,
  todayGoalMinutes: 30,
  todayTasks: [
    { type: 'word', name: '背单词', completed: true, progress: 20, target: 20 },
    { type: 'reading', name: '阅读', completed: true, progress: 1, target: 1 },
    { type: 'listening', name: '听力', completed: false, progress: 10, target: 15 }
  ]
}

export default function Index() {
  const [userData] = useState(mockUserData)
  const [encourageMsg, setEncourageMsg] = useState('加油！每天进步一点点')

  useEffect(() => {
    // 模拟获取AI鼓励语
    fetchEncourageMsg()
  }, [])

  const fetchEncourageMsg = async () => {
    try {
      const res = await Network.request({
        url: '/api/ai/encourage'
      })
      console.log('AI鼓励语响应:', res.data)
      if (res.data?.data?.message) {
        setEncourageMsg(res.data.data.message)
      }
    } catch (err) {
      console.log('使用默认鼓励语')
    }
  }

  const handleCheckin = () => {
    Taro.switchTab({ url: '/pages/clock/index' })
  }

  const handleStartLearn = (type: string) => {
    Taro.navigateTo({ url: `/pages/learn/index?type=${type}` })
  }

  const handleGoToRanking = () => {
    Taro.switchTab({ url: '/pages/ranking/index' })
  }

  const handleGoToReport = () => {
    Taro.navigateTo({ url: '/pages/report/index' })
  }

  const progressPercent = Math.round((userData.todayMinutes / userData.todayGoalMinutes) * 100)

  return (
    <ScrollView className="min-h-screen bg-background pb-20" scrollY>
      {/* 顶部欢迎区域 */}
      <View className="bg-gradient-to-br from-primary to-learning-blue px-4 pt-4 pb-8 rounded-b-3xl">
        <View className="flex items-center justify-between mb-4">
          <View className="flex items-center gap-3">
            <View className="w-12 h-12 rounded-full bg-white flex items-center justify-center">
              <Text className="text-2xl">👤</Text>
            </View>
            <View>
              <Text className="block text-white text-lg font-semibold">{userData.nickname}</Text>
              <View className="flex items-center gap-2 mt-1">
                <Badge variant="secondary" className="bg-white bg-opacity-20 text-white text-xs">
                  Lv.{userData.level} {userData.levelTitle}
                </Badge>
              </View>
            </View>
          </View>
          <View className="flex items-center gap-3">
            <View className="flex items-center gap-1 bg-white bg-opacity-20 px-3 py-1 rounded-full">
              <Flame size={16} color="#FFD700" />
              <Text className="block text-white text-sm font-medium">{userData.streakDays}天</Text>
            </View>
          </View>
        </View>

        {/* AI鼓励语 */}
        <View className="bg-white bg-opacity-10 backdrop-blur rounded-xl p-3">
          <Text className="block text-white text-opacity-90 text-sm">{encourageMsg}</Text>
        </View>
      </View>

      {/* 今日打卡卡片 */}
      <View className="px-4 -mt-4">
        <Card className="shadow-lg border-0">
          <CardContent className="p-4">
            <View className="flex items-center justify-between mb-3">
              <View className="flex items-center gap-2">
                <Calendar size={18} color="#FF8C42" />
                <Text className="block text-lg font-semibold">今日打卡</Text>
              </View>
              <View className="flex items-center gap-1">
                <Text className="block text-gray-500 text-sm">已学习</Text>
                <Text className="block text-primary font-bold">{userData.todayMinutes}</Text>
                <Text className="block text-gray-500 text-sm">/{userData.todayGoalMinutes}分钟</Text>
              </View>
            </View>
            
            <Progress value={progressPercent} className="h-2 mb-3" />
            
            <View className="flex items-center justify-between">
              <View className="flex items-center gap-2">
                <Trophy size={20} color="#FFD700" />
                <Text className="block text-sm text-gray-600">
                  今日获得 <Text className="text-crown-gold font-bold">{userData.todayTasks.reduce((sum, t) => t.completed ? sum + 10 : sum, 0)}</Text> 积分
                </Text>
              </View>
              <Button 
                size="sm" 
                onClick={handleCheckin}
                className={progressPercent >= 100 ? 'bg-success-green' : ''}
              >
                {progressPercent >= 100 ? '已完成' : '去打卡'}
              </Button>
            </View>
          </CardContent>
        </Card>
      </View>

      {/* 学习任务卡片 */}
      <View className="px-4 mt-4">
        <View className="flex items-center justify-between mb-3">
          <Text className="block text-lg font-semibold">今日任务</Text>
          <Text className="block text-primary text-sm" onClick={handleGoToReport}>
            查看报告
          </Text>
        </View>
        
        <View className="grid grid-cols-3 gap-3">
          {userData.todayTasks.map((task) => {
            const typeInfo = LEARNING_TYPES.find(t => t.id === task.type)
            const Icon = typeInfo?.icon || BookOpen
            return (
              <Card 
                key={task.type} 
                className={`cursor-pointer transition-transform active:scale-95 ${task.completed ? 'border-success-green' : ''}`}
                onClick={() => handleStartLearn(task.type)}
              >
                <CardContent className="p-3 text-center">
                  <View className={`w-10 h-10 rounded-full ${typeInfo?.bgColor || 'bg-gray-100'} flex items-center justify-center mx-auto mb-2`}>
                    <Icon size={20} color={typeInfo?.color || '#666'} />
                  </View>
                  <Text className="block text-sm font-medium mb-1">{task.name}</Text>
                  <Badge variant={task.completed ? 'default' : 'secondary'} className="text-xs">
                    {task.completed ? '已完成' : `${task.progress}/${task.target}`}
                  </Badge>
                </CardContent>
              </Card>
            )
          })}
        </View>
      </View>

      {/* 学习类型入口 */}
      <View className="px-4 mt-6">
        <View className="flex items-center justify-between mb-3">
          <Text className="block text-lg font-semibold">开始学习</Text>
        </View>
        
        <View className="grid grid-cols-2 gap-3">
          {LEARNING_TYPES.map((type) => {
            return (
              <Card 
                key={type.id}
                className="cursor-pointer transition-transform active:scale-95 overflow-hidden"
                onClick={() => handleStartLearn(type.id)}
              >
                <CardContent className="p-4">
                  <View className="flex items-center gap-3">
                    <View className={`w-12 h-12 rounded-xl ${type.bgColor} flex items-center justify-center`}>
                      <type.icon size={24} color={type.color} />
                    </View>
                    <View className="flex-1">
                      <Text className="block font-semibold">{type.name}</Text>
                      <Text className="block text-xs text-gray-500 mt-1">点击开始学习</Text>
                    </View>
                    <ChevronRight size={16} color="#999" />
                  </View>
                </CardContent>
              </Card>
            )
          })}
        </View>
      </View>

      {/* 排行榜入口 */}
      <View className="px-4 mt-6 mb-4">
        <Card 
          className="cursor-pointer transition-transform active:scale-98 bg-gradient-to-r from-yellow-50 to-orange-50 border-yellow-200"
          onClick={handleGoToRanking}
        >
          <CardContent className="p-4">
            <View className="flex items-center justify-between">
              <View className="flex items-center gap-3">
                <View className="w-12 h-12 rounded-full bg-gradient-to-br from-yellow-400 to-orange-400 flex items-center justify-center">
                  <Trophy size={24} color="#fff" />
                </View>
                <View>
                  <Text className="block font-semibold text-base">学习排行榜</Text>
                  <Text className="block text-sm text-gray-500 mt-1">查看你的排名</Text>
                </View>
              </View>
              <View className="flex items-center gap-1 bg-white px-3 py-1 rounded-full shadow-sm">
                <Star size={14} color="#FFD700" />
                <Text className="block text-sm font-medium">Top 100</Text>
              </View>
            </View>
          </CardContent>
        </Card>
      </View>

      {/* 快速统计 */}
      <View className="px-4 mt-2 mb-4">
        <Card>
          <CardContent className="p-4">
            <Text className="block font-semibold mb-3">学习数据</Text>
            <View className="grid grid-cols-4 gap-2 text-center">
              <View>
                <Text className="block text-2xl font-bold text-primary">{userData.streakDays}</Text>
                <Text className="block text-xs text-gray-500">连续天数</Text>
              </View>
              <View>
                <Text className="block text-2xl font-bold text-learning-blue">{userData.totalPoints}</Text>
                <Text className="block text-xs text-gray-500">总积分</Text>
              </View>
              <View>
                <Text className="block text-2xl font-bold text-word-purple">Lv.{userData.level}</Text>
                <Text className="block text-xs text-gray-500">当前等级</Text>
              </View>
              <View>
                <Text className="block text-2xl font-bold text-success-green">{userData.expPoints}</Text>
                <Text className="block text-xs text-gray-500">经验值</Text>
              </View>
            </View>
          </CardContent>
        </Card>
      </View>
    </ScrollView>
  )
}
