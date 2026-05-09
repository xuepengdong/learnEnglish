import { useState } from 'react'
import { View, Text, ScrollView } from '@tarojs/components'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { 
  BookOpen, 
  Headphones, 
  Mic,
  PenTool,
  Search,
  ChevronRight,
  Star,
  
} from 'lucide-react-taro'
import Taro from '@tarojs/taro'

// Mock学习数据
const mockLearning = {
  words: [
    { id: 1, word: 'hello', phonetic: '/həˈləʊ/', meaning: '你好', mastered: false },
    { id: 2, word: 'world', phonetic: '/wɜːld/', meaning: '世界', mastered: false },
    { id: 3, word: 'learn', phonetic: '/lɜːn/', meaning: '学习', mastered: true },
    { id: 4, word: 'study', phonetic: '/ˈstʌdi/', meaning: '学习', mastered: true },
  ],
  articles: [
    { id: 1, title: 'The Importance of Learning English', difficulty: 'beginner', readTime: 5 },
    { id: 2, title: 'My Daily Routine', difficulty: 'beginner', readTime: 4 },
  ],
  audios: [
    { id: 1, title: 'English Listening Practice', duration: 180, level: 'easy' },
  ],
  categories: [
    { id: 'words', name: '背单词', icon: BookOpen, color: '#3B82F6', total: 120, learned: 45 },
    { id: 'reading', name: '阅读', icon: BookOpen, color: '#10B981', total: 50, learned: 20 },
    { id: 'listening', name: '听力', icon: Headphones, color: '#F59E0B', total: 80, learned: 30 },
    { id: 'speaking', name: '口语', icon: Mic, color: '#EC4899', total: 60, learned: 15 },
    { id: 'writing', name: '写作', icon: PenTool, color: '#8B5CF6', total: 40, learned: 10 },
  ]
}

export default function Learn() {
  const [learning] = useState(mockLearning)

  const handleCategoryClick = (category: string) => {
    Taro.navigateTo({ url: `/pages/clock/index?type=${category}` })
  }

  const handleWordClick = (wordId: number) => {
    Taro.navigateTo({ url: `/pages/word-detail/index?id=${wordId}` })
  }

  const handleArticleClick = (articleId: number) => {
    Taro.navigateTo({ url: `/pages/article/index?id=${articleId}` })
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'bg-green-100 text-green-700'
      case 'intermediate': return 'bg-yellow-100 text-yellow-700'
      case 'advanced': return 'bg-red-100 text-red-700'
      default: return 'bg-gray-100 text-gray-700'
    }
  }

  return (
    <ScrollView className="min-h-screen bg-background pb-20" scrollY>
      {/* 头部 */}
      <View className="bg-gradient-to-br from-primary to-learning-blue px-4 pt-4 pb-6">
        <Text className="block text-xl font-bold text-white">学习中心</Text>
        <Text className="block text-sm text-white text-opacity-80 mt-1">持续学习，遇见更好的自己</Text>
        
        {/* 搜索框 */}
        <View className="mt-4 bg-white bg-opacity-20 rounded-xl px-4 py-3 flex items-center gap-2">
          <Search size={18} color="#fff" />
          <Input
            placeholder="搜索单词、文章..."
            className="flex-1 bg-transparent text-white placeholder:text-white text-opacity-60"
          />
        </View>
      </View>

      <View className="px-4 -mt-4 space-y-4">
        {/* 学习类型选择 */}
        <View className="grid grid-cols-5 gap-2">
          {mockLearning.categories.map((cat) => (
            <View 
              key={cat.id}
              className="bg-white rounded-xl p-2 text-center shadow-sm"
              onClick={() => handleCategoryClick(cat.id)}
            >
              <View 
                className="w-10 h-10 mx-auto rounded-full flex items-center justify-center mb-1"
                style={{ backgroundColor: `${cat.color}20` }}
              >
                <cat.icon size={20} color={cat.color} />
              </View>
              <Text className="block text-xs font-medium">{cat.name}</Text>
            </View>
          ))}
        </View>

        {/* 今日任务 */}
        <Card className="bg-gradient-to-r from-primary from-opacity-5 to-learning-blue to-opacity-5 border-primary border-opacity-20">
          <CardContent className="p-4">
            <View className="flex items-center justify-between mb-3">
              <Text className="font-semibold">今日任务</Text>
              <Badge variant="secondary" className="text-xs">进行中</Badge>
            </View>
            <View className="space-y-2">
              <View className="flex items-center justify-between">
                <Text className="text-sm text-gray-600">背单词</Text>
                <Text className="text-sm">5/10</Text>
              </View>
              <View className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <View className="h-full bg-primary rounded-full" style={{ width: '50%' }} />
              </View>
            </View>
          </CardContent>
        </Card>

        {/* 今日单词 */}
        <View>
          <View className="flex items-center justify-between mb-3">
            <Text className="font-semibold">今日单词</Text>
            <View className="flex items-center gap-1 text-primary">
              <Text className="text-sm">查看全部</Text>
              <ChevronRight size={16} color="#FF8C42" />
            </View>
          </View>
          <View className="grid grid-cols-2 gap-3">
            {learning.words.map((word) => (
              <Card 
                key={word.id}
                onClick={() => handleWordClick(word.id)}
                className={word.mastered ? 'border-green-200' : ''}
              >
                <CardContent className="p-3">
                  <View className="flex items-center justify-between mb-2">
                    <Text className="text-lg font-semibold">{word.word}</Text>
                    {word.mastered && <Star size={16} color="#22C55E" />}
                  </View>
                  <Text className="text-xs text-gray-400">{word.phonetic}</Text>
                  <Text className="text-sm text-gray-600 mt-1">{word.meaning}</Text>
                </CardContent>
              </Card>
            ))}
          </View>
        </View>

        {/* 推荐阅读 */}
        <View>
          <View className="flex items-center justify-between mb-3">
            <Text className="font-semibold">推荐阅读</Text>
            <View className="flex items-center gap-1 text-primary">
              <Text className="text-sm">更多</Text>
              <ChevronRight size={16} color="#FF8C42" />
            </View>
          </View>
          <View className="space-y-3">
            {learning.articles.map((article) => (
              <Card key={article.id} onClick={() => handleArticleClick(article.id)}>
                <CardContent className="p-4">
                  <View className="flex items-start gap-3">
                    <View className="w-16 h-16 rounded-lg bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center flex-shrink-0">
                      <BookOpen size={24} color="#3B82F6" />
                    </View>
                    <View className="flex-1">
                      <Text className="text-sm font-medium line-clamp-2">{article.title}</Text>
                      <View className="flex items-center gap-2 mt-2">
                        <Badge variant="outline" className={`text-xs ${getDifficultyColor(article.difficulty)}`}>
                          {article.difficulty}
                        </Badge>
                        <Text className="text-xs text-gray-400">{article.readTime}分钟</Text>
                      </View>
                    </View>
                  </View>
                </CardContent>
              </Card>
            ))}
          </View>
        </View>

        {/* 推荐听力 */}
        <View>
          <View className="flex items-center justify-between mb-3">
            <Text className="font-semibold">推荐听力</Text>
            <View className="flex items-center gap-1 text-primary">
              <Text className="text-sm">更多</Text>
              <ChevronRight size={16} color="#FF8C42" />
            </View>
          </View>
          <View className="space-y-3">
            {learning.audios.map((audio) => (
              <Card key={audio.id}>
                <CardContent className="p-4">
                  <View className="flex items-center gap-3">
                    <View className="w-12 h-12 rounded-full bg-gradient-to-br from-yellow-100 to-orange-100 flex items-center justify-center">
                      <Headphones size={24} color="#F59E0B" />
                    </View>
                    <View className="flex-1">
                      <Text className="text-sm font-medium">{audio.title}</Text>
                      <View className="flex items-center gap-2 mt-1">
                        <Text className="text-xs text-gray-400">{audio.duration / 60}分钟</Text>
                        <Badge variant="outline" className="text-xs bg-green-50 text-green-700">{audio.level}</Badge>
                      </View>
                    </View>
                    <View className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                      <Headphones size={20} color="#fff" />
                    </View>
                  </View>
                </CardContent>
              </Card>
            ))}
          </View>
        </View>
      </View>
    </ScrollView>
  )
}
