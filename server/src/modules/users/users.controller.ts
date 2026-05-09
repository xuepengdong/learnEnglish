import { Controller, Get, Post, Put, Body, Param, Query, Headers } from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users')
export class UserController {
  constructor(private readonly usersService: UsersService) {}

  @Get('profile')
  async getProfile(@Headers('x-user-id') userId: string) {
    const id = parseInt(userId || '1', 10);
    return {
      code: 200,
      msg: 'success',
      data: await this.usersService.getUserProfile(id),
    };
  }

  @Put('profile')
  async updateProfile(
    @Headers('x-user-id') userId: string,
    @Body() body: any,
  ) {
    const id = parseInt(userId || '1', 10);
    return {
      code: 200,
      msg: 'success',
      data: await this.usersService.updateProfile(id, body),
    };
  }

  @Get('stats')
  async getStats(@Headers('x-user-id') userId: string) {
    const id = parseInt(userId || '1', 10);
    return {
      code: 200,
      msg: 'success',
      data: await this.usersService.getUserStats(id),
    };
  }

  @Put('goals')
  async updateGoals(
    @Headers('x-user-id') userId: string,
    @Body() body: any,
  ) {
    const id = parseInt(userId || '1', 10);
    return {
      code: 200,
      msg: 'success',
      data: await this.usersService.updateProfile(id, body),
    };
  }
}
