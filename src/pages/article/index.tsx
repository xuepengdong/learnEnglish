import { View, Text } from '@tarojs/components'
import { useState, useEffect } from 'react'
import Taro from '@tarojs/taro'
import { Network } from '@/network'
import { Button } from '@/components/ui/button'

export default function Article() {
  const [article, setArticle] = useState<any>(null)

  useEffect(() => {
    const { id } = (Taro.getCurrentInstance().router as any)?.params || {}
    if (id) {
      loadArticle(parseInt(id))
    }
  }, [])

  const loadArticle = async (id: number) => {
    try {
      const res = await Network.request({ url: `/api/articles/${id}` })
      if (res.data.code === 200) {
        setArticle(res.data.data)
      }
    } catch (e) {
      console.error('加载文章失败', e)
    }
  }

  return (
    <View className="min-h-screen bg-gray-50 p-4">
      <View className="bg-white rounded-2xl p-6 shadow-sm">
        {article ? (
          <>
            <Text className="block text-xl font-bold text-gray-800 mb-2">{article.titleCn || article.title}</Text>
            <Text className="block text-gray-400 text-sm mb-4">
              {article.wordCount}词 | 约{article.readingTime}秒
            </Text>
            <Text className="block text-gray-700 leading-relaxed whitespace-pre-wrap">
              {article.content}
            </Text>
          </>
        ) : (
          <View className="text-center py-8">
            <Text className="block text-gray-400">加载中...</Text>
          </View>
        )}
      </View>
      <View className="mt-4">
        <Button onClick={() => Taro.navigateBack()}>
          <Text className="text-white">返回</Text>
        </Button>
      </View>
    </View>
  )
}
