import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../../entities/user.entity';
import { Level } from '../../entities/level.entity';
import { UserBadge } from '../../entities/user-badge.entity';
import { Badge } from '../../entities/badge.entity';

@Injectable()
export class UsersService implements OnModuleInit {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
    @InjectRepository(Level)
    private levelRepository: Repository<Level>,
    @InjectRepository(UserBadge)
    private userBadgeRepository: Repository<UserBadge>,
    @InjectRepository(Badge)
    private badgeRepository: Repository<Badge>,
  ) {}

  async onModuleInit() {
    console.log('UsersService initialized');
  }

  async findOrCreateByOpenid(openid: string): Promise<User> {
    let user = await this.userRepository.findOne({ where: { openid } });
    
    if (!user) {
      user = this.userRepository.create({
        openid,
        nickname: '英语学习者',
        level: 1,
        expPoints: 0,
        totalPoints: 0,
        streakDays: 0,
        englishLevel: 'beginner',
        dailyGoalMinutes: 30,
      });
      await this.userRepository.save(user);
    }
    
    return user;
  }

  async getUserProfile(userId: number) {
    const user = await this.userRepository.findOne({ where: { id: userId } });
    if (!user) {
      throw new Error('User not found');
    }

    const level = await this.levelRepository.findOne({ where: { level: user.level } });
    const userBadges = await this.userBadgeRepository.find({
      where: { userId },
      relations: ['badge'],
    });

    return {
      id: user.id,
      openid: user.openid,
      nickname: user.nickname,
      avatar: user.avatar,
      phone: user.phone,
      level: user.level,
      levelTitle: level?.title || '英语小白',
      expPoints: user.expPoints,
      expToNextLevel: level?.maxExp || 100,
      totalPoints: user.totalPoints,
      streakDays: user.streakDays,
      maxStreakDays: user.maxStreakDays,
      englishLevel: user.englishLevel,
      dailyGoalType: user.dailyGoalType,
      dailyGoalMinutes: user.dailyGoalMinutes,
      badges: userBadges.map(ub => ({
        id: ub.badge.id,
        code: ub.badge.code,
        name: ub.badge.name,
        icon: ub.badge.icon,
        earnedAt: ub.earnedAt,
      })),
      createdAt: user.createdAt,
    };
  }

  async updateProfile(userId: number, data: Partial<User>) {
    await this.userRepository.update(userId, data);
    return this.getUserProfile(userId);
  }

  async addExpAndPoints(userId: number, exp: number, points: number) {
    const user = await this.userRepository.findOne({ where: { id: userId } });
    if (!user) return null;

    user.expPoints += exp;
    user.totalPoints += points;

    // 检查升级
    const nextLevel = await this.levelRepository.findOne({
      where: { level: user.level + 1 },
    });

    let levelUp = false;
    if (nextLevel && user.expPoints >= nextLevel.minExp) {
      user.level += 1;
      levelUp = true;
    }

    await this.userRepository.save(user);

    return {
      expAdded: exp,
      pointsAdded: points,
      newExp: user.expPoints,
      newTotalPoints: user.totalPoints,
      levelUp,
      newLevel: levelUp ? user.level : undefined,
    };
  }

  async checkAndAwardBadges(userId: number) {
    const user = await this.userRepository.findOne({ where: { id: userId } });
    if (!user) return [];

    // 获取所有未获得的徽章
    const earnedBadgeIds = (await this.userBadgeRepository.find({
      where: { userId },
    })).map(ub => ub.badgeId);

    const badgesToAward = await this.badgeRepository.find({
      where: { isActive: true },
    });

    const newBadges: any[] = [];

    for (const badge of badgesToAward) {
      if (earnedBadgeIds.includes(badge.id)) continue;

      let earned = false;

      switch (badge.requirementType) {
        case 'streak_days':
          earned = user.streakDays >= badge.requirementValue;
          break;
        case 'level':
          earned = user.level >= badge.requirementValue;
          break;
        case 'total_points':
          earned = user.totalPoints >= badge.requirementValue;
          break;
      }

      if (earned) {
        const userBadge = this.userBadgeRepository.create({
          userId,
          badgeId: badge.id,
        });
        await this.userBadgeRepository.save(userBadge);
        newBadges.push(badge);
      }
    }

    return newBadges;
  }

  async getUserStats(userId: number) {
    const user = await this.userRepository.findOne({ where: { id: userId } });
    if (!user) throw new Error('User not found');

    return {
      totalStudyDays: user.streakDays,
      totalStudyMinutes: user.expPoints * 2, // 估算
      totalWordsLearned: Math.floor(user.expPoints / 10),
      totalArticlesRead: Math.floor(user.totalPoints / 50),
      totalAudioHours: Math.floor(user.totalPoints / 100),
    };
  }
}
