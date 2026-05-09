import { Injectable } from '@nestjs/common';

@Injectable()
export class AiService {
  // 模拟AI鼓励语生成
  generateEncouragement(userName: string, streakDays: number, todayMinutes: number) {
    const encouragements = [
      `🌟 ${userName}，你今天已经学习 ${todayMinutes} 分钟了！继续保持，好习惯成就大未来！`,
      `📚 ${userName}，连续打卡 ${streakDays} 天！你已经成为学习达人了，继续加油！`,
      `🎯 专注的你最美！${userName}，今天的你比昨天更优秀！`,
      `💪 坚持就是胜利！${userName}，你已经走在成功的路上了！`,
      `⭐ ${userName}，每一天的学习都在为你的梦想添砖加瓦！`,
      `🏆 你是最棒的！${userName}，继续保持这份热情！`,
      `🌈 学习让你更精彩！${userName}，为你今天的努力点赞！`,
      `🚀 ${userName}，小小的进步，大大的收获！继续前进！`,
    ];

    return encouragements[Math.floor(Math.random() * encouragements.length)];
  }

  // 模拟AI例句生成
  generateExampleSentence(word: string, level: string = 'beginner') {
    const templates = {
      beginner: [
        `I want to learn the word "${word}" today.`,
        `The word "${word}" is very useful in daily life.`,
        `Can you help me remember "${word}"?`,
        `I will practice using "${word}" in my sentences.`,
      ],
      intermediate: [
        `Understanding "${word}" is essential for English proficiency.`,
        `The concept of "${word}" appears frequently in academic texts.`,
        `Mastering "${word}" will significantly improve your communication skills.`,
      ],
      advanced: [
        `The nuanced usage of "${word}" distinguishes native speakers from learners.`,
        `To fully appreciate "${word}", one must understand its etymological roots.`,
      ],
    };

    const levelTemplates = templates[level as keyof typeof templates] || templates.beginner;
    return levelTemplates[Math.floor(Math.random() * levelTemplates.length)];
  }

  // 模拟口语纠正
  async evaluatePronunciation(audioText: string, expectedText: string) {
    // 简单模拟评分
    const similarity = this.calculateSimilarity(audioText, expectedText);
    const score = Math.round(similarity * 100);

    const feedback = score >= 90
      ? 'Excellent! Your pronunciation is almost perfect! 🎉'
      : score >= 70
      ? 'Good job! Keep practicing to improve your pronunciation. 👍'
      : score >= 50
      ? 'Not bad! Try to focus on the difficult sounds. 💪'
      : 'Keep trying! Practice makes perfect! 📚';

    return {
      score,
      feedback,
      expectedText,
      suggestions: this.getSuggestions(score, audioText, expectedText),
    };
  }

  private calculateSimilarity(str1: string, str2: string): number {
    const s1 = str1.toLowerCase();
    const s2 = str2.toLowerCase();
    
    if (s1 === s2) return 1;
    if (s1.length === 0 || s2.length === 0) return 0;

    const words1 = s1.split(/\s+/);
    const words2 = s2.split(/\s+/);
    
    let matchCount = 0;
    for (const w1 of words1) {
      if (words2.includes(w1)) {
        matchCount++;
      }
    }

    return matchCount / Math.max(words1.length, words2.length);
  }

  private getSuggestions(score: number, audio: string, expected: string): string[] {
    const suggestions: string[] = [];

    if (score < 90) {
      suggestions.push('Try to speak more slowly and clearly.');
    }

    if (audio.length < expected.length * 0.8) {
      suggestions.push('You might have missed some words. Listen again carefully.');
    }

    const audioWords = audio.toLowerCase().split(/\s+/);
    const expectedWords = expected.toLowerCase().split(/\s+/);
    
    for (const word of expectedWords) {
      if (!audioWords.includes(word)) {
        suggestions.push(`Pay attention to the word "${word}".`);
        break;
      }
    }

    return suggestions.length > 0 ? suggestions : ['Great job! Keep practicing!'];
  }

  // AI学习推荐
  generateRecommendations(userLevel: number, streakDays: number, weakAreas: string[]) {
    const recommendations: any[] = [];

    // 根据等级推荐
    if (userLevel < 5) {
      recommendations.push({
        type: 'word',
        title: '每日背单词',
        description: '从基础词汇开始，循序渐进',
        priority: 'high',
      });
      recommendations.push({
        type: 'reading',
        title: '简单阅读',
        description: '每天阅读一篇简单文章',
        priority: 'medium',
      });
    } else if (userLevel < 10) {
      recommendations.push({
        type: 'listening',
        title: '听力练习',
        description: '提升听力理解能力',
        priority: 'high',
      });
      recommendations.push({
        type: 'speaking',
        title: '跟读练习',
        description: '提高口语流利度',
        priority: 'medium',
      });
    } else {
      recommendations.push({
        type: 'writing',
        title: '写作训练',
        description: '挑战更高级的表达',
        priority: 'high',
      });
      recommendations.push({
        type: 'speaking',
        title: '口语实战',
        description: '自由表达你的想法',
        priority: 'medium',
      });
    }

    // 根据弱项推荐
    if (weakAreas.includes('vocabulary')) {
      recommendations.push({
        type: 'word',
        title: '词汇强化',
        description: '加强词汇记忆训练',
        priority: 'high',
      });
    }

    // 根据连续打卡天数奖励
    if (streakDays >= 7) {
      recommendations.push({
        type: 'challenge',
        title: '7天挑战',
        description: '完成7天连续打卡任务',
        priority: 'special',
      });
    }

    return recommendations;
  }

  // 学习总结
  generateWeeklySummary(stats: {
    totalMinutes: number;
    totalPoints: number;
    streakDays: number;
    typesBreakdown: Record<string, number>;
  }) {
    const achievements: string[] = [];
    const suggestions: string[] = [];

    // 成就
    if (stats.totalMinutes >= 120) {
      achievements.push('本周学习时间超过2小时！');
    }
    if (stats.totalPoints >= 500) {
      achievements.push('本周获得积分超过500！');
    }
    if (stats.streakDays >= 7) {
      achievements.push('连续打卡超过一周！太棒了！');
    }

    // 建议
    const types = Object.entries(stats.typesBreakdown);
    if (types.length < 3) {
      suggestions.push('尝试多样化的学习方式：单词、阅读、听力、跟读等。');
    }
    if (stats.totalMinutes < 60) {
      suggestions.push('建议每天至少学习15分钟，养成好习惯。');
    }

    return {
      summary: `本周你学习了 ${stats.totalMinutes} 分钟，获得了 ${stats.totalPoints} 积分！${achievements.join(' ')}`,
      achievements,
      suggestions,
      nextWeekGoal: stats.totalMinutes + 30,
    };
  }
}
