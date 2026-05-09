import { View, Text } from '@tarojs/components'
import { useState, useEffect } from 'react'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

export default function AdminUsers() {
  const [users, setUsers] = useState<any[]>([])

  useEffect(() => {
    loadUsers()
  }, [])

  const loadUsers = async () => {
    try {
      const res = await fetch('/api/admin/users')
      const data = await res.json()
      if (data.code === 200) {
        setUsers(data.data || [])
      }
    } catch (e) {
      console.error('加载用户失败', e)
    }
  }

  return (
    <View className="min-h-screen bg-gray-50 p-4">
      <Text className="block text-xl font-bold mb-4">用户管理</Text>
      <View className="bg-white rounded-xl overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>昵称</TableHead>
              <TableHead>等级</TableHead>
              <TableHead>积分</TableHead>
              <TableHead>连续打卡</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.length > 0 ? (
              users.map((user) => (
                <TableRow key={user.id}>
                  <TableCell>{user.id}</TableCell>
                  <TableCell>{user.nickname || '未设置'}</TableCell>
                  <TableCell>Lv.{user.level}</TableCell>
                  <TableCell>{user.totalPoints}</TableCell>
                  <TableCell>{user.streakDays}天</TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={5} className="text-center text-gray-400 py-8">
                  暂无数据
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </View>
    </View>
  )
}
