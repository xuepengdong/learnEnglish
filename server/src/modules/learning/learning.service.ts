import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like } from 'typeorm';
import { Word } from '../../entities/word.entity';
import { Article } from '../../entities/article.entity';
import { AudioMaterial } from '../../entities/audio-material.entity';
import { Record } from '../../entities/record.entity';
import { CheckinService } from '../checkin/checkin.service';

@Injectable()
export class LearningService {
  constructor(
    @InjectRepository(Word)
    private wordRepository: Repository<Word>,
    @InjectRepository(Article)
    private articleRepository: Repository<Article>,
    @InjectRepository(AudioMaterial)
    private audioRepository: Repository<AudioMaterial>,
    @InjectRepository(Record)
    private recordRepository: Repository<Record>,
    private checkinService: CheckinService,
  ) {}

  // 单词相关
  async getWords(params: { level?: string; difficulty?: number; page?: number; limit?: number }) {
    const { level, difficulty, page = 1, limit = 20 } = params;
    
    const query = this.wordRepository.createQueryBuilder('word');
    
    if (level) {
      query.andWhere('word.wordLevel = :level', { level });
    }
    if (difficulty) {
      query.andWhere('word.difficulty = :difficulty', { difficulty });
    }

    const [words, total] = await query
      .skip((page - 1) * limit)
      .take(limit)
      .orderBy('word.id', 'ASC')
      .getManyAndCount();

    return {
      list: words.map(w => ({
        id: w.id,
        word: w.word,
        phoneticUk: w.phoneticUk,
        phoneticUs: w.phoneticUs,
        phoneticAudioUk: w.phoneticAudioUk,
        phoneticAudioUs: w.phoneticAudioUs,
        definition: w.definition,
        definitionCn: w.definitionCn,
        examples: w.examples,
        difficulty: w.difficulty,
        wordLevel: w.wordLevel,
      })),
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async getWordById(id: number) {
    const word = await this.wordRepository.findOne({ where: { id } });
    if (!word) {
      throw new Error('Word not found');
    }
    return {
      id: word.id,
      word: word.word,
      phoneticUk: word.phoneticUk,
      phoneticUs: word.phoneticUs,
      phoneticAudioUk: word.phoneticAudioUk,
      phoneticAudioUs: word.phoneticAudioUs,
      definition: word.definition,
      definitionCn: word.definitionCn,
      examples: word.examples,
      difficulty: word.difficulty,
      wordLevel: word.wordLevel,
      tags: word.tags,
    };
  }

  async searchWords(keyword: string, page: number = 1, limit: number = 20) {
    const [words, total] = await this.wordRepository.findAndCount({
      where: [
        { word: Like(`%${keyword}%`) },
        { definition: Like(`%${keyword}%`) },
        { definitionCn: Like(`%${keyword}%`) },
      ],
      skip: (page - 1) * limit,
      take: limit,
    });

    return {
      list: words,
      total,
      page,
      limit,
    };
  }

  async learnWords(userId: number, wordIds: number[], duration: number) {
    // 记录学习
    await this.checkinService.doCheckin(userId, 'word', duration, {
      contentId: wordIds[0],
      correctCount: wordIds.length,
    });

    return {
      wordsLearned: wordIds.length,
      duration,
      points: Math.floor(wordIds.length * 0.5),
      exp: Math.floor(duration / 5),
    };
  }

  // 阅读相关
  async getArticles(params: { difficulty?: string; category?: string; page?: number; limit?: number }) {
    const { difficulty, category, page = 1, limit = 10 } = params;
    
    const query = this.articleRepository.createQueryBuilder('article')
      .where('article.isActive = :isActive', { isActive: true });

    if (difficulty) {
      query.andWhere('article.difficulty = :difficulty', { difficulty });
    }
    if (category) {
      query.andWhere('article.category = :category', { category });
    }

    const [articles, total] = await query
      .skip((page - 1) * limit)
      .take(limit)
      .orderBy('article.isFeatured', 'DESC')
      .addOrderBy('article.createdAt', 'DESC')
      .getManyAndCount();

    return {
      list: articles.map(a => ({
        id: a.id,
        title: a.title,
        titleCn: a.titleCn,
        summary: a.summary,
        wordCount: a.wordCount,
        readingTime: a.readingTime,
        difficulty: a.difficulty,
        category: a.category,
        coverImage: a.coverImage,
        isFeatured: a.isFeatured,
      })),
      total,
      page,
      limit,
    };
  }

  async getArticleById(id: number) {
    const article = await this.articleRepository.findOne({ where: { id } });
    if (!article) {
      throw new Error('Article not found');
    }
    return {
      id: article.id,
      title: article.title,
      titleCn: article.titleCn,
      content: article.content,
      summary: article.summary,
      wordCount: article.wordCount,
      readingTime: article.readingTime,
      difficulty: article.difficulty,
      category: article.category,
      coverImage: article.coverImage,
      audioUrl: article.audioUrl,
    };
  }

  async readArticle(userId: number, articleId: number, duration: number) {
    const article = await this.articleRepository.findOne({ where: { id: articleId } });
    if (!article) {
      throw new Error('Article not found');
    }

    await this.checkinService.doCheckin(userId, 'reading', duration, {
      contentId: articleId,
    });

    return {
      articleId,
      title: article.title,
      duration,
      wordsRead: article.wordCount || 0,
      points: 10,
      exp: Math.floor(duration / 5),
    };
  }

  // 听力相关
  async getAudioMaterials(params: { difficulty?: string; category?: string; page?: number; limit?: number }) {
    const { difficulty, category, page = 1, limit = 10 } = params;
    
    const query = this.audioRepository.createQueryBuilder('audio')
      .where('audio.isActive = :isActive', { isActive: true });

    if (difficulty) {
      query.andWhere('audio.difficulty = :difficulty', { difficulty });
    }
    if (category) {
      query.andWhere('audio.category = :category', { category });
    }

    const [materials, total] = await query
      .skip((page - 1) * limit)
      .take(limit)
      .orderBy('audio.isFeatured', 'DESC')
      .addOrderBy('audio.createdAt', 'DESC')
      .getManyAndCount();

    return {
      list: materials.map(a => ({
        id: a.id,
        title: a.title,
        titleCn: a.titleCn,
        audioUrl: a.audioUrl,
        duration: a.duration,
        difficulty: a.difficulty,
        category: a.category,
        transcript: a.transcript?.substring(0, 100) + '...',
      })),
      total,
      page,
      limit,
    };
  }

  async getAudioById(id: number) {
    const audio = await this.audioRepository.findOne({ where: { id } });
    if (!audio) {
      throw new Error('Audio not found');
    }
    return {
      id: audio.id,
      title: audio.title,
      titleCn: audio.titleCn,
      content: audio.content,
      audioUrl: audio.audioUrl,
      duration: audio.duration,
      transcript: audio.transcript,
      difficulty: audio.difficulty,
      category: audio.category,
    };
  }

  async listenAudio(userId: number, audioId: number, duration: number) {
    const audio = await this.audioRepository.findOne({ where: { id: audioId } });
    if (!audio) {
      throw new Error('Audio not found');
    }

    await this.checkinService.doCheckin(userId, 'listening', duration, {
      contentId: audioId,
    });

    return {
      audioId,
      title: audio.title,
      duration,
      points: 8,
      exp: Math.floor(duration / 5),
    };
  }

  // 获取学习统计
  async getLearningStats(userId: number) {
    const records = await this.recordRepository.find({
      where: { userId },
    });

    const stats = {
      totalRecords: records.length,
      totalMinutes: records.reduce((sum, r) => sum + r.duration, 0),
      byType: {} as { [key: string]: { count: number; minutes: number } },
    };

    records.forEach(r => {
      if (!stats.byType[r.type]) {
        stats.byType[r.type] = { count: 0, minutes: 0 };
      }
      stats.byType[r.type].count++;
      stats.byType[r.type].minutes += r.duration;
    });

    return stats;
  }
}
