import { Controller, Get, Post, Body, Headers } from '@nestjs/common';
import { CheckinService } from './checkin.service';

@Controller('checkin')
export class CheckinController {
  constructor(private readonly checkinService: CheckinService) {}

  @Post('do')
  async doCheckin(
    @Headers('x-user-id') userId: string,
    @Body() body: { type: string; duration: number; data?: any },
  ) {
    const id = parseInt(userId || '1', 10);
    const result = await this.checkinService.doCheckin(id, body.type, body.duration, body.data);
    return {
      code: 200,
      msg: '打卡成功',
      data: result,
    };
  }

  @Get('today')
  async getTodayStats(@Headers('x-user-id') userId: string) {
    const id = parseInt(userId || '1', 10);
    const result = await this.checkinService.getTodayStats(id);
    return {
      code: 200,
      msg: 'success',
      data: result,
    };
  }

  @Get('history')
  async getHistory(
    @Headers('x-user-id') userId: string,
    @Body('days') days?: number,
  ) {
    const id = parseInt(userId || '1', 10);
    const result = await this.checkinService.getCheckinHistory(id, days);
    return {
      code: 200,
      msg: 'success',
      data: result,
    };
  }

  @Get('weekly-report')
  async getWeeklyReport(@Headers('x-user-id') userId: string) {
    const id = parseInt(userId || '1', 10);
    const result = await this.checkinService.getWeeklyReport(id);
    return {
      code: 200,
      msg: 'success',
      data: result,
    };
  }
}
