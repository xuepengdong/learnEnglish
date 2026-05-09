import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, ManyToOne, OneToMany, JoinColumn } from 'typeorm';
import { User } from './user.entity';
import { Record } from './record.entity';

@Entity('checkins')
export class Checkin {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => User, user => user.checkins)
  @JoinColumn({ name: 'userId' })
  user: User;

  @Column()
  userId: number;

  @Column({ type: 'date' })
  checkinDate: Date;

  @Column({ default: 0 })
  streakDays: number;

  @Column({ default: 0 })
  totalMinutes: number;

  @Column({ default: 0 })
  totalPoints: number;

  @Column({ default: false })
  isSupplement: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @OneToMany(() => Record, record => record.checkin)
  records: Record[];
}
