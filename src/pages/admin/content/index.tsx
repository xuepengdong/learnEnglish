import { View, Text } from '@tarojs/components'
import { useState, useEffect } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

export default function AdminContent() {
  const [words, setWords] = useState<any[]>([])
  const [articles, setArticles] = useState<any[]>([])

  useEffect(() => {
    loadContent()
  }, [])

  const loadContent = async () => {
    try {
      const [wordsRes, articlesRes] = await Promise.all([
        fetch('/api/admin/content/words'),
        fetch('/api/admin/content/articles')
      ])
      const wordsData = await wordsRes.json()
      const articlesData = await articlesRes.json()
      if (wordsData.code === 200) setWords(wordsData.data || [])
      if (articlesData.code === 200) setArticles(articlesData.data || [])
    } catch (e) {
      console.error('加载内容失败', e)
    }
  }

  return (
    <View className="min-h-screen bg-gray-50 p-4">
      <Text className="block text-xl font-bold mb-4">内容管理</Text>
      <Tabs defaultValue="words">
        <TabsList>
          <TabsTrigger value="words">单词库 ({words.length})</TabsTrigger>
          <TabsTrigger value="articles">文章库 ({articles.length})</TabsTrigger>
        </TabsList>
        <TabsContent value="words">
          <View className="space-y-3 mt-4">
            {words.slice(0, 20).map((word) => (
              <Card key={word.id}>
                <CardContent className="p-4">
                  <View className="flex items-center justify-between">
                    <View>
                      <Text className="block font-bold">{word.word}</Text>
                      <Text className="block text-gray-500 text-sm">{word.definitionCn}</Text>
                    </View>
                    <Badge>{word.difficulty}</Badge>
                  </View>
                </CardContent>
              </Card>
            ))}
          </View>
        </TabsContent>
        <TabsContent value="articles">
          <View className="space-y-3 mt-4">
            {articles.slice(0, 10).map((article) => (
              <Card key={article.id}>
                <CardContent className="p-4">
                  <Text className="block font-bold">{article.titleCn || article.title}</Text>
                  <Text className="block text-gray-500 text-sm">
                    {article.wordCount}词 | {article.difficulty}
                  </Text>
                </CardContent>
              </Card>
            ))}
          </View>
        </TabsContent>
      </Tabs>
    </View>
  )
}
