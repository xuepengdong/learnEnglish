import { Controller, Get, Post, Query, Headers, Body } from '@nestjs/common';
import { RankingService } from './ranking.service';

@Controller('ranking')
export class RankingController {
  constructor(private readonly rankingService: RankingService) {}

  @Get('points')
  async getPointRanking(@Query('limit') limit?: string) {
    const result = await this.rankingService.getPointRanking(
      limit ? parseInt(limit) : 50,
    );
    return { code: 200, msg: 'success', data: result };
  }

  @Get('streak')
  async getStreakRanking(@Query('limit') limit?: string) {
    const result = await this.rankingService.getStreakRanking(
      limit ? parseInt(limit) : 50,
    );
    return { code: 200, msg: 'success', data: result };
  }

  @Get('weekly')
  async getWeeklyRanking(@Query('limit') limit?: string) {
    const result = await this.rankingService.getWeeklyRanking(
      limit ? parseInt(limit) : 50,
    );
    return { code: 200, msg: 'success', data: result };
  }

  @Get('my-rank')
  async getMyRank(@Headers('x-user-id') userId: string) {
    const id = parseInt(userId || '1', 10);
    const result = await this.rankingService.getUserRank(id);
    return { code: 200, msg: 'success', data: result };
  }

  @Post('friends')
  async getFriendRanking(
    @Headers('x-user-id') userId: string,
    @Body() body: { friendIds: number[] },
  ) {
    const id = parseInt(userId || '1', 10);
    const result = await this.rankingService.getFriendRanking(id, body.friendIds);
    return { code: 200, msg: 'success', data: result };
  }
}
