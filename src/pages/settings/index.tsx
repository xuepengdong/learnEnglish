import { useState } from 'react'
import { View, Text } from '@tarojs/components'
import { Switch } from '@/components/ui/switch'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { 
  User, 
  Bell, 
  Moon,
  ChevronRight,
  Shield,
  Info,
  LogOut
} from 'lucide-react-taro'
import Taro from '@tarojs/taro'

const menuItems = [
  { id: 'profile', icon: User, title: '个人资料', action: 'navigate' },
  { id: 'level', icon: Shield, title: '英语水平', action: 'navigate' },
  { id: 'goal', icon: Bell, title: '学习目标', action: 'navigate' },
  { id: 'notification', icon: Bell, title: '消息通知', action: 'toggle', state: 'on' },
  { id: 'darkMode', icon: Moon, title: '深色模式', action: 'toggle', state: 'off' },
]

const aboutItems = [
  { id: 'help', icon: Info, title: '帮助中心' },
  { id: 'feedback', icon: Info, title: '意见反馈' },
  { id: 'about', icon: Info, title: '关于我们' },
]

export default function Settings() {
  const [settings, setSettings] = useState({
    notification: true,
    darkMode: false,
  })

  const handleMenuClick = (item: typeof menuItems[0]) => {
    if (item.action === 'toggle') {
      setSettings(prev => ({
        ...prev,
        [item.id]: !prev[item.id as keyof typeof prev]
      }))
    } else if (item.action === 'navigate') {
      Taro.navigateTo({ url: `/pages/settings/index` })
    }
  }

  const handleLogout = () => {
    Taro.showModal({
      title: '提示',
      content: '确定要退出登录吗？',
      success: (res) => {
        if (res.confirm) {
          Taro.clearStorage()
          Taro.reLaunch({ url: '/pages/index/index' })
        }
      }
    })
  }

  const englishLevels = ['beginner', 'elementary', 'intermediate', 'advanced']
  const [currentLevel] = useState('beginner')

  return (
    <View className="min-h-screen bg-background pb-20">
      {/* 头部 */}
      <View className="bg-gradient-to-br from-primary to-learning-blue px-4 pt-4 pb-6">
        <Text className="block text-xl font-bold text-white">设置</Text>
      </View>

      <View className="px-4 -mt-4 space-y-4">
        {/* 英语水平选择 */}
        <Card>
          <CardContent className="p-4">
            <Text className="block text-sm text-gray-500 mb-3">当前英语水平</Text>
            <View className="flex flex-wrap gap-2">
              {englishLevels.map((level) => (
                <View 
                  key={level}
                  className={`px-4 py-2 rounded-full text-sm ${
                    currentLevel === level 
                      ? 'bg-primary text-white' 
                      : 'bg-gray-100 text-gray-600'
                  }`}
                >
                  <Text className="block">{level}</Text>
                </View>
              ))}
            </View>
          </CardContent>
        </Card>

        {/* 学习目标设置 */}
        <Card>
          <CardContent className="p-4">
            <Text className="block font-semibold mb-3">每日学习目标</Text>
            <View className="space-y-3">
              {[
                { type: 'balanced', name: '均衡学习', desc: '30分钟/天', selected: true },
                { type: 'intensive', name: '强化学习', desc: '60分钟/天', selected: false },
                { type: 'relaxed', name: '轻松学习', desc: '15分钟/天', selected: false },
              ].map((goal) => (
                <View 
                  key={goal.type}
                  className={`p-3 rounded-lg border-2 ${
                    goal.selected ? 'border-primary bg-primary bg-opacity-5' : 'border-gray-100'
                  }`}
                >
                  <View className="flex items-center justify-between">
                    <View>
                      <Text className="text-sm font-medium">{goal.name}</Text>
                      <Text className="text-xs text-gray-500">{goal.desc}</Text>
                    </View>
                    {goal.selected && (
                      <View className="w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                        <Text className="text-white text-xs">✓</Text>
                      </View>
                    )}
                  </View>
                </View>
              ))}
            </View>
          </CardContent>
        </Card>

        {/* 开关设置 */}
        <Card>
          <CardContent className="p-0 divide-y divide-gray-100">
            <View className="flex items-center justify-between p-4">
              <View className="flex items-center gap-3">
                <Bell size={20} color="#666" />
                <Text className="text-sm">消息通知</Text>
              </View>
              <Switch 
                checked={settings.notification}
                onCheckedChange={() => handleMenuClick(menuItems[3])}
                className="scale-75"
              />
            </View>
            <View className="flex items-center justify-between p-4">
              <View className="flex items-center gap-3">
                <Moon size={20} color="#666" />
                <Text className="text-sm">深色模式</Text>
              </View>
              <Switch 
                checked={settings.darkMode}
                onCheckedChange={() => handleMenuClick(menuItems[4])}
                className="scale-75"
              />
            </View>
          </CardContent>
        </Card>

        {/* 关于 */}
        <Card>
          <CardContent className="p-0 divide-y divide-gray-100">
            {aboutItems.map((item) => (
              <View 
                key={item.id}
                className="flex items-center justify-between p-4"
              >
                <View className="flex items-center gap-3">
                  <item.icon size={20} color="#666" />
                  <Text className="text-sm">{item.title}</Text>
                </View>
                <ChevronRight size={20} color="#999" />
              </View>
            ))}
          </CardContent>
        </Card>

        {/* 退出登录 */}
        <Button 
          variant="outline" 
          className="w-full border-red-200 text-red-500"
          onClick={handleLogout}
        >
          <LogOut size={18} color="#EF4444" />
          <Text className="block ml-2">退出登录</Text>
        </Button>
      </View>
    </View>
  )
}
