import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between } from 'typeorm';
import { Checkin } from '../../entities/checkin.entity';
import { Record as LearningRecord } from '../../entities/record.entity';
import { User } from '../../entities/user.entity';
import { DailyReward } from '../../entities/daily-reward.entity';
import { UsersService } from '../users/users.service';

@Injectable()
export class CheckinService {
  constructor(
    @InjectRepository(Checkin)
    private checkinRepository: Repository<Checkin>,
    @InjectRepository(LearningRecord)
    private recordRepository: Repository<LearningRecord>,
    @InjectRepository(User)
    private userRepository: Repository<User>,
    @InjectRepository(DailyReward)
    private dailyRewardRepository: Repository<DailyReward>,
    private usersService: UsersService,
  ) {}

  async doCheckin(userId: number, type: string, duration: number, data?: any) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // 检查今天是否已打卡
    const existingCheckin = await this.checkinRepository.findOne({
      where: {
        userId,
        checkinDate: today,
      },
    });

    let checkin: Checkin;
    let isFirstCheckinToday = !existingCheckin;

    if (existingCheckin) {
      checkin = existingCheckin;
    } else {
      // 计算连续打卡天数
      const yesterday = new Date(today);
      yesterday.setDate(yesterday.getDate() - 1);

      const yesterdayCheckin = await this.checkinRepository.findOne({
        where: {
          userId,
          checkinDate: yesterday,
        },
      });

      const streakDays = yesterdayCheckin ? yesterdayCheckin.streakDays + 1 : 1;

      checkin = this.checkinRepository.create({
        userId,
        checkinDate: today,
        streakDays,
        totalMinutes: 0,
        totalPoints: 0,
      });
      await this.checkinRepository.save(checkin);

      // 更新用户连续打卡天数
      const user = await this.userRepository.findOne({ where: { id: userId } });
      if (user) {
        user.streakDays = streakDays;
        user.maxStreakDays = Math.max(user.maxStreakDays, streakDays);
        user.lastCheckinDate = today;
        await this.userRepository.save(user);
      }
    }

    // 添加学习记录
    const record = this.recordRepository.create({
      userId,
      checkinId: checkin.id,
      type,
      duration,
      ...data,
    });
    await this.recordRepository.save(record);

    // 计算奖励
    const points = this.calculatePoints(type, duration);
    const exp = this.calculateExp(type, duration);

    // 获取连续打卡奖励
    const dailyReward = await this.dailyRewardRepository.findOne({
      where: { streakDays: checkin.streakDays },
    });

    const streakPoints = dailyReward?.rewardPoints || 0;
    const streakExp = dailyReward?.rewardExp || 0;

    // 更新打卡总数据
    checkin.totalMinutes += duration;
    checkin.totalPoints += points + streakPoints;
    await this.checkinRepository.save(checkin);

    // 添加用户积分和经验
    const result = await this.usersService.addExpAndPoints(
      userId,
      exp + streakExp,
      points + streakPoints,
    );

    // 检查徽章
    const newBadges = await this.usersService.checkAndAwardBadges(userId);

    return {
      checkinId: checkin.id,
      streakDays: checkin.streakDays,
      todayMinutes: checkin.totalMinutes,
      todayPoints: checkin.totalPoints,
      streakPoints,
      streakExp,
      expAdded: result?.expAdded || exp,
      pointsAdded: result?.pointsAdded || points,
      levelUp: result?.levelUp || false,
      newLevel: result?.newLevel,
      newBadges: newBadges.map(b => ({
        id: b.id,
        code: b.code,
        name: b.name,
        description: b.description,
      })),
    };
  }

  private calculatePoints(type: string, duration: number): number {
    const basePoints: Record<string, number> = {
      word: 5,      // 每学习10个单词
      reading: 10,  // 每阅读一篇文章
      listening: 8, // 每听力练习
      speaking: 8, // 每跟读练习
      writing: 10, // 每写作练习
    };
    return Math.floor((basePoints[type] || 5) * (duration / 10));
  }

  private calculateExp(type: string, duration: number): number {
    return Math.floor(duration / 5);
  }

  async getCheckinHistory(userId: number, days: number = 30) {
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);
    startDate.setHours(0, 0, 0, 0);

    const checkins = await this.checkinRepository.find({
      where: {
        userId,
        checkinDate: Between(startDate, new Date()),
      },
      order: { checkinDate: 'DESC' },
    });

    return checkins.map(c => ({
      date: c.checkinDate,
      streakDays: c.streakDays,
      totalMinutes: c.totalMinutes,
      totalPoints: c.totalPoints,
    }));
  }

  async getTodayStats(userId: number) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const todayCheckin = await this.checkinRepository.findOne({
      where: {
        userId,
        checkinDate: today,
      },
    });

    if (!todayCheckin) {
      return {
        checkedIn: false,
        streakDays: 0,
        todayMinutes: 0,
        todayPoints: 0,
        types: [],
      };
    }

    const records = await this.recordRepository.find({
      where: {
        checkinId: todayCheckin.id,
      },
    });

    return {
      checkedIn: true,
      streakDays: todayCheckin.streakDays,
      todayMinutes: todayCheckin.totalMinutes,
      todayPoints: todayCheckin.totalPoints,
      types: records.map(r => r.type),
    };
  }

  async getWeeklyReport(userId: number) {
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - 7);
    startDate.setHours(0, 0, 0, 0);

    const checkins = await this.checkinRepository.find({
      where: {
        userId,
        checkinDate: Between(startDate, new Date()),
      },
      relations: ['records'],
    });

    const dailyStats: any[] = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      date.setHours(0, 0, 0, 0);

      const dayCheckin = checkins.find(
        c => c.checkinDate.getTime() === date.getTime(),
      );

      if (dayCheckin) {
        const typeCount: Record<string, number> = {};
        dayCheckin.records.forEach(r => {
          typeCount[r.type] = (typeCount[r.type] || 0) + 1;
        });

        dailyStats.push({
          date: date.toISOString().split('T')[0],
          checkedIn: true,
          minutes: dayCheckin.totalMinutes,
          points: dayCheckin.totalPoints,
          types: typeCount,
        });
      } else {
        dailyStats.push({
          date: date.toISOString().split('T')[0],
          checkedIn: false,
          minutes: 0,
          points: 0,
          types: {},
        });
      }
    }

    const totalMinutes = dailyStats.reduce((sum, d) => sum + d.minutes, 0);
    const totalPoints = dailyStats.reduce((sum, d) => sum + d.points, 0);
    const daysStudied = dailyStats.filter(d => d.checkedIn).length;

    return {
      dailyStats,
      totalMinutes,
      totalPoints,
      daysStudied,
      avgMinutesPerDay: Math.round(totalMinutes / 7),
    };
  }
}
