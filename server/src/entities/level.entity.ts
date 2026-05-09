import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn } from 'typeorm';

@Entity('levels')
export class Level {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  level: number;

  @Column()
  minExp: number;

  @Column({ nullable: true })
  maxExp: number;

  @Column({ length: 64 })
  title: string;

  @Column({ nullable: true, length: 256 })
  icon: string;

  @Column({ nullable: true, length: 32 })
  color: string;

  @CreateDateColumn()
  createdAt: Date;
}
