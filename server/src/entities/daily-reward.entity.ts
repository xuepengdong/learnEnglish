import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn } from 'typeorm';

@Entity('daily_rewards')
export class DailyReward {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  streakDays: number;

  @Column()
  rewardPoints: number;

  @Column()
  rewardExp: number;

  @CreateDateColumn()
  createdAt: Date;
}
