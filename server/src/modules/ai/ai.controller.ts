import { Controller, Post, Body, Get, Query, Headers } from '@nestjs/common';
import { AiService } from './ai.service';

@Controller('ai')
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Get('encouragement')
  async getEncouragement(
    @Query('name') name: string,
    @Query('streakDays') streakDays: string,
    @Query('todayMinutes') todayMinutes: string,
  ) {
    const result = this.aiService.generateEncouragement(
      name || '学习者',
      parseInt(streakDays || '0'),
      parseInt(todayMinutes || '0'),
    );
    return { code: 200, msg: 'success', data: { text: result } };
  }

  @Get('example')
  async getExample(
    @Query('word') word: string,
    @Query('level') level: string,
  ) {
    const result = this.aiService.generateExampleSentence(word || 'hello', level);
    return { code: 200, msg: 'success', data: { sentence: result } };
  }

  @Post('pronunciation')
  async evaluatePronunciation(
    @Body() body: { audioText: string; expectedText: string },
  ) {
    const result = await this.aiService.evaluatePronunciation(
      body.audioText,
      body.expectedText,
    );
    return { code: 200, msg: 'success', data: result };
  }

  @Get('recommendations')
  async getRecommendations(
    @Query('level') level: string,
    @Query('streakDays') streakDays: string,
    @Query('weakAreas') weakAreas: string,
  ) {
    const result = this.aiService.generateRecommendations(
      parseInt(level || '1'),
      parseInt(streakDays || '0'),
      weakAreas ? weakAreas.split(',') : [],
    );
    return { code: 200, msg: 'success', data: { recommendations: result } };
  }

  @Post('weekly-summary')
  async getWeeklySummary(@Body() body: any) {
    const result = this.aiService.generateWeeklySummary({
      totalMinutes: body.totalMinutes || 0,
      totalPoints: body.totalPoints || 0,
      streakDays: body.streakDays || 0,
      typesBreakdown: body.typesBreakdown || {},
    });
    return { code: 200, msg: 'success', data: result };
  }
}
