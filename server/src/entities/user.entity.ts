import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, OneToMany } from 'typeorm';
import { Checkin } from './checkin.entity';
import { Record } from './record.entity';
import { UserBadge } from './user-badge.entity';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true, length: 128 })
  openid: string;

  @Column({ nullable: true, length: 128 })
  unionid: string;

  @Column({ nullable: true, length: 64 })
  nickname: string;

  @Column({ nullable: true, length: 512 })
  avatar: string;

  @Column({ nullable: true, length: 20 })
  phone: string;

  @Column({ default: 1 })
  level: number;

  @Column({ default: 0 })
  expPoints: number;

  @Column({ default: 0 })
  totalPoints: number;

  @Column({ default: 0 })
  streakDays: number;

  @Column({ default: 0 })
  maxStreakDays: number;

  @Column({ nullable: true })
  lastCheckinDate: Date;

  @Column({ default: 'beginner', length: 32 })
  englishLevel: string;

  @Column({ default: 'balanced', length: 32 })
  dailyGoalType: string;

  @Column({ default: 30 })
  dailyGoalMinutes: number;

  @Column({ default: true })
  pushEnabled: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @OneToMany(() => Checkin, checkin => checkin.user)
  checkins: Checkin[];

  @OneToMany(() => Record, record => record.user)
  records: Record[];

  @OneToMany(() => UserBadge, userBadge => userBadge.user)
  userBadges: UserBadge[];
}
