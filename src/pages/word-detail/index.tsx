import { View, Text } from '@tarojs/components'
import { useState, useEffect } from 'react'
import Taro from '@tarojs/taro'
import { Network } from '@/network'
import { Button } from '@/components/ui/button'

export default function WordDetail() {
  const [word, setWord] = useState<any>(null)

  useEffect(() => {
    const { id } = (Taro.getCurrentInstance().router as any)?.params || {}
    if (id) {
      loadWord(parseInt(id))
    }
  }, [])

  const loadWord = async (id: number) => {
    try {
      const res = await Network.request({ url: `/api/words/${id}` })
      if (res.data.code === 200) {
        setWord(res.data.data)
      }
    } catch (e) {
      console.error('加载单词失败', e)
    }
  }

  return (
    <View className="min-h-screen bg-gray-50 p-4">
      <View className="bg-white rounded-2xl p-6 shadow-sm mb-4">
        {word ? (
          <>
            <Text className="block text-3xl font-bold text-primary mb-2">{word.word}</Text>
            <Text className="block text-gray-500 mb-4">{word.phoneticUk || word.phoneticUs}</Text>
            <View className="mb-4">
              <Text className="block text-gray-700 text-lg mb-2">释义</Text>
              <Text className="block text-gray-600">{word.definitionCn || word.definition}</Text>
            </View>
            {word.examples && word.examples.length > 0 && (
              <View className="mb-4">
                <Text className="block text-gray-700 text-lg mb-2">例句</Text>
                {word.examples.map((ex: any, idx: number) => (
                  <View key={idx} className="mb-2">
                    <Text className="block text-gray-800">{ex.en}</Text>
                    <Text className="block text-gray-500 text-sm">{ex.cn}</Text>
                  </View>
                ))}
              </View>
            )}
          </>
        ) : (
          <View className="text-center py-8">
            <Text className="block text-gray-400">加载中...</Text>
          </View>
        )}
      </View>
      <Button onClick={() => Taro.navigateBack()}>
        <Text className="text-white">返回</Text>
      </Button>
    </View>
  )
}
