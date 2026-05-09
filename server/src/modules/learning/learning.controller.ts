import { Controller, Get, Post, Body, Param, Query, Headers } from '@nestjs/common';
import { LearningService } from './learning.service';

@Controller('learning')
export class LearningController {
  constructor(private readonly learningService: LearningService) {}

  // 单词
  @Get('words')
  async getWords(
    @Query('level') level?: string,
    @Query('difficulty') difficulty?: string,
    @Query('page') page?: string,
    @Query('limit') limit?: string,
  ) {
    const result = await this.learningService.getWords({
      level,
      difficulty: difficulty ? parseInt(difficulty) : undefined,
      page: page ? parseInt(page) : 1,
      limit: limit ? parseInt(limit) : 20,
    });
    return { code: 200, msg: 'success', data: result };
  }

  @Get('words/:id')
  async getWord(@Param('id') id: string) {
    const result = await this.learningService.getWordById(parseInt(id));
    return { code: 200, msg: 'success', data: result };
  }

  @Get('words/search')
  async searchWords(
    @Query('keyword') keyword: string,
    @Query('page') page?: string,
    @Query('limit') limit?: string,
  ) {
    const result = await this.learningService.searchWords(
      keyword,
      page ? parseInt(page) : 1,
      limit ? parseInt(limit) : 20,
    );
    return { code: 200, msg: 'success', data: result };
  }

  @Post('words/learn')
  async learnWords(
    @Headers('x-user-id') userId: string,
    @Body() body: { wordIds: number[]; duration: number },
  ) {
    const id = parseInt(userId || '1', 10);
    const result = await this.learningService.learnWords(id, body.wordIds, body.duration);
    return { code: 200, msg: 'success', data: result };
  }

  // 阅读
  @Get('articles')
  async getArticles(
    @Query('difficulty') difficulty?: string,
    @Query('category') category?: string,
    @Query('page') page?: string,
    @Query('limit') limit?: string,
  ) {
    const result = await this.learningService.getArticles({
      difficulty,
      category,
      page: page ? parseInt(page) : 1,
      limit: limit ? parseInt(limit) : 10,
    });
    return { code: 200, msg: 'success', data: result };
  }

  @Get('articles/:id')
  async getArticle(@Param('id') id: string) {
    const result = await this.learningService.getArticleById(parseInt(id));
    return { code: 200, msg: 'success', data: result };
  }

  @Post('articles/read')
  async readArticle(
    @Headers('x-user-id') userId: string,
    @Body() body: { articleId: number; duration: number },
  ) {
    const id = parseInt(userId || '1', 10);
    const result = await this.learningService.readArticle(id, body.articleId, body.duration);
    return { code: 200, msg: 'success', data: result };
  }

  // 听力
  @Get('audio')
  async getAudioMaterials(
    @Query('difficulty') difficulty?: string,
    @Query('category') category?: string,
    @Query('page') page?: string,
    @Query('limit') limit?: string,
  ) {
    const result = await this.learningService.getAudioMaterials({
      difficulty,
      category,
      page: page ? parseInt(page) : 1,
      limit: limit ? parseInt(limit) : 10,
    });
    return { code: 200, msg: 'success', data: result };
  }

  @Get('audio/:id')
  async getAudio(@Param('id') id: string) {
    const result = await this.learningService.getAudioById(parseInt(id));
    return { code: 200, msg: 'success', data: result };
  }

  @Post('audio/listen')
  async listenAudio(
    @Headers('x-user-id') userId: string,
    @Body() body: { audioId: number; duration: number },
  ) {
    const id = parseInt(userId || '1', 10);
    const result = await this.learningService.listenAudio(id, body.audioId, body.duration);
    return { code: 200, msg: 'success', data: result };
  }

  // 学习统计
  @Get('stats')
  async getStats(@Headers('x-user-id') userId: string) {
    const id = parseInt(userId || '1', 10);
    const result = await this.learningService.getLearningStats(id);
    return { code: 200, msg: 'success', data: result };
  }
}
