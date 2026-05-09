import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, MoreThan } from 'typeorm';
import { User } from '../../entities/user.entity';
import { Record } from '../../entities/record.entity';
import { Checkin } from '../../entities/checkin.entity';

@Injectable()
export class RankingService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
    @InjectRepository(Record)
    private recordRepository: Repository<Record>,
    @InjectRepository(Checkin)
    private checkinRepository: Repository<Checkin>,
  ) {}

  async getPointRanking(limit: number = 50) {
    const users = await this.userRepository.find({
      order: { totalPoints: 'DESC' } as any,
      take: limit,
    });

    return users.map((user, index) => ({
      rank: index + 1,
      userId: user.id,
      nickname: user.nickname,
      avatar: user.avatar,
      level: user.level,
      totalPoints: user.totalPoints,
      streakDays: user.streakDays,
    }));
  }

  async getStreakRanking(limit: number = 50) {
    const users = await this.userRepository.find({
      order: { maxStreakDays: 'DESC' } as any,
      take: limit,
    });

    return users.map((user, index) => ({
      rank: index + 1,
      userId: user.id,
      nickname: user.nickname,
      avatar: user.avatar,
      level: user.level,
      maxStreakDays: user.maxStreakDays,
      currentStreakDays: user.streakDays,
    }));
  }

  async getWeeklyRanking(limit: number = 50) {
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);

    const records = await this.recordRepository
      .createQueryBuilder('record')
      .select('record.userId', 'userId')
      .addSelect('SUM(record.duration)', 'totalMinutes')
      .addSelect('SUM(record.pointsEarned)', 'totalPoints')
      .where('record.createdAt >= :date', { date: oneWeekAgo })
      .groupBy('record.userId')
      .orderBy('totalPoints', 'DESC')
      .limit(limit)
      .getRawMany();

    const userIds = records.map(r => r.userId);
    const users = await this.userRepository.findByIds(userIds);
    const userMap = new Map(users.map(u => [u.id, u]));

    return records.map((record, index) => {
      const user = userMap.get(record.userId);
      return {
        rank: index + 1,
        userId: record.userId,
        nickname: user?.nickname || '未知用户',
        avatar: user?.avatar,
        level: user?.level || 1,
        totalMinutes: parseInt(record.totalMinutes) || 0,
        totalPoints: parseInt(record.totalPoints) || 0,
      };
    });
  }

  async getUserRank(userId: number) {
    const user = await this.userRepository.findOne({ where: { id: userId } as any });
    if (!user) {
      throw new Error('User not found');
    }

    // 积分排名 - 简单实现
    const pointRank = await this.userRepository.count({
      where: { totalPoints: MoreThan(user.totalPoints) } as any,
    });

    // 连续打卡排名
    const streakRank = await this.userRepository.count({
      where: { streakDays: MoreThan(user.streakDays) } as any,
    });

    return {
      userId: user.id,
      nickname: user.nickname,
      avatar: user.avatar,
      level: user.level,
      totalPoints: user.totalPoints,
      streakDays: user.streakDays,
      pointRank: pointRank + 1,
      streakRank: streakRank + 1,
    };
  }

  async getFriendRanking(userId: number, friendIds: number[]) {
    const allIds = [...new Set([userId, ...friendIds])];
    const users = await this.userRepository.findByIds(allIds);

    const sortedUsers = users.sort((a, b) => b.totalPoints - a.totalPoints);

    return sortedUsers.map((user, index) => ({
      rank: index + 1,
      userId: user.id,
      nickname: user.nickname,
      avatar: user.avatar,
      level: user.level,
      totalPoints: user.totalPoints,
      streakDays: user.streakDays,
      isMe: user.id === userId,
    }));
  }
}
