import { View, Text } from '@tarojs/components'
import { Button } from '@/components/ui/button'

export default function AdminIndex() {
  return (
    <View className="min-h-screen bg-gray-100 p-4">
      <Text className="block text-2xl font-bold mb-6 text-center">管理后台</Text>
      <View className="space-y-4">
        <Button onClick={() => window.location.href = '/pages/admin/dashboard/index'}>
          <Text className="text-white">数据看板</Text>
        </Button>
        <Button onClick={() => window.location.href = '/pages/admin/users/index'}>
          <Text className="text-white">用户管理</Text>
        </Button>
        <Button onClick={() => window.location.href = '/pages/admin/content/index'}>
          <Text className="text-white">内容管理</Text>
        </Button>
      </View>
    </View>
  )
}
