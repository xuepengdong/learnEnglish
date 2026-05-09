import { useState } from 'react'
import { View, Text, ScrollView } from '@tarojs/components'
import { Card, CardContent } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { 
  Clock, 
  TrendingUp,
  BookOpen,
  Target,
  Flame
} from 'lucide-react-taro'

// Mock报告数据
const mockReport = {
  weekSummary: {
    totalMinutes: 185,
    totalCheckins: 5,
    totalPoints: 320,
    improvement: '+15%',
    bestDay: '周三',
  },
  dailyData: [
    { day: '周一', minutes: 25, completed: true },
    { day: '周二', minutes: 30, completed: true },
    { day: '周三', minutes: 45, completed: true },
    { day: '周四', minutes: 20, completed: true },
    { day: '周五', minutes: 35, completed: true },
    { day: '周六', minutes: 15, completed: false },
    { day: '周日', minutes: 15, completed: false },
  ],
  typeBreakdown: {
    words: { minutes: 60, percentage: 32 },
    reading: { minutes: 45, percentage: 24 },
    listening: { minutes: 40, percentage: 22 },
    speaking: { minutes: 25, percentage: 14 },
    writing: { minutes: 15, percentage: 8 },
  },
  suggestions: [
    { icon: 'book', text: '建议增加阅读时间，提升理解能力' },
    { icon: 'mic', text: '口语练习较少，建议每天跟读5分钟' },
  ]
}

export default function Report() {
  const [report] = useState(mockReport)
  const [weekOffset, setWeekOffset] = useState(0)

  const maxMinutes = Math.max(...report.dailyData.map(d => d.minutes))

  return (
    <ScrollView className="min-h-screen bg-background pb-20" scrollY>
      {/* 头部 */}
      <View className="bg-gradient-to-br from-primary to-learning-blue px-4 pt-4 pb-6">
        <View className="flex items-center justify-between">
          <View>
            <Text className="block text-xl font-bold text-white">学习报告</Text>
            <Text className="block text-sm text-white text-opacity-80 mt-1">第{weekOffset + 1}周</Text>
          </View>
          <View className="flex gap-2">
            <View 
              className="w-8 h-8 rounded-full bg-white bg-opacity-20 flex items-center justify-center"
              onClick={() => setWeekOffset(w => w + 1)}
            >
              <Text className="text-white text-lg">&lt;</Text>
            </View>
            <View 
              className="w-8 h-8 rounded-full bg-white bg-opacity-20 flex items-center justify-center"
              onClick={() => setWeekOffset(w => Math.max(0, w - 1))}
            >
              <Text className="text-white text-lg">&gt;</Text>
            </View>
          </View>
        </View>
      </View>

      <View className="px-4 -mt-4 space-y-4">
        {/* 周概览 */}
        <Card>
          <CardContent className="p-4">
            <Text className="block font-semibold mb-3">本周概览</Text>
            <View className="grid grid-cols-2 gap-3">
              <View className="bg-blue-50 rounded-lg p-3">
                <View className="flex items-center gap-2">
                  <Clock size={18} color="#3B82F6" />
                  <Text className="text-sm text-gray-600">学习时长</Text>
                </View>
                <Text className="block text-2xl font-bold text-blue-600 mt-1">{report.weekSummary.totalMinutes}</Text>
                <Text className="text-xs text-gray-400">分钟</Text>
              </View>
              
              <View className="bg-green-50 rounded-lg p-3">
                <View className="flex items-center gap-2">
                  <Flame size={18} color="#22C55E" />
                  <Text className="text-sm text-gray-600">打卡天数</Text>
                </View>
                <Text className="block text-2xl font-bold text-green-600 mt-1">{report.weekSummary.totalCheckins}</Text>
                <Text className="text-xs text-gray-400">/ 7天</Text>
              </View>
              
              <View className="bg-orange-50 rounded-lg p-3">
                <View className="flex items-center gap-2">
                  <TrendingUp size={18} color="#F97316" />
                  <Text className="text-sm text-gray-600">获得积分</Text>
                </View>
                <Text className="block text-2xl font-bold text-orange-600 mt-1">{report.weekSummary.totalPoints}</Text>
                <Text className="text-xs text-gray-400">{report.weekSummary.improvement}</Text>
              </View>
              
              <View className="bg-purple-50 rounded-lg p-3">
                <View className="flex items-center gap-2">
                  <Target size={18} color="#A855F7" />
                  <Text className="text-sm text-gray-600">最佳表现</Text>
                </View>
                <Text className="block text-2xl font-bold text-purple-600 mt-1">{report.weekSummary.bestDay}</Text>
                <Text className="text-xs text-gray-400">45分钟</Text>
              </View>
            </View>
          </CardContent>
        </Card>

        {/* 每日学习柱状图 */}
        <Card>
          <CardContent className="p-4">
            <Text className="block font-semibold mb-4">每日学习时长</Text>
            <View className="flex items-end justify-between h-40">
              {report.dailyData.map((day, index) => (
                <View key={index} className="flex flex-col items-center flex-1">
                  <View 
                    className={`w-8 rounded-t-lg ${day.completed ? 'bg-primary' : 'bg-gray-200'}`}
                    style={{ height: `${Math.max(8, (day.minutes / maxMinutes) * 120)}rpx` }}
                  />
                  <Text className="text-xs text-gray-500 mt-2">{day.day}</Text>
                  <Text className="text-xs text-gray-400">{day.minutes}m</Text>
                </View>
              ))}
            </View>
          </CardContent>
        </Card>

        {/* 学习类型分布 */}
        <Card>
          <CardContent className="p-4">
            <Text className="block font-semibold mb-4">学习类型分布</Text>
            <View className="space-y-3">
              {Object.entries(report.typeBreakdown).map(([type, data]) => (
                <View key={type}>
                  <View className="flex justify-between mb-1">
                    <Text className="text-sm capitalize">{type}</Text>
                    <Text className="text-sm text-gray-500">{data.minutes}分钟 ({data.percentage}%)</Text>
                  </View>
                  <Progress value={data.percentage} className="h-2" />
                </View>
              ))}
            </View>
          </CardContent>
        </Card>

        {/* 建议 */}
        <Card className="bg-gradient-to-r from-blue-50 to-purple-50">
          <CardContent className="p-4">
            <Text className="block font-semibold mb-3">学习建议</Text>
            <View className="space-y-2">
              {report.suggestions.map((item, index) => (
                <View key={index} className="flex items-start gap-2">
                  <BookOpen size={16} color="#3B82F6" className="mt-1" />
                  <Text className="text-sm text-gray-600 flex-1">{item.text}</Text>
                </View>
              ))}
            </View>
          </CardContent>
        </Card>
      </View>
    </ScrollView>
  )
}
