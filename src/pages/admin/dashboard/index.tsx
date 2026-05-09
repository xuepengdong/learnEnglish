import { useState } from 'react'
import { View, Text, ScrollView } from '@tarojs/components'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

import { 
  Users, 
  TrendingUp,
  TrendingDown,
  Clock,
  Flame,
  BookOpen,
  ChartBarBig,
  Activity
} from 'lucide-react-taro'
import Taro from '@tarojs/taro'

// Mock统计数据
const mockStats = {
  users: {
    total: 12580,
    today: 856,
    growth: 12.5,
  },
  checkins: {
    total: 45680,
    today: 1256,
    growth: 8.3,
  },
  activeUsers: {
    total: 8920,
    rate: 70.9,
    growth: 5.2,
  },
  learning: {
    wordsLearned: 258400,
    articlesRead: 89200,
    avgTime: 28,
  },
}

// Mock活跃用户列表
const activeUsers = [
  { id: 1, nickname: '学习达人', level: 15, todayMinutes: 65 },
  { id: 2, nickname: '英语小王子', level: 12, todayMinutes: 55 },
  { id: 3, nickname: '坚持不懈', level: 10, todayMinutes: 45 },
]

// Mock最近打卡记录
const recentCheckins = [
  { id: 1, nickname: '用户A', type: 'words', minutes: 15, time: '刚刚' },
  { id: 2, nickname: '用户B', type: 'reading', minutes: 20, time: '2分钟前' },
  { id: 3, nickname: '用户C', type: 'listening', minutes: 10, time: '5分钟前' },
]

export default function AdminDashboard() {
  const [stats] = useState(mockStats)

  const StatCard = ({ 
    title, 
    value, 
    subtitle, 
    growth, 
    icon: Icon,
    color 
  }: {
    title: string
    value: string | number
    subtitle?: string
    growth?: number
    icon: any
    color: string
  }) => (
    <Card>
      <CardContent className="p-4">
        <View className="flex items-center justify-between">
          <View>
            <Text className="block text-sm text-gray-500">{title}</Text>
            <Text className="block text-2xl font-bold mt-1">{value}</Text>
            {subtitle && (
              <Text className="block text-xs text-gray-400 mt-1">{subtitle}</Text>
            )}
            {growth !== undefined && (
              <View className="flex items-center gap-1 mt-2">
                {growth >= 0 ? (
                  <TrendingUp size={14} color="#22C55E" />
                ) : (
                  <TrendingDown size={14} color="#EF4444" />
                )}
                <Text className={`text-xs ${growth >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                  {growth >= 0 ? '+' : ''}{growth}%
                </Text>
              </View>
            )}
          </View>
          <View 
            className="w-12 h-12 rounded-full flex items-center justify-center"
            style={{ backgroundColor: `${color}20` }}
          >
            <Icon size={24} color={color} />
          </View>
        </View>
      </CardContent>
    </Card>
  )

  return (
    <ScrollView className="min-h-screen bg-gray-50 pb-20" scrollY>
      {/* 头部 */}
      <View className="bg-primary px-4 pt-4 pb-6">
        <Text className="block text-xl font-bold text-white">管理后台</Text>
        <Text className="block text-sm text-white text-opacity-80 mt-1">数据概览与用户管理</Text>
      </View>

      <View className="px-4 -mt-4 space-y-4">
        {/* 核心指标 */}
        <View className="grid grid-cols-2 gap-3">
          <StatCard
            title="总用户数"
            value={stats.users.total.toLocaleString()}
            subtitle={`今日 +${stats.users.today}`}
            growth={stats.users.growth}
            icon={Users}
            color="#3B82F6"
          />
          <StatCard
            title="总打卡数"
            value={stats.checkins.total.toLocaleString()}
            subtitle={`今日 +${stats.checkins.today}`}
            growth={stats.checkins.growth}
            icon={Flame}
            color="#F59E0B"
          />
          <StatCard
            title="活跃用户"
            value={stats.activeUsers.total.toLocaleString()}
            subtitle={`活跃率 ${stats.activeUsers.rate}%`}
            growth={stats.activeUsers.growth}
            icon={Activity}
            color="#10B981"
          />
          <StatCard
            title="平均学习时长"
            value={`${stats.learning.avgTime}分钟`}
            subtitle="今日"
            icon={Clock}
            color="#8B5CF6"
          />
        </View>

        {/* 学习统计 */}
        <Card>
          <CardContent className="p-4">
            <Text className="block font-semibold mb-4">学习数据</Text>
            <View className="grid grid-cols-2 gap-4">
              <View className="text-center p-4 bg-blue-50 rounded-xl">
                <BookOpen size={32} color="#3B82F6" className="mx-auto mb-2" />
                <Text className="block text-2xl font-bold text-blue-600">
                  {stats.learning.wordsLearned.toLocaleString()}
                </Text>
                <Text className="block text-sm text-gray-500">单词学习数</Text>
              </View>
              <View className="text-center p-4 bg-green-50 rounded-xl">
                <ChartBarBig size={32} color="#10B981" className="mx-auto mb-2" />
                <Text className="block text-2xl font-bold text-green-600">
                  {stats.learning.articlesRead.toLocaleString()}
                </Text>
                <Text className="block text-sm text-gray-500">文章阅读数</Text>
              </View>
            </View>
          </CardContent>
        </Card>

        {/* 快捷入口 */}
        <View className="grid grid-cols-3 gap-3">
          {[
            { name: '用户管理', icon: Users, color: '#3B82F6', path: '/pages/admin/users/index' },
            { name: '内容管理', icon: BookOpen, color: '#10B981', path: '/pages/admin/content/index' },
            { name: '数据分析', icon: ChartBarBig, color: '#8B5CF6', path: '/pages/admin/analytics/index' },
          ].map((item, index) => (
            <View 
              key={index}
              className="bg-white rounded-xl p-4 text-center shadow-sm"
              onClick={() => Taro.navigateTo({ url: item.path })}
            >
              <View 
                className="w-12 h-12 mx-auto rounded-full flex items-center justify-center mb-2"
                style={{ backgroundColor: `${item.color}20` }}
              >
                <item.icon size={24} color={item.color} />
              </View>
              <Text className="block text-sm font-medium">{item.name}</Text>
            </View>
          ))}
        </View>

        {/* 活跃用户 */}
        <Card>
          <CardContent className="p-4">
            <View className="flex items-center justify-between mb-3">
              <Text className="font-semibold">今日活跃用户</Text>
              <Badge variant="secondary">{activeUsers.length}人</Badge>
            </View>
            <View className="space-y-3">
              {activeUsers.map((user) => (
                <View key={user.id} className="flex items-center justify-between">
                  <View className="flex items-center gap-3">
                    <View className="w-10 h-10 rounded-full bg-primary bg-opacity-10 flex items-center justify-center">
                      <Text className="text-sm font-medium">{user.nickname[0]}</Text>
                    </View>
                    <View>
                      <Text className="text-sm font-medium">{user.nickname}</Text>
                      <Text className="text-xs text-gray-400">Lv.{user.level}</Text>
                    </View>
                  </View>
                  <View className="flex items-center gap-1">
                    <Clock size={14} color="#F59E0B" />
                    <Text className="text-sm text-orange-500">{user.todayMinutes}分钟</Text>
                  </View>
                </View>
              ))}
            </View>
          </CardContent>
        </Card>

        {/* 最近打卡 */}
        <Card>
          <CardContent className="p-4">
            <Text className="font-semibold mb-3">最近打卡</Text>
            <View className="space-y-3">
              {recentCheckins.map((record) => (
                <View key={record.id} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                  <View className="flex items-center gap-3">
                    <View className="w-8 h-8 rounded-full bg-primary bg-opacity-10 flex items-center justify-center">
                      <Flame size={16} color="#FF8C42" />
                    </View>
                    <View>
                      <Text className="text-sm">{record.nickname}</Text>
                      <Text className="text-xs text-gray-400">学习{record.type}</Text>
                    </View>
                  </View>
                  <Text className="text-xs text-gray-400">{record.time}</Text>
                </View>
              ))}
            </View>
          </CardContent>
        </Card>
      </View>
    </ScrollView>
  )
}
