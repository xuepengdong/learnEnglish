import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn } from 'typeorm';

@Entity('badges')
export class Badge {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true, length: 64 })
  code: string;

  @Column({ length: 64 })
  name: string;

  @Column({ nullable: true, type: 'text' })
  description: string;

  @Column({ nullable: true, length: 256 })
  icon: string;

  @Column({ nullable: true, length: 32 })
  type: string;

  @Column({ nullable: true, length: 32 })
  requirementType: string;

  @Column({ nullable: true })
  requirementValue: number;

  @Column({ default: 0 })
  rewardPoints: number;

  @Column({ default: 0 })
  rewardExp: number;

  @Column({ default: 1 })
  rarity: number;

  @Column({ default: true })
  isActive: boolean;

  @CreateDateColumn()
  createdAt: Date;
}
