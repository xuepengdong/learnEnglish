import { useState } from 'react'
import { View, Text, ScrollView } from '@tarojs/components'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Button } from '@/components/ui/button'
import { 
  BookOpen, 
  Headphones, 
  Mic,
  PenTool,
  Play,
  Check,
  Flame,
  Star,
  Trophy
} from 'lucide-react-taro'
import Taro from '@tarojs/taro'

// Mock打卡类型数据
const checkinTypes = [
  { 
    id: 'words', 
    name: '背单词', 
    icon: BookOpen, 
    color: '#3B82F6',
    goal: 10,
    unit: '个',
    description: '每日背诵10个新单词',
    aiTip: '坚持背单词，提升词汇量！'
  },
  { 
    id: 'reading', 
    name: '阅读理解', 
    icon: BookOpen, 
    color: '#10B981',
    goal: 1,
    unit: '篇',
    description: '每日阅读1篇英语文章',
    aiTip: '多阅读可以提升语感和理解能力！'
  },
  { 
    id: 'listening', 
    name: '听力训练', 
    icon: Headphones, 
    color: '#F59E0B',
    goal: 15,
    unit: '分钟',
    description: '每日听力练习15分钟',
    aiTip: '听力是英语学习的重要环节！'
  },
  { 
    id: 'speaking', 
    name: '口语跟读', 
    icon: Mic, 
    color: '#EC4899',
    goal: 5,
    unit: '分钟',
    description: '每日跟读练习5分钟',
    aiTip: '开口说英语，告别哑巴英语！'
  },
  { 
    id: 'writing', 
    name: '写作练习', 
    icon: PenTool, 
    color: '#8B5CF6',
    goal: 1,
    unit: '篇',
    description: '每日写作1篇短文',
    aiTip: '写作是检验英语综合能力的好方法！'
  },
]

// Mock日历数据
const calendarData = Array.from({ length: 30 }, (_, i) => ({
  date: new Date(Date.now() - (29 - i) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
  hasCheckin: i % 3 === 0,
}))

export default function Clock() {
  const [typeProgress, setTypeProgress] = useState<Record<string, number>>({})
  const [todayProgress, setTodayProgress] = useState(0)
  const [totalGoal] = useState(5)

  const handleStartLearning = (typeId: string) => {
    Taro.navigateTo({ url: `/pages/learn/index?type=${typeId}` })
  }

  const handleMarkComplete = (typeId: string, goal: number) => {
    const current = typeProgress[typeId] || 0
    const newProgress = current >= goal ? 0 : goal
    setTypeProgress(prev => ({ ...prev, [typeId]: newProgress }))
    setTodayProgress(prev => prev + 1)
    
    if (newProgress === goal) {
      Taro.showToast({ title: `${typeId}打卡完成！`, icon: 'success' })
    }
  }

  return (
    <ScrollView className="min-h-screen bg-background pb-20" scrollY>
      {/* 头部 */}
      <View className="bg-gradient-to-br from-primary to-learning-blue px-4 pt-4 pb-6">
        <View className="flex items-center justify-between">
          <View>
            <Text className="block text-xl font-bold text-white">每日打卡</Text>
            <Text className="block text-sm text-white text-opacity-80 mt-1">坚持学习，遇见更好的自己</Text>
          </View>
          <View className="flex items-center gap-1 bg-white bg-opacity-20 px-3 py-1 rounded-full">
            <Flame size={16} color="#fff" />
            <Text className="text-white text-sm font-medium">7天</Text>
          </View>
        </View>
        
        {/* 今日进度 */}
        <View className="mt-4 bg-white bg-opacity-20 rounded-xl p-4">
          <View className="flex items-center justify-between mb-2">
            <Text className="text-white text-sm">今日进度</Text>
            <Text className="text-white text-sm">{todayProgress}/{totalGoal}</Text>
          </View>
          <View className="h-2 bg-white bg-opacity-30 rounded-full overflow-hidden">
            <View 
              className="h-full bg-white rounded-full transition-all"
              style={{ width: `${(todayProgress / totalGoal) * 100}%` }}
            />
          </View>
        </View>
      </View>

      <View className="px-4 -mt-4 space-y-4">
        {/* AI鼓励 */}
        <Card className="bg-gradient-to-r from-primary from-opacity-10 to-learning-blue to-opacity-10 border-primary border-opacity-20">
          <CardContent className="p-4">
            <View className="flex items-center gap-3">
              <View className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center">
                <Star size={24} color="#fff" />
              </View>
              <View className="flex-1">
                <Text className="block text-xs text-gray-500">AI鼓励</Text>
                <Text className="block text-sm mt-1">
                  每天进步一点点，积少成多！坚持打卡7天，你已经超过了80%的学习者！
                </Text>
              </View>
            </View>
          </CardContent>
        </Card>

        {/* 打卡类型 */}
        <View>
          <Text className="block font-semibold mb-3">选择学习类型</Text>
          <View className="space-y-3">
            {checkinTypes.map((type) => {
              const isCompleted = (typeProgress[type.id] || 0) >= type.goal
              return (
                <Card key={type.id}>
                  <CardContent className="p-4">
                    <View className="flex items-center gap-3">
                      <View 
                        className="w-12 h-12 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: `${type.color}20` }}
                      >
                        <type.icon size={24} color={type.color} />
                      </View>
                      
                      <View className="flex-1">
                        <View className="flex items-center gap-2">
                          <Text className="font-medium">{type.name}</Text>
                          {isCompleted && (
                            <Badge variant="secondary" className="text-xs bg-green-100 text-green-700">
                              已完成
                            </Badge>
                          )}
                        </View>
                        <Text className="text-xs text-gray-500 mt-1">{type.description}</Text>
                        
                        <View className="flex items-center gap-2 mt-2">
                          <Progress 
                            value={(typeProgress[type.id] || 0) / type.goal * 100} 
                            className="h-2 flex-1" 
                          />
                          <Text className="text-xs text-gray-400">
                            {typeProgress[type.id] || 0}/{type.goal}{type.unit}
                          </Text>
                        </View>
                      </View>

                      <View className="flex flex-col gap-2">
                        <Button
                          size="sm"
                          onClick={() => handleStartLearning(type.id)}
                          className="px-3"
                        >
                          <Play size={14} color="#fff" />
                        </Button>
                        <Button
                          size="sm"
                          variant={isCompleted ? 'secondary' : 'outline'}
                          onClick={() => handleMarkComplete(type.id, type.goal)}
                          className="px-3"
                        >
                          <Check size={14} color="#fff" />
                        </Button>
                      </View>
                    </View>
                  </CardContent>
                </Card>
              )
            })}
          </View>
        </View>

        {/* 打卡日历 */}
        <Card>
          <CardContent className="p-4">
            <View className="flex items-center justify-between mb-3">
              <Text className="font-semibold">打卡日历</Text>
              <Text className="text-xs text-gray-400">近30天</Text>
            </View>
            <View className="grid grid-cols-7 gap-1">
              {calendarData.map((day, index) => (
                <View 
                  key={index}
                  className={`aspect-square rounded flex items-center justify-center text-xs ${
                    day.hasCheckin 
                      ? 'bg-primary text-white' 
                      : 'bg-gray-100 text-gray-400'
                  }`}
                >
                  {day.hasCheckin && <Check size={12} color="#fff" />}
                </View>
              ))}
            </View>
          </CardContent>
        </Card>

        {/* 打卡成就 */}
        <Card className="bg-gradient-to-r from-yellow-50 to-orange-50 border-yellow-200">
          <CardContent className="p-4">
            <View className="flex items-center gap-3">
              <View className="w-12 h-12 rounded-full bg-gradient-to-br from-yellow-400 to-orange-400 flex items-center justify-center">
                <Trophy size={24} color="#fff" />
              </View>
              <View className="flex-1">
                <Text className="block font-semibold">连续打卡奖励</Text>
                <Text className="block text-sm text-gray-500 mt-1">已连续打卡7天，继续加油！</Text>
              </View>
              <Badge variant="secondary" className="bg-yellow-100 text-yellow-700">
                +50积分
              </Badge>
            </View>
          </CardContent>
        </Card>
      </View>
    </ScrollView>
  )
}
