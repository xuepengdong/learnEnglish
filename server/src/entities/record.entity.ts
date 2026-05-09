import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { User } from './user.entity';
import { Checkin } from './checkin.entity';

@Entity('records')
export class Record {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => User, user => user.records)
  @JoinColumn({ name: 'userId' })
  user: User;

  @Column()
  userId: number;

  @ManyToOne(() => Checkin, checkin => checkin.records)
  @JoinColumn({ name: 'checkinId' })
  checkin: Checkin;

  @Column({ nullable: true })
  checkinId: number;

  @Column({ length: 32 })
  type: string;

  @Column({ nullable: true })
  contentId: number;

  @Column({ default: 0 })
  duration: number;

  @Column({ nullable: true })
  score: number;

  @Column({ default: 0 })
  correctCount: number;

  @Column({ default: 0 })
  wrongCount: number;

  @Column({ default: 0 })
  pointsEarned: number;

  @Column({ default: 0 })
  expEarned: number;

  @Column({ nullable: true, type: 'text' })
  aiFeedback: string;

  @CreateDateColumn()
  createdAt: Date;
}
